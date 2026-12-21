vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  float dist = smoothstep(0.12, 0.45, abs(uv.y - u_focus));
  float rad = dist * u_blur * 0.014;
  vec4 acc = vec4(0.0);
  for (int i = -4; i <= 4; i++) {
    float fi = float(i) / 4.0;
    acc += texture(uTex, clamp(uv + vec2(fi * rad, 0.0), 0.0, 1.0));
    acc += texture(uTex, clamp(uv + vec2(0.0, fi * rad * 1.4), 0.0, 1.0));
  }
  return acc / 18.0;
}