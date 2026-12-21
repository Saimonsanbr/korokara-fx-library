vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 sol = mix(c.rgb, 1.0 - c.rgb, step(vec3(u_threshold), c.rgb));
  return vec4(sol, c.a);
}