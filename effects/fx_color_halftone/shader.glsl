float pat(vec2 p, float ang, float freq) {
  float s = sin(ang), c = cos(ang);
  vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y) * freq;
  return (sin(q.x) * sin(q.y)) * 4.0;
}
vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec2 px = uv * resolution;
  float freq = 0.25 + (1.0 - u_scale) * 0.65;
  vec3 cmy = 1.0 - c.rgb;
  float k = min(cmy.x, min(cmy.y, cmy.z));
  cmy = (cmy - k) / max(0.001, 1.0 - k);
  cmy = clamp(cmy * 10.0 - 3.0 + vec3(pat(px, 0.26, freq), pat(px, 1.31, freq), pat(px, 0.0, freq)), 0.0, 1.0);
  k = clamp(k * 10.0 - 5.0 + pat(px, 0.785, freq), 0.0, 1.0);
  vec3 res = 1.0 - cmy - k;
  return vec4(clamp(mix(c.rgb, res, u_mix), 0.0, 1.0), c.a);
}