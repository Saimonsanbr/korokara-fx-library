vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 blocks = max(vec2(4.0), resolution / max(2.0, u_size));
  vec2 p = (floor(uv * blocks) + 0.5) / blocks;
  return texture(uTex, p);
}