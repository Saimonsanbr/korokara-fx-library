vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float d = length(uv - vec2(0.5));
  float ring = exp(-pow((d - 0.36) * 6.5, 2.0));
  vec3 gold = vec3(1.0, 0.78, 0.32) * ring * u_strength * 0.65;
  return vec4(clamp(c.rgb + gold, 0.0, 1.0), c.a);
}