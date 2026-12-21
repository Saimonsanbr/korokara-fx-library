vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  if (uv.y < u_bars || uv.y > 1.0 - u_bars) return vec4(0.0, 0.0, 0.0, 1.0);
  return texture(uTex, uv);
}