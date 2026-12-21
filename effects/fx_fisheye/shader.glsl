vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float r = length(p);
  float k = u_strength * 0.9;
  vec2 q = 0.5 + p * (1.0 + k * r * r);
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec4(0.0, 0.0, 0.0, 1.0);
  return texture(uTex, q);
}