vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 orig = texture(uTex, uv);
  vec2 px = 4.5 / resolution;
  vec4 blur = (
    texture(uTex, uv + vec2(px.x, 0.0)) + texture(uTex, uv - vec2(px.x, 0.0)) +
    texture(uTex, uv + vec2(0.0, px.y)) + texture(uTex, uv - vec2(0.0, px.y)) +
    texture(uTex, uv + px) + texture(uTex, uv - px) +
    texture(uTex, uv + vec2(px.x, -px.y)) + texture(uTex, uv + vec2(-px.x, px.y))
  ) / 8.0;
  vec3 screenC = 1.0 - (1.0 - orig.rgb) * (1.0 - blur.rgb * 0.75);
  return vec4(mix(orig.rgb, screenC, u_soft), orig.a);
}