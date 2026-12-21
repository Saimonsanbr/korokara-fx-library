vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 q = uv;
  q.x += sin(uv.y * u_freq + time * 4.0) * 0.012 * u_amp;
  q.y += cos(uv.x * u_freq + time * 3.5) * 0.012 * u_amp;
  return texture(uTex, clamp(q, 0.0, 1.0));
}