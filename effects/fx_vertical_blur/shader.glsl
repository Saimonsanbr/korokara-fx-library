vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 acc = vec4(0.0);
  float span = u_strength * 0.045;
  for (int i = -6; i <= 6; i++) {
    acc += texture(uTex, clamp(uv + vec2(0.0, (float(i) / 6.0) * span), 0.0, 1.0));
  }
  return acc / 13.0;
}