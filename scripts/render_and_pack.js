const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const LIB_ROOT = '/Users/saimosan/crystal/korokara-fx-library';
const PREVIEW_1 = '/Users/saimosan/crystal/korokara-studio/frontend/assets/preview/1.png';
const PREVIEW_2 = '/Users/saimosan/crystal/korokara-studio/frontend/assets/preview/2.png';
const RAW_BASE = 'https://raw.githubusercontent.com/Saimonsanbr/korokara-fx-library/main';
const FFMPEG = fs.existsSync('/opt/homebrew/bin/ffmpeg') ? '/opt/homebrew/bin/ffmpeg' : 'ffmpeg';

function encodeMp4FromJpegs(framesB64, outMp4) {
  const concatenated = Buffer.concat(framesB64.map((b) => Buffer.from(b, 'base64')));
  const res = spawnSync(
    FFMPEG,
    [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'mjpeg',
      '-r', '20',
      '-i', 'pipe:0',
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-crf', '28',
      '-preset', 'veryfast',
      '-movflags', '+faststart',
      '-an',
      outMp4,
    ],
    { input: concatenated, stdio: ['pipe', 'ignore', 'pipe'] }
  );
  if (res.status !== 0) {
    throw new Error('FFmpeg error: ' + (res.stderr ? res.stderr.toString('utf8').slice(-200) : res.status));
  }
}

function makeKfxZip(dirPath, kfxOutPath) {
  const py = `
import zipfile, os
d = ${JSON.stringify(dirPath)}
out = ${JSON.stringify(kfxOutPath)}
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for fn in ['manifest.json', 'shader.glsl', 'thumb.webp']:
        full = os.path.join(d, fn)
        if os.path.isfile(full):
            zf.write(full, fn)
`;
  const res = spawnSync('python3', ['-c', py], { stdio: 'pipe' });
  if (res.status !== 0) {
    throw new Error('Zip error: ' + res.stderr.toString('utf8'));
  }
}

function sha256File(p) {
  const h = crypto.createHash('sha256');
  h.update(fs.readFileSync(p));
  return h.digest('hex');
}

function listPacks(kindDir) {
  if (!fs.existsSync(kindDir)) return [];
  return fs
    .readdirSync(kindDir)
    .sort()
    .map((name) => path.join(kindDir, name))
    .filter((p) => fs.statSync(p).isDirectory() && fs.existsSync(path.join(p, 'manifest.json')));
}

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 200,
    height: 140,
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  await win.loadFile(path.join(LIB_ROOT, 'scripts', 'renderer_worker.html'));

  await new Promise((resolve, reject) => {
    ipcMain.once('init-done', (_ev, r) => (r.ok ? resolve() : reject(new Error(r.error))));
    win.webContents.send('init-images', {
      img1Url: 'file://' + PREVIEW_1,
      img2Url: 'file://' + PREVIEW_2,
    });
  });

  const registry = {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    effects: [],
    transitions: [],
  };

  const failures = [];

  async function processKind(kind, folderName) {
    const dirs = listPacks(path.join(LIB_ROOT, folderName));
    for (const dir of dirs) {
      const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
      const shaderCode = fs.readFileSync(path.join(dir, 'shader.glsl'), 'utf8');

      const result = await new Promise((resolve) => {
        ipcMain.once('render-result', (_ev, r) => resolve(r));
        win.webContents.send('render-pack', {
          kind,
          manifest,
          shaderCode,
          framesCount: 24,
        });
      });

      if (!result.ok) {
        failures.push({ kind, id: manifest.id, error: result.error });
        // Remove pasta quebrada para manter a biblioteca 100% válida
        fs.rmSync(dir, { recursive: true, force: true });
        continue;
      }

      const thumbPath = path.join(dir, 'thumb.webp');
      const mp4Path = path.join(dir, 'preview.mp4');
      const kfxPath = path.join(dir, `${manifest.id}.kfx`);

      fs.writeFileSync(thumbPath, Buffer.from(result.thumbWebp, 'base64'));
      encodeMp4FromJpegs(result.frames, mp4Path);
      makeKfxZip(dir, kfxPath);

      const entry = {
        id: manifest.id,
        type: kind,
        subType: manifest.subType || 'video',
        name: manifest.name,
        category: manifest.category,
        author: manifest.author,
        license: manifest.license,
        version: manifest.version || '1.0.0',
        source: 'official',
        sha256: sha256File(kfxPath),
        thumbUrl: `${RAW_BASE}/${folderName}/${manifest.id}/thumb.webp`,
        previewUrl: `${RAW_BASE}/${folderName}/${manifest.id}/preview.mp4`,
        kfxUrl: `${RAW_BASE}/${folderName}/${manifest.id}/${manifest.id}.kfx`,
      };
      if (kind === 'effect') registry.effects.push(entry);
      else registry.transitions.push(entry);
    }
  }

  await processKind('effect', 'effects');
  await processKind('transition', 'transitions');

  fs.writeFileSync(path.join(LIB_ROOT, 'registry.json'), JSON.stringify(registry, null, 2));

  console.log(`SUCCESS: ${registry.effects.length} effects, ${registry.transitions.length} transitions.`);
  if (failures.length) {
    console.log(`FAILURES (${failures.length}):`);
    for (const f of failures) console.log(`  - [${f.kind}] ${f.id}: ${f.error}`);
  }
  app.quit();
});
