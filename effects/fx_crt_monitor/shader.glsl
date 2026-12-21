vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 c = uv * 2.0 - 1.0;
  vec2 offset = abs(c.yx) / max(1.0, 5.5 - u_curve * 3.5);
  c = c + c * offset * offset;
  vec2 cuv = c * 0.5 + 0.5;
  if (cuv.x < 0.0 || cuv.x > 1.0 || cuv.y < 0.0 || cuv.y > 1.0) return vec4(0.0, 0.0, 0.0, 1.0);
  float r = texture(uTex, cuv + vec2(0.002 * u_curve, 0.0)).r;
  float g = texture(uTex, cuv).g;
  float b = texture(uTex, cuv - vec2(0.002 * u_curve, 0.0)).b;
  vec3 col = vec3(r, g, b);
  float scan = 1.0 - u_scan * 0.32 * (0.5 + 0.5 * sin(cuv.y * resolution.y * 1.4));
  float vig = 1.0 - dot(c * 0.5, c * 0.5) * 0.55;
  return vec4(col * scan * vig, 1.0);
}