float rnd(float x) { return fract(sin(x * 12.9898) * 43758.5453); }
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
}