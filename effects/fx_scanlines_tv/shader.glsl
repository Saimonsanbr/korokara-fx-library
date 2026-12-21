vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lines = sin((uv.y * resolution.y * (0.4 + u_density * 1.4)) + time * 4.0);
  float mask = 1.0 - u_opacity * 0.45 * (0.5 + 0.5 * lines);
  return vec4(c.rgb * mask, c.a);
}