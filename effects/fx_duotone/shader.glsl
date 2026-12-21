vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 darkC = mix(vec3(0.08, 0.05, 0.24), vec3(0.05, 0.18, 0.22), u_hue);
  vec3 lightC = mix(vec3(1.0, 0.62, 0.18), vec3(1.0, 0.25, 0.62), u_hue);
  vec3 duo = mix(darkC, lightC, smoothstep(0.05, 0.95, lum));
  return vec4(mix(c.rgb, duo, u_mix), c.a);
}