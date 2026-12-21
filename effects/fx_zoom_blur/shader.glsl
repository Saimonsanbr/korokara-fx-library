vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 dir = uv - vec2(0.5);
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 12; i++) {
    float t = float(i) / 11.0;
    vec2 p = uv - dir * t * u_strength * 0.22;
    acc += texture(uTex, clamp(p, 0.0, 1.0));
  }
  return acc / 12.0;
}