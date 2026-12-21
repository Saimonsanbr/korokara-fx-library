import fs from 'fs';
import path from 'path';

const OUT_ROOT = '/Users/saimosan/crystal/korokara-fx-library/effects';

// 50 efeitos GLSL WebGL2 ES 3.00 (100% MIT — Korokara Studio Official Library)
// Organizados nas 6 categorias oficiais do Korokara
const EFFECTS = [
  // ==================== 1. Retrô & Cinema (9) ====================
  {
    id: 'fx_crt_monitor',
    name: 'Monitor CRT',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_curve', label: 'Curvatura', min: 0, max: 1, step: 0.01, default: 0.45 },
      { key: 'u_scan', label: 'Linhas CRT', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 c = uv * 2.0 - 1.0;
  vec2 offset = abs(c.yx) / max(1.0, 5.5 - u_curve * 3.5);
  c = c + c * offset * offset;
  vec2 cuv = c * 0.5 + 0.5;
  if (cuv.x < 0.0 || cuv.x > 1.0 || cuv.y < 0.0 || cuv.y > 1.0) return vec4(0.0, 0.0, 0.0, 1.0);
  float r = texture(uTex, cuv + vec2(0.002 * u_curve, 0.0)).r;
  float g = texture(uTex, cuv).g;
  float b = texture(uTex, cuv - vec2(0.002 * u_curve, 0.0)).b;
  vec3 col = vec3(r, g, b);
  float scan = 1.0 - u_scan * 0.32 * (0.5 + 0.5 * sin(cuv.y * resolution.y * 1.4));
  float vig = 1.0 - dot(c * 0.5, c * 0.5) * 0.55;
  return vec4(col * scan * vig, 1.0);
}`,
  },
  {
    id: 'fx_old_film',
    name: 'Filme Antigo',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_sepia', label: 'Tom Antigo', min: 0, max: 1, step: 0.01, default: 0.65 },
      { key: 'u_scratch', label: 'Riscos & Grão', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 src = texture(uTex, uv);
  vec3 sep = vec3(
    dot(src.rgb, vec3(0.393, 0.769, 0.189)),
    dot(src.rgb, vec3(0.349, 0.686, 0.168)),
    dot(src.rgb, vec3(0.272, 0.534, 0.131))
  );
  vec3 col = mix(src.rgb, sep, u_sepia);
  float n = (hash12(uv * resolution + floor(time * 24.0) * 17.0) - 0.5) * 0.18 * u_scratch;
  float scratchX = fract(sin(floor(time * 12.0) * 78.233) * 43758.5453);
  float scratch = smoothstep(0.0025, 0.0, abs(uv.x - scratchX)) * 0.35 * u_scratch;
  float flicker = 1.0 + 0.05 * u_scratch * sin(time * 37.0);
  float vig = smoothstep(1.15, 0.25, length(uv - 0.5) * 1.4);
  return vec4(clamp((col + n + scratch) * flicker * mix(1.0, vig, 0.65), 0.0, 1.0), src.a);
}`,
  },
  {
    id: 'fx_vhs_tracking',
    name: 'VHS Tracking',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_amount', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.65 },
      { key: 'u_bleed', label: 'Sangramento Cor', min: 0, max: 1, step: 0.01, default: 0.5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float band = smoothstep(0.08, 0.0, abs(fract(uv.y - time * 0.22) - 0.5));
  float jitter = sin(uv.y * 90.0 + time * 18.0) * 0.006 * u_amount * (0.25 + band * 2.5);
  vec2 p = vec2(clamp(uv.x + jitter, 0.0, 1.0), uv.y);
  float b = 0.005 * u_bleed;
  vec3 col;
  col.r = texture(uTex, vec2(min(1.0, p.x + b), p.y)).r;
  col.g = texture(uTex, p).g;
  col.b = texture(uTex, vec2(max(0.0, p.x - b), p.y)).b;
  float snow = fract(sin(dot(p * resolution, vec2(12.9898, 78.233)) + time * 40.0) * 43758.5453);
  col += band * (snow - 0.5) * 0.22 * u_amount;
  return vec4(clamp(col, 0.0, 1.0), 1.0);
}`,
  },
  {
    id: 'fx_sepia_classic',
    name: 'Sépia Clássica',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_amount', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.85 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 s = vec3(
    dot(c.rgb, vec3(0.393, 0.769, 0.189)),
    dot(c.rgb, vec3(0.349, 0.686, 0.168)),
    dot(c.rgb, vec3(0.272, 0.534, 0.131))
  );
  return vec4(mix(c.rgb, s, u_amount), c.a);
}`,
  },
  {
    id: 'fx_film_35mm',
    name: 'Película 35mm',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_grain', label: 'Granulação', min: 0, max: 1, step: 0.01, default: 0.45 },
      { key: 'u_fade', label: 'Pretos Lavados', min: 0, max: 1, step: 0.01, default: 0.4 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 col = c.rgb;
  col = mix(col, col * vec3(1.04, 1.01, 0.94), 0.6);
  col = col * (1.0 - 0.14 * u_fade) + vec3(0.05, 0.045, 0.04) * u_fade;
  float n = fract(sin(dot(uv * resolution + floor(time * 24.0), vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) * 0.14 * u_grain;
  return vec4(clamp(col, 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_scanlines_tv',
    name: 'Scanlines TV',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_density', label: 'Densidade', min: 0.2, max: 1, step: 0.01, default: 0.6 },
      { key: 'u_opacity', label: 'Opacidade', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lines = sin((uv.y * resolution.y * (0.4 + u_density * 1.4)) + time * 4.0);
  float mask = 1.0 - u_opacity * 0.45 * (0.5 + 0.5 * lines);
  return vec4(c.rgb * mask, c.a);
}`,
  },
  {
    id: 'fx_bleach_bypass',
    name: 'Bleach Bypass',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_amount', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.75 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 blend = vec3(lum);
  vec3 outC = mix(2.0 * c.rgb * blend, 1.0 - 2.0 * (1.0 - c.rgb) * (1.0 - blend), step(0.5, lum));
  return vec4(clamp(mix(c.rgb, outC, u_amount), 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_super8',
    name: 'Super 8',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_warmth', label: 'Calor Retrô', min: 0, max: 1, step: 0.01, default: 0.7 },
      { key: 'u_border', label: 'Moldura', min: 0, max: 1, step: 0.01, default: 0.5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 j = vec2(sin(time * 19.0), cos(time * 23.0)) * 0.0025;
  vec4 c = texture(uTex, clamp(uv + j, 0.0, 1.0));
  vec3 col = c.rgb * mix(vec3(1.0), vec3(1.12, 1.0, 0.82), u_warmth);
  vec2 d = abs(uv - 0.5) * 2.0;
  float rounded = length(max(d - vec2(0.84 - u_border * 0.08), 0.0));
  float frame = 1.0 - smoothstep(0.06, 0.12, rounded);
  return vec4(clamp(col, 0.0, 1.0) * mix(1.0, frame, step(0.01, u_border)), c.a);
}`,
  },
  {
    id: 'fx_letterbox_cinema',
    name: 'Barras Cinema 2.39:1',
    category: 'Retrô & Cinema',
    params: [
      { key: 'u_bars', label: 'Altura das Barras', min: 0, max: 0.3, step: 0.005, default: 0.12 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  if (uv.y < u_bars || uv.y > 1.0 - u_bars) return vec4(0.0, 0.0, 0.0, 1.0);
  return texture(uTex, uv);
}`,
  },

  // ==================== 2. Desfoque & Foco (8) ====================
  {
    id: 'fx_tilt_shift',
    name: 'Tilt-Shift (Miniatura)',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_focus', label: 'Linha de Foco', min: 0.1, max: 0.9, step: 0.01, default: 0.5 },
      { key: 'u_blur', label: 'Desfoque', min: 0, max: 1, step: 0.01, default: 0.65 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float dist = smoothstep(0.12, 0.45, abs(uv.y - u_focus));
  float rad = dist * u_blur * 0.014;
  vec4 acc = vec4(0.0);
  for (int i = -4; i <= 4; i++) {
    float fi = float(i) / 4.0;
    acc += texture(uTex, clamp(uv + vec2(fi * rad, 0.0), 0.0, 1.0));
    acc += texture(uTex, clamp(uv + vec2(0.0, fi * rad * 1.4), 0.0, 1.0));
  }
  return acc / 18.0;
}`,
  },
  {
    id: 'fx_zoom_blur',
    name: 'Zoom Blur',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_strength', label: 'Força', min: 0, max: 1, step: 0.01, default: 0.45 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 dir = uv - vec2(0.5);
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 12; i++) {
    float t = float(i) / 11.0;
    vec2 p = uv - dir * t * u_strength * 0.22;
    acc += texture(uTex, clamp(p, 0.0, 1.0));
  }
  return acc / 12.0;
}`,
  },
  {
    id: 'fx_radial_blur',
    name: 'Desfoque Rotacional',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_angle', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.4 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  vec4 acc = vec4(0.0);
  float maxA = u_angle * 0.16;
  for (int i = -5; i <= 5; i++) {
    float a = (float(i) / 5.0) * maxA;
    float cs = cos(a), sn = sin(a);
    vec2 rp = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs) + 0.5;
    acc += texture(uTex, clamp(rp, 0.0, 1.0));
  }
  return acc / 11.0;
}`,
  },
  {
    id: 'fx_motion_blur',
    name: 'Motion Blur Horizontal',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_strength', label: 'Velocidade', min: 0, max: 1, step: 0.01, default: 0.5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 acc = vec4(0.0);
  float span = u_strength * 0.04;
  for (int i = -6; i <= 6; i++) {
    float off = (float(i) / 6.0) * span;
    acc += texture(uTex, clamp(uv + vec2(off, 0.0), 0.0, 1.0));
  }
  return acc / 13.0;
}`,
  },
  {
    id: 'fx_soft_focus',
    name: 'Foco Suave (Orton)',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_soft', label: 'Suavidade', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 orig = texture(uTex, uv);
  vec2 px = 4.5 / resolution;
  vec4 blur = (
    texture(uTex, uv + vec2(px.x, 0.0)) + texture(uTex, uv - vec2(px.x, 0.0)) +
    texture(uTex, uv + vec2(0.0, px.y)) + texture(uTex, uv - vec2(0.0, px.y)) +
    texture(uTex, uv + px) + texture(uTex, uv - px) +
    texture(uTex, uv + vec2(px.x, -px.y)) + texture(uTex, uv + vec2(-px.x, px.y))
  ) / 8.0;
  vec3 screenC = 1.0 - (1.0 - orig.rgb) * (1.0 - blur.rgb * 0.75);
  return vec4(mix(orig.rgb, screenC, u_soft), orig.a);
}`,
  },
  {
    id: 'fx_unsharp_mask',
    name: 'Nitidez (Unsharp)',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_amount', label: 'Nitidez', min: 0, max: 2, step: 0.02, default: 0.9 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.5 / resolution;
  vec4 c = texture(uTex, uv);
  vec4 blur = (
    texture(uTex, uv + vec2(px.x, 0.0)) + texture(uTex, uv - vec2(px.x, 0.0)) +
    texture(uTex, uv + vec2(0.0, px.y)) + texture(uTex, uv - vec2(0.0, px.y))
  ) * 0.25;
  vec3 sharp = c.rgb + (c.rgb - blur.rgb) * u_amount * 1.4;
  return vec4(clamp(sharp, 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_vertical_blur',
    name: 'Desfoque Vertical',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_strength', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 acc = vec4(0.0);
  float span = u_strength * 0.045;
  for (int i = -6; i <= 6; i++) {
    acc += texture(uTex, clamp(uv + vec2(0.0, (float(i) / 6.0) * span), 0.0, 1.0));
  }
  return acc / 13.0;
}`,
  },
  {
    id: 'fx_edge_blur',
    name: 'Desfoque nas Bordas',
    category: 'Desfoque & Foco',
    params: [
      { key: 'u_strength', label: 'Desfoque', min: 0, max: 1, step: 0.01, default: 0.7 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float d = smoothstep(0.22, 0.65, length(uv - 0.5));
  float r = d * u_strength * 0.016;
  vec4 acc = vec4(0.0);
  for (int x = -2; x <= 2; x++) {
    for (int y = -2; y <= 2; y++) {
      acc += texture(uTex, clamp(uv + vec2(float(x), float(y)) * r * 0.5, 0.0, 1.0));
    }
  }
  return acc / 25.0;
}`,
  },

  // ==================== 3. Glitch & Estilizado (9) ====================
  {
    id: 'fx_rgb_split',
    name: 'RGB Split',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_offset', label: 'Separação', min: 0, max: 1, step: 0.01, default: 0.45 },
      { key: 'u_angle', label: 'Ângulo', min: 0, max: 6.28, step: 0.05, default: 0.0 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 dir = vec2(cos(u_angle), sin(u_angle)) * u_offset * 0.025;
  float r = texture(uTex, clamp(uv + dir, 0.0, 1.0)).r;
  float g = texture(uTex, uv).g;
  float b = texture(uTex, clamp(uv - dir, 0.0, 1.0)).b;
  return vec4(r, g, b, 1.0);
}`,
  },
  {
    id: 'fx_digital_glitch',
    name: 'Glitch Digital',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_intensity', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.6 },
    ],
    shader: `float rnd(float x) { return fract(sin(x * 12.9898) * 43758.5453); }
vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float t = floor(time * 14.0);
  float row = floor(uv.y * 22.0);
  float trigger = step(1.0 - u_intensity * 0.45, rnd(row + t * 3.17));
  float shift = (rnd(row * 2.3 + t) - 0.5) * 0.14 * u_intensity * trigger;
  vec2 p = vec2(fract(uv.x + shift), uv.y);
  float rgb = 0.015 * u_intensity * trigger;
  vec3 col = vec3(
    texture(uTex, vec2(clamp(p.x + rgb, 0.0, 1.0), p.y)).r,
    texture(uTex, p).g,
    texture(uTex, vec2(clamp(p.x - rgb, 0.0, 1.0), p.y)).b
  );
  return vec4(col, 1.0);
}`,
  },
  {
    id: 'fx_pixelate',
    name: 'Pixelizar',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_size', label: 'Tamanho Pixel', min: 2, max: 48, step: 1, default: 12 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 blocks = max(vec2(4.0), resolution / max(2.0, u_size));
  vec2 p = (floor(uv * blocks) + 0.5) / blocks;
  return texture(uTex, p);
}`,
  },
  {
    id: 'fx_hex_mosaic',
    name: 'Mosaico Hexagonal',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_scale', label: 'Tamanho', min: 8, max: 60, step: 1, default: 24 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float aspect = resolution.x / max(1.0, resolution.y);
  vec2 p = vec2(uv.x * aspect, uv.y) * u_scale;
  vec2 r = vec2(1.0, 1.73205);
  vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = p - gv;
  vec2 suv = clamp(vec2(id.x / (u_scale * aspect), id.y / u_scale), 0.0, 1.0);
  return texture(uTex, suv);
}`,
  },
  {
    id: 'fx_color_halftone',
    name: 'Meio-Tom (HQ / Jornal)',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_scale', label: 'Tamanho Pontos', min: 0.2, max: 1, step: 0.01, default: 0.5 },
      { key: 'u_mix', label: 'Mistura', min: 0, max: 1, step: 0.01, default: 0.85 },
    ],
    shader: `float pat(vec2 p, float ang, float freq) {
  float s = sin(ang), c = cos(ang);
  vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y) * freq;
  return (sin(q.x) * sin(q.y)) * 4.0;
}
vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec2 px = uv * resolution;
  float freq = 0.25 + (1.0 - u_scale) * 0.65;
  vec3 cmy = 1.0 - c.rgb;
  float k = min(cmy.x, min(cmy.y, cmy.z));
  cmy = (cmy - k) / max(0.001, 1.0 - k);
  cmy = clamp(cmy * 10.0 - 3.0 + vec3(pat(px, 0.26, freq), pat(px, 1.31, freq), pat(px, 0.0, freq)), 0.0, 1.0);
  k = clamp(k * 10.0 - 5.0 + pat(px, 0.785, freq), 0.0, 1.0);
  vec3 res = 1.0 - cmy - k;
  return vec4(clamp(mix(c.rgb, res, u_mix), 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_dot_screen',
    name: 'Pontilhado P&B',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_scale', label: 'Densidade', min: 0.2, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float avg = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec2 p = uv * resolution * (0.25 + u_scale * 0.7);
  float d = sin(p.x) * sin(p.y) * 4.0;
  float v = clamp(avg * 10.0 - 5.0 + d, 0.0, 1.0);
  return vec4(vec3(v), c.a);
}`,
  },
  {
    id: 'fx_posterize',
    name: 'Posterizar (Cartoon)',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_levels', label: 'Níveis de Cor', min: 2, max: 12, step: 1, default: 5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lv = max(2.0, floor(u_levels));
  vec3 col = floor(c.rgb * lv + 0.5) / lv;
  return vec4(col, c.a);
}`,
  },
  {
    id: 'fx_pencil_sketch',
    name: 'Desenho a Lápis',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_strength', label: 'Traço', min: 0.2, max: 2, step: 0.05, default: 1.0 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.5 / resolution;
  float l0 = dot(texture(uTex, uv).rgb, vec3(0.299, 0.587, 0.114));
  float lx = dot(texture(uTex, uv + vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) - dot(texture(uTex, uv - vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
  float ly = dot(texture(uTex, uv + vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114)) - dot(texture(uTex, uv - vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114));
  float edge = clamp(1.0 - length(vec2(lx, ly)) * 5.0 * u_strength, 0.0, 1.0);
  float paper = mix(0.82, 1.0, l0);
  return vec4(vec3(edge * paper), 1.0);
}`,
  },
  {
    id: 'fx_crosshatch',
    name: 'Hachura (Ilustração)',
    category: 'Glitch & Estilizado',
    params: [
      { key: 'u_density', label: 'Densidade', min: 0.2, max: 1, step: 0.01, default: 0.6 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec2 p = uv * resolution * (0.4 + u_density * 0.8);
  float res = 1.0;
  if (lum < 0.75 && mod(p.x + p.y, 10.0) < 1.8) res = 0.25;
  if (lum < 0.50 && mod(p.x - p.y, 10.0) < 1.8) res = 0.18;
  if (lum < 0.30 && mod(p.x + p.y + 5.0, 10.0) < 1.8) res = 0.1;
  return vec4(mix(vec3(res), c.rgb * res * 1.15, 0.35), c.a);
}`,
  },

  // ==================== 4. Distorção & Câmera (8) ====================
  {
    id: 'fx_fisheye',
    name: 'Olho de Peixe',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_strength', label: 'Curvatura', min: -0.8, max: 1.0, step: 0.02, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float r = length(p);
  float k = u_strength * 0.9;
  vec2 q = 0.5 + p * (1.0 + k * r * r);
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec4(0.0, 0.0, 0.0, 1.0);
  return texture(uTex, q);
}`,
  },
  {
    id: 'fx_swirl',
    name: 'Redemoinho (Swirl)',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_angle', label: 'Torção', min: -4.0, max: 4.0, step: 0.05, default: 1.6 },
      { key: 'u_radius', label: 'Raio', min: 0.1, max: 0.8, step: 0.01, default: 0.45 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float dist = length(p);
  if (dist < u_radius) {
    float pct = (u_radius - dist) / max(0.001, u_radius);
    float theta = pct * pct * u_angle;
    float s = sin(theta), c = cos(theta);
    p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  }
  return texture(uTex, clamp(p + 0.5, 0.0, 1.0));
}`,
  },
  {
    id: 'fx_shockwave',
    name: 'Onda de Choque',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_speed', label: 'Velocidade', min: 0.2, max: 2.5, step: 0.05, default: 1.0 },
      { key: 'u_power', label: 'Impacto', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float dist = length(p);
  float waveR = fract(time * 0.45 * u_speed) * 0.85;
  float diff = dist - waveR;
  float ring = exp(-pow(diff * 16.0, 2.0)) * sin(diff * 45.0) * 0.04 * u_power;
  vec2 q = uv + normalize(p + vec2(0.0001)) * ring;
  return texture(uTex, clamp(q, 0.0, 1.0));
}`,
  },
  {
    id: 'fx_kaleidoscope',
    name: 'Caleidoscópio',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_sides', label: 'Lados', min: 3, max: 12, step: 1, default: 6 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float r = length(p);
  float a = atan(p.y, p.x) + time * 0.2;
  float seg = 6.2831853 / max(3.0, floor(u_sides));
  a = mod(a, seg);
  a = abs(a - seg * 0.5);
  vec2 q = vec2(cos(a), sin(a)) * r + 0.5;
  return texture(uTex, clamp(q, 0.0, 1.0));
}`,
  },
  {
    id: 'fx_mirror_h',
    name: 'Espelho Horizontal',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_split', label: 'Eixo', min: 0.2, max: 0.8, step: 0.01, default: 0.5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv;
  if (p.x > u_split) p.x = u_split - (p.x - u_split);
  return texture(uTex, clamp(p, 0.0, 1.0));
}`,
  },
  {
    id: 'fx_mirror_quad',
    name: 'Espelho Quádruplo',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_zoom', label: 'Zoom', min: 0.5, max: 1.5, step: 0.02, default: 1.0 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = abs(uv - 0.5) * 2.0 / max(0.3, u_zoom);
  return texture(uTex, clamp(p, 0.0, 1.0));
}`,
  },
  {
    id: 'fx_water_ripple',
    name: 'Ondulação de Água',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_amp', label: 'Amplitude', min: 0, max: 1, step: 0.01, default: 0.45 },
      { key: 'u_freq', label: 'Frequência', min: 5, max: 40, step: 1, default: 18 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 q = uv;
  q.x += sin(uv.y * u_freq + time * 4.0) * 0.012 * u_amp;
  q.y += cos(uv.x * u_freq + time * 3.5) * 0.012 * u_amp;
  return texture(uTex, clamp(q, 0.0, 1.0));
}`,
  },
  {
    id: 'fx_bulge_pinch',
    name: 'Bolha (Bulge / Pinch)',
    category: 'Distorção & Câmera',
    params: [
      { key: 'u_strength', label: 'Força', min: -1, max: 1, step: 0.02, default: 0.55 },
      { key: 'u_radius', label: 'Raio', min: 0.15, max: 0.75, step: 0.01, default: 0.45 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float d = length(p);
  if (d < u_radius) {
    float pct = d / max(0.001, u_radius);
    if (u_strength > 0.0) p *= mix(1.0, smoothstep(0.0, u_radius / max(0.001, d), pct), u_strength * 0.75);
    else p *= mix(1.0, pow(pct, 1.0 + abs(u_strength)), 0.75);
  }
  return texture(uTex, clamp(p + 0.5, 0.0, 1.0));
}`,
  },

  // ==================== 5. Luz & Atmosfera (8) ====================
  {
    id: 'fx_cinema_bloom',
    name: 'Bloom Cinematográfico',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_threshold', label: 'Limiar de Luz', min: 0.2, max: 0.95, step: 0.01, default: 0.6 },
      { key: 'u_intensity', label: 'Brilho', min: 0, max: 1.5, step: 0.02, default: 0.75 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 orig = texture(uTex, uv);
  vec3 bloom = vec3(0.0);
  vec2 px = 5.0 / resolution;
  for (int x = -2; x <= 2; x++) {
    for (int y = -2; y <= 2; y++) {
      vec3 s = texture(uTex, clamp(uv + vec2(float(x), float(y)) * px, 0.0, 1.0)).rgb;
      float l = dot(s, vec3(0.299, 0.587, 0.114));
      bloom += s * smoothstep(u_threshold, 1.0, l);
    }
  }
  bloom /= 25.0;
  return vec4(clamp(orig.rgb + bloom * u_intensity * 1.4, 0.0, 1.0), orig.a);
}`,
  },
  {
    id: 'fx_godrays',
    name: 'Raios de Luz (Godrays)',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_intensity', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 lightPos = vec2(0.5 + sin(time * 0.5) * 0.15, 0.15);
  vec2 delta = (uv - lightPos) / 14.0;
  vec2 p = uv;
  vec3 rays = vec3(0.0);
  float decay = 1.0;
  for (int i = 0; i < 14; i++) {
    p -= delta;
    vec3 s = texture(uTex, clamp(p, 0.0, 1.0)).rgb;
    float l = smoothstep(0.55, 1.0, dot(s, vec3(0.299, 0.587, 0.114)));
    rays += s * l * decay;
    decay *= 0.92;
  }
  vec4 orig = texture(uTex, uv);
  return vec4(clamp(orig.rgb + (rays / 14.0) * u_intensity * 1.8, 0.0, 1.0), orig.a);
}`,
  },
  {
    id: 'fx_dreamy_glow',
    name: 'Brilho Sonhador',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_glow', label: 'Brilho', min: 0, max: 1, step: 0.01, default: 0.6 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 orig = texture(uTex, uv);
  vec2 px = 7.0 / resolution;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    acc += texture(uTex, clamp(uv + vec2(cos(a), sin(a)) * px, 0.0, 1.0)).rgb;
  }
  acc /= 8.0;
  vec3 col = mix(orig.rgb, 1.0 - (1.0 - orig.rgb) * (1.0 - acc * vec3(1.05, 0.98, 1.08)), u_glow);
  return vec4(clamp(col, 0.0, 1.0), orig.a);
}`,
  },
  {
    id: 'fx_neon_edges',
    name: 'Bordas Neon',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_gain', label: 'Brilho Neon', min: 0.5, max: 3, step: 0.05, default: 1.5 },
      { key: 'u_mix', label: 'Mistura', min: 0, max: 1, step: 0.01, default: 0.85 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.5 / resolution;
  vec3 c = texture(uTex, uv).rgb;
  vec3 gx = texture(uTex, uv + vec2(px.x, 0.0)).rgb - texture(uTex, uv - vec2(px.x, 0.0)).rgb;
  vec3 gy = texture(uTex, uv + vec2(0.0, px.y)).rgb - texture(uTex, uv - vec2(0.0, px.y)).rgb;
  vec3 edge = sqrt(gx * gx + gy * gy) * 3.2 * u_gain;
  vec3 neon = edge * vec3(0.4 + 0.6 * sin(time), 0.9, 1.2);
  return vec4(clamp(mix(c, neon, u_mix), 0.0, 1.0), 1.0);
}`,
  },
  {
    id: 'fx_emboss',
    name: 'Relevo (Emboss)',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_strength', label: 'Profundidade', min: 0.2, max: 2, step: 0.05, default: 1.0 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.6 / resolution;
  vec3 c1 = texture(uTex, clamp(uv - px, 0.0, 1.0)).rgb;
  vec3 c2 = texture(uTex, clamp(uv + px, 0.0, 1.0)).rgb;
  vec3 diff = (c2 - c1) * u_strength * 2.2 + 0.5;
  float g = dot(diff, vec3(0.299, 0.587, 0.114));
  return vec4(clamp(vec3(g), 0.0, 1.0), 1.0);
}`,
  },
  {
    id: 'fx_light_leak',
    name: 'Vazamento de Luz',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_amount', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.65 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float pulse = 0.65 + 0.35 * sin(time * 1.6);
  float leak1 = exp(-length(uv - vec2(0.12, 0.25)) * 2.8);
  float leak2 = exp(-length(uv - vec2(0.92, 0.78)) * 3.0);
  vec3 flare = (vec3(1.0, 0.48, 0.12) * leak1 + vec3(1.0, 0.22, 0.42) * leak2) * pulse * u_amount;
  return vec4(clamp(c.rgb + flare * 0.85, 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_golden_halo',
    name: 'Halo Dourado',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_strength', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.6 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float d = length(uv - vec2(0.5));
  float ring = exp(-pow((d - 0.36) * 6.5, 2.0));
  vec3 gold = vec3(1.0, 0.78, 0.32) * ring * u_strength * 0.65;
  return vec4(clamp(c.rgb + gold, 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_soft_flash',
    name: 'Pulso de Flash',
    category: 'Luz & Atmosfera',
    params: [
      { key: 'u_speed', label: 'Ritmo', min: 0.5, max: 5, step: 0.1, default: 2.0 },
      { key: 'u_power', label: 'Força', min: 0, max: 1, step: 0.01, default: 0.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float f = pow(0.5 + 0.5 * sin(time * u_speed * 3.14159), 4.0) * u_power * 0.75;
  return vec4(clamp(c.rgb + vec3(f), 0.0, 1.0), c.a);
}`,
  },

  // ==================== 6. Cor & Tom (8) ====================
  {
    id: 'fx_duotone',
    name: 'Duotone',
    category: 'Cor & Tom',
    params: [
      { key: 'u_mix', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.9 },
      { key: 'u_hue', label: 'Paleta', min: 0, max: 1, step: 0.01, default: 0.15 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 darkC = mix(vec3(0.08, 0.05, 0.24), vec3(0.05, 0.18, 0.22), u_hue);
  vec3 lightC = mix(vec3(1.0, 0.62, 0.18), vec3(1.0, 0.25, 0.62), u_hue);
  vec3 duo = mix(darkC, lightC, smoothstep(0.05, 0.95, lum));
  return vec4(mix(c.rgb, duo, u_mix), c.a);
}`,
  },
  {
    id: 'fx_thermal',
    name: 'Visão Térmica',
    category: 'Cor & Tom',
    params: [
      { key: 'u_mix', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.95 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 therm;
  if (l < 0.33) therm = mix(vec3(0.05, 0.0, 0.35), vec3(0.85, 0.05, 0.45), l / 0.33);
  else if (l < 0.66) therm = mix(vec3(0.85, 0.05, 0.45), vec3(1.0, 0.65, 0.0), (l - 0.33) / 0.33);
  else therm = mix(vec3(1.0, 0.65, 0.0), vec3(1.0, 1.0, 0.85), (l - 0.66) / 0.34);
  return vec4(mix(c.rgb, therm, u_mix), c.a);
}`,
  },
  {
    id: 'fx_solarize',
    name: 'Solarizar',
    category: 'Cor & Tom',
    params: [
      { key: 'u_threshold', label: 'Limiar', min: 0.1, max: 0.9, step: 0.01, default: 0.5 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 sol = mix(c.rgb, 1.0 - c.rgb, step(vec3(u_threshold), c.rgb));
  return vec4(sol, c.a);
}`,
  },
  {
    id: 'fx_negative',
    name: 'Negativo',
    category: 'Cor & Tom',
    params: [
      { key: 'u_mix', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 1.0 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  return vec4(mix(c.rgb, 1.0 - c.rgb, u_mix), c.a);
}`,
  },
  {
    id: 'fx_vibrance',
    name: 'Vibração de Cor',
    category: 'Cor & Tom',
    params: [
      { key: 'u_amount', label: 'Vibração', min: -1, max: 1.5, step: 0.02, default: 0.65 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float avg = (c.r + c.g + c.b) / 3.0;
  float mx = max(c.r, max(c.g, c.b));
  float amt = (mx - avg) * (-u_amount * 2.2);
  vec3 col = mix(c.rgb, vec3(mx), amt);
  return vec4(clamp(col, 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_cinema_gradient',
    name: 'Gradiente Teal & Orange',
    category: 'Cor & Tom',
    params: [
      { key: 'u_amount', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.65 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 teal = vec3(0.06, 0.32, 0.38);
  vec3 orange = vec3(1.0, 0.56, 0.22);
  vec3 tint = mix(teal, orange, smoothstep(0.15, 0.85, lum));
  vec3 graded = mix(c.rgb, c.rgb * 0.65 + tint * 0.55, u_amount);
  return vec4(clamp(graded, 0.0, 1.0), c.a);
}`,
  },
  {
    id: 'fx_noir_bw',
    name: 'Noir (P&B Alto Contraste)',
    category: 'Cor & Tom',
    params: [
      { key: 'u_contrast', label: 'Contraste', min: 0.8, max: 2.4, step: 0.05, default: 1.55 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  g = clamp((g - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float vig = smoothstep(1.1, 0.2, length(uv - 0.5) * 1.45);
  return vec4(vec3(g * mix(1.0, vig, 0.5)), c.a);
}`,
  },
  {
    id: 'fx_cyberpunk',
    name: 'Ciberpunk (Magenta/Ciano)',
    category: 'Cor & Tom',
    params: [
      { key: 'u_amount', label: 'Intensidade', min: 0, max: 1, step: 0.01, default: 0.75 },
    ],
    shader: `vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 cyb = vec3(
    c.r * 1.15 + c.b * 0.28,
    c.g * 0.82 + c.b * 0.18,
    c.b * 1.25 + c.r * 0.22
  );
  cyb = pow(clamp(cyb, 0.0, 1.0), vec3(0.95, 1.08, 0.92));
  return vec4(mix(c.rgb, cyb, u_amount), c.a);
}`,
  },
];

fs.mkdirSync(OUT_ROOT, { recursive: true });
for (const fx of EFFECTS) {
  const dir = path.join(OUT_ROOT, fx.id);
  fs.mkdirSync(dir, { recursive: true });
  const manifest = {
    schemaVersion: 1,
    id: fx.id,
    type: 'effect',
    subType: 'video',
    name: fx.name,
    category: fx.category,
    author: 'Korokara Studio',
    license: 'MIT',
    version: '1.0.0',
    source: 'official',
    params: fx.params,
    shader: 'shader.glsl',
    preview: 'thumb.webp',
  };
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(dir, 'shader.glsl'), fx.shader);
}
console.log(`Prepared ${EFFECTS.length} curated effects in ${OUT_ROOT}`);
