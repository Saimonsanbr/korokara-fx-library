vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 blend = vec3(lum);
  vec3 outC = mix(2.0 * c.rgb * blend, 1.0 - 2.0 * (1.0 - c.rgb) * (1.0 - blend), step(0.5, lum));
  return vec4(clamp(mix(c.rgb, outC, u_amount), 0.0, 1.0), c.a);
}