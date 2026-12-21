vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec2 p = uv * resolution * (0.4 + u_density * 0.8);
  float res = 1.0;
  if (lum < 0.75 && mod(p.x + p.y, 10.0) < 1.8) res = 0.25;
  if (lum < 0.50 && mod(p.x - p.y, 10.0) < 1.8) res = 0.18;
  if (lum < 0.30 && mod(p.x + p.y + 5.0, 10.0) < 1.8) res = 0.1;
  return vec4(mix(vec3(res), c.rgb * res * 1.15, 0.35), c.a);
}