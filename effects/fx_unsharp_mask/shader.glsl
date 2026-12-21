vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.5 / resolution;
  vec4 c = texture(uTex, uv);
  vec4 blur = (
    texture(uTex, uv + vec2(px.x, 0.0)) + texture(uTex, uv - vec2(px.x, 0.0)) +
    texture(uTex, uv + vec2(0.0, px.y)) + texture(uTex, uv - vec2(0.0, px.y))
  ) * 0.25;
  vec3 sharp = c.rgb + (c.rgb - blur.rgb) * u_amount * 1.4;
  return vec4(clamp(sharp, 0.0, 1.0), c.a);
}