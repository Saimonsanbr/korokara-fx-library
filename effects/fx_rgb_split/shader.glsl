vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 dir = vec2(cos(u_angle), sin(u_angle)) * u_offset * 0.025;
  float r = texture(uTex, clamp(uv + dir, 0.0, 1.0)).r;
  float g = texture(uTex, uv).g;
  float b = texture(uTex, clamp(uv - dir, 0.0, 1.0)).b;
  return vec4(r, g, b, 1.0);
}