import fs from 'fs';
import path from 'path';

const GL_TRANS_DIR = '/Users/saimosan/.gemini/antigravity/brain/5b09003b-a7c3-4271-ae4e-50bdc24ee544/scratch/gl-transitions/transitions';
const OUT_ROOT = '/Users/saimosan/crystal/korokara-fx-library/transitions';

const CURATED = [
  // Movimento & Câmera (14)
  { file: 'Directional', id: 'tr_directional', name: 'Deslizar Direcional', category: 'Movimento & Câmera', dur: 0.6 },
  { file: 'DirectionalWarp', id: 'tr_directional_warp', name: 'Dobra Direcional', category: 'Movimento & Câmera', dur: 0.65 },
  { file: 'DirectionalScaled', id: 'tr_directional_scaled', name: 'Empurrão com Escala', category: 'Movimento & Câmera', dur: 0.65 },
  { file: 'SimpleZoom', id: 'tr_simple_zoom', name: 'Zoom Simples', category: 'Movimento & Câmera', dur: 0.6 },
  { file: 'ZoomInCircles', id: 'tr_zoom_circles', name: 'Zoom em Círculos', category: 'Movimento & Câmera', dur: 0.75 },
  { file: 'Swirl', id: 'tr_swirl', name: 'Redemoinho', category: 'Movimento & Câmera', dur: 0.75 },
  { file: 'Bounce', id: 'tr_bounce', name: 'Quicar (Bounce)', category: 'Movimento & Câmera', dur: 0.85 },
  { file: 'Flyeye', id: 'tr_flyeye', name: 'Olho de Mosca', category: 'Movimento & Câmera', dur: 0.7 },
  { file: 'RotateScaleFade', id: 'tr_rotate_scale_fade', name: 'Girar e Escalar', category: 'Movimento & Câmera', dur: 0.7 },
  { file: 'StereoViewer', id: 'tr_stereo_viewer', name: 'Visor Estéreo', category: 'Movimento & Câmera', dur: 0.8 },
  { file: 'Pinwheel', id: 'tr_pinwheel', name: 'Cata-vento', category: 'Movimento & Câmera', dur: 0.7 },
  { file: 'Squeeze', id: 'tr_squeeze', name: 'Comprimir (Squeeze)', category: 'Movimento & Câmera', dur: 0.6 },
  { file: 'Cube', id: 'tr_cube', name: 'Cubo 3D', category: 'Movimento & Câmera', dur: 0.8 },
  { file: 'Swap', id: 'tr_swap', name: 'Troca 3D (Swap)', category: 'Movimento & Câmera', dur: 0.8 },

  // Glitch & Digital (12)
  { file: 'GlitchMemories', id: 'tr_glitch_memories', name: 'Memórias Glitch', category: 'Glitch & Digital', dur: 0.65 },
  { file: 'GlitchDisplace', id: 'tr_glitch_displace', name: 'Deslocamento Glitch', category: 'Glitch & Digital', dur: 0.65 },
  { file: 'Pixelize', id: 'tr_pixelize', name: 'Pixelizar', category: 'Glitch & Digital', dur: 0.65 },
  { file: 'Mosaic', id: 'tr_mosaic', name: 'Mosaico', category: 'Glitch & Digital', dur: 0.85 },
  { file: 'TVStatic', id: 'tr_tv_static', name: 'Estática de TV', category: 'Glitch & Digital', dur: 0.55 },
  { file: 'BadBytes', id: 'tr_bad_bytes', name: 'Bytes Corrompidos', category: 'Glitch & Digital', dur: 0.65 },
  { file: 'Anaglyph', id: 'tr_anaglyph', name: 'Anáglifo 3D (RGB)', category: 'Glitch & Digital', dur: 0.65 },
  { file: 'PolkaDotsCurtain', id: 'tr_polka_dots', name: 'Cortina de Pontos', category: 'Glitch & Digital', dur: 0.7 },
  { file: 'RandomSquares', id: 'tr_random_squares', name: 'Quadrados Aleatórios', category: 'Glitch & Digital', dur: 0.75 },
  { file: 'GridFlip', id: 'tr_grid_flip', name: 'Grade Giratória', category: 'Glitch & Digital', dur: 0.8 },
  { file: 'Hexagonalize', id: 'tr_hexagonalize', name: 'Hexágonos', category: 'Glitch & Digital', dur: 0.75 },
  { file: 'Kaleidoscope', id: 'tr_kaleidoscope', name: 'Caleidoscópio', category: 'Glitch & Digital', dur: 0.8 },

  // Cortes & Formas (10)
  { file: 'Doorway', id: 'tr_doorway', name: 'Portas Abrindo', category: 'Cortes & Formas', dur: 0.75 },
  { file: 'CircleOpen', id: 'tr_circle_open', name: 'Íris Circular', category: 'Cortes & Formas', dur: 0.65 },
  { file: 'BowTieHorizontal', id: 'tr_bowtie_h', name: 'Gravata Horizontal', category: 'Cortes & Formas', dur: 0.7 },
  { file: 'InvertedPageCurl', id: 'tr_page_curl', name: 'Virar Página', category: 'Cortes & Formas', dur: 0.85 },
  { file: 'WindowBlinds', id: 'tr_window_blinds', name: 'Persiana', category: 'Cortes & Formas', dur: 0.7 },
  { file: 'Accordion', id: 'tr_accordion', name: 'Acordeão', category: 'Cortes & Formas', dur: 0.65 },
  { file: 'Wind', id: 'tr_wind', name: 'Vento', category: 'Cortes & Formas', dur: 0.7 },
  { file: 'Crosshatch', id: 'tr_crosshatch', name: 'Hachura Cruzada', category: 'Cortes & Formas', dur: 0.75 },
  { file: 'CrazyParametricFun', id: 'tr_parametric', name: 'Onda Paramétrica', category: 'Cortes & Formas', dur: 0.75 },
  { file: 'TangentMotionBlur', id: 'tr_tangent_blur', name: 'Desfoque Tangente', category: 'Cortes & Formas', dur: 0.65 },

  // Luz, Cor & Orgânico (14)
  { file: 'Crosswarp', id: 'tr_crosswarp', name: 'Dobra Cruzada', category: 'Luz, Cor & Orgânico', dur: 0.65 },
  { file: 'Dreamy', id: 'tr_dreamy', name: 'Sonhador (Dreamy)', category: 'Luz, Cor & Orgânico', dur: 0.8 },
  { file: 'DreamyZoom', id: 'tr_dreamy_zoom', name: 'Zoom Sonhador', category: 'Luz, Cor & Orgânico', dur: 0.75 },
  { file: 'FadeColor', id: 'tr_fade_color', name: 'Fade para Preto', category: 'Luz, Cor & Orgânico', dur: 0.7 },
  { file: 'FadeGrayscale', id: 'tr_fade_grayscale', name: 'Fade Preto & Branco', category: 'Luz, Cor & Orgânico', dur: 0.75 },
  { file: 'ColorPhase', id: 'tr_color_phase', name: 'Fase de Cor', category: 'Luz, Cor & Orgânico', dur: 0.75 },
  { file: 'LuminanceMelt', id: 'tr_luminance_melt', name: 'Derreter por Luz', category: 'Luz, Cor & Orgânico', dur: 0.8 },
  { file: 'WaterDrop', id: 'tr_water_drop', name: 'Gota de Água', category: 'Luz, Cor & Orgânico', dur: 0.75 },
  { file: 'Ripple', id: 'tr_ripple', name: 'Ondulação (Ripple)', category: 'Luz, Cor & Orgânico', dur: 0.75 },
  { file: 'Morph', id: 'tr_morph', name: 'Morfose (Morph)', category: 'Luz, Cor & Orgânico', dur: 0.75 },
  { file: 'MultiplyBlend', id: 'tr_multiply_blend', name: 'Mesclar Multiplicar', category: 'Luz, Cor & Orgânico', dur: 0.65 },
  { file: 'UndulatingBurnOut', id: 'tr_burn_out', name: 'Queima Ondulada', category: 'Luz, Cor & Orgânico', dur: 0.8 },
  { file: 'Overexposure', id: 'tr_overexposure', name: 'Superexposição (Flash)', category: 'Luz, Cor & Orgânico', dur: 0.65 },
  { file: 'FilmBurn', id: 'tr_film_burn', name: 'Queima de Filme', category: 'Luz, Cor & Orgânico', dur: 0.8 },
];

function convertGlTransitionToES3(raw) {
  let code = raw.replace(/\r\n/g, '\n');

  // Extrai metadados de autor/licença
  const authorMatch = code.match(/Author:\s*([^\n]+)/i);
  const licenseMatch = code.match(/License:\s*([^\n]+)/i);
  const author = authorMatch ? authorMatch[1].trim() : 'gl-transitions contributors';
  const license = licenseMatch ? licenseMatch[1].trim() : 'MIT';

  // Substitui `uniform <type> <name>; // = <default>` por `const <type> <name> = <default>;`
  // para que todos os parâmetros tenham seus defaults originais sem ficarem zerados!
  code = code.replace(
    /^\s*uniform\s+(float|int|bool|vec2|vec3|vec4|ivec2|ivec3|ivec4)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*;\s*\/\/\s*=\s*([^\n;]+);?/gm,
    (_m, type, name, val) => {
      let cleanVal = val.trim();
      // Remove comentários extras no fim da linha
      cleanVal = cleanVal.replace(/\/\/.*$/, '').trim();
      if (type === 'float' && /^-?\d+$/.test(cleanVal)) cleanVal += '.0';
      return `const ${type} ${name} = ${cleanVal};`;
    }
  );

  // Qualquer uniform restante sem default explícito recebe um default seguro
  code = code.replace(
    /^\s*uniform\s+(float|int|bool|vec2|vec3|vec4|ivec2)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*;/gm,
    (_m, type, name) => {
      const defaults = {
        float: '0.5',
        int: '1',
        bool: 'false',
        vec2: 'vec2(1.0, 0.0)',
        vec3: 'vec3(0.0)',
        vec4: 'vec4(0.0, 0.0, 0.0, 1.0)',
        ivec2: 'ivec2(10, 10)',
      };
      return `const ${type} ${name} = ${defaults[type] || '0.0'};`;
    }
  );

  // Atualiza texture2D -> texture (GLSL ES 3.00)
  code = code.replace(/\btexture2D\s*\(/g, 'texture(');

  return { code, author, license };
}

fs.mkdirSync(OUT_ROOT, { recursive: true });
let ok = 0;
for (const item of CURATED) {
  const srcPath = path.join(GL_TRANS_DIR, `${item.file}.glsl`);
  if (!fs.existsSync(srcPath)) {
    console.warn('Missing:', item.file);
    continue;
  }
  const raw = fs.readFileSync(srcPath, 'utf8');
  const { code, author, license } = convertGlTransitionToES3(raw);
  const dir = path.join(OUT_ROOT, item.id);
  fs.mkdirSync(dir, { recursive: true });

  const manifest = {
    schemaVersion: 1,
    id: item.id,
    type: 'transition',
    name: item.name,
    category: item.category,
    author,
    license,
    version: '1.0.0',
    source: 'official',
    defaultDurSec: item.dur,
    params: [],
    shader: 'shader.glsl',
    preview: 'thumb.webp',
  };

  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(dir, 'shader.glsl'), code);
  ok++;
}
console.log(`Prepared ${ok} curated transitions in ${OUT_ROOT}`);
