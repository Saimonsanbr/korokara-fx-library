vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  return vec4(mix(c.rgb, 1.0 - c.rgb, u_mix), c.a);
}