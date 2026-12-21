vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = abs(uv - 0.5) * 2.0 / max(0.3, u_zoom);
  return texture(uTex, clamp(p, 0.0, 1.0));
}