vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 therm;
  if (l < 0.33) therm = mix(vec3(0.05, 0.0, 0.35), vec3(0.85, 0.05, 0.45), l / 0.33);
  else if (l < 0.66) therm = mix(vec3(0.85, 0.05, 0.45), vec3(1.0, 0.65, 0.0), (l - 0.33) / 0.33);
  else therm = mix(vec3(1.0, 0.65, 0.0), vec3(1.0, 1.0, 0.85), (l - 0.66) / 0.34);
  return vec4(mix(c.rgb, therm, u_mix), c.a);
}