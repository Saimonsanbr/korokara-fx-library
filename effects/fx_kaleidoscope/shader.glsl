vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float r = length(p);
  float a = atan(p.y, p.x) + time * 0.2;
  float seg = 6.2831853 / max(3.0, floor(u_sides));
  a = mod(a, seg);
  a = abs(a - seg * 0.5);
  vec2 q = vec2(cos(a), sin(a)) * r + 0.5;
  return texture(uTex, clamp(q, 0.0, 1.0));
}