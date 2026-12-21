vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 cyb = vec3(
    c.r * 1.15 + c.b * 0.28,
    c.g * 0.82 + c.b * 0.18,
    c.b * 1.25 + c.r * 0.22
  );
  cyb = pow(clamp(cyb, 0.0, 1.0), vec3(0.95, 1.08, 0.92));
  return vec4(mix(c.rgb, cyb, u_amount), c.a);
}