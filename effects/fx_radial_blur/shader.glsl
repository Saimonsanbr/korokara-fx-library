vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  vec4 acc = vec4(0.0);
  float maxA = u_angle * 0.16;
  for (int i = -5; i <= 5; i++) {
    float a = (float(i) / 5.0) * maxA;
    float cs = cos(a), sn = sin(a);
    vec2 rp = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs) + 0.5;
    acc += texture(uTex, clamp(rp, 0.0, 1.0));
  }
  return acc / 11.0;
}