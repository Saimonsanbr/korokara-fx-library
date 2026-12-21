vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lv = max(2.0, floor(u_levels));
  vec3 col = floor(c.rgb * lv + 0.5) / lv;
  return vec4(col, c.a);
}