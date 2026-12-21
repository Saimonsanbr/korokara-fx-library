vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv;
  if (p.x > u_split) p.x = u_split - (p.x - u_split);
  return texture(uTex, clamp(p, 0.0, 1.0));
}