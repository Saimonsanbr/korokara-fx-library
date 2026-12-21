vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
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
}