vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float d = smoothstep(0.22, 0.65, length(uv - 0.5));
  float r = d * u_strength * 0.016;
  vec4 acc = vec4(0.0);
  for (int x = -2; x <= 2; x++) {
    for (int y = -2; y <= 2; y++) {
      acc += texture(uTex, clamp(uv + vec2(float(x), float(y)) * r * 0.5, 0.0, 1.0));
    }
  }
  return acc / 25.0;
}