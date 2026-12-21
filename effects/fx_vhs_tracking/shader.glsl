vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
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
}