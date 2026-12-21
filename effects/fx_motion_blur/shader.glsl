vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 acc = vec4(0.0);
  float span = u_strength * 0.04;
  for (int i = -6; i <= 6; i++) {
    float off = (float(i) / 6.0) * span;
    acc += texture(uTex, clamp(uv + vec2(off, 0.0), 0.0, 1.0));
  }
  return acc / 13.0;
}