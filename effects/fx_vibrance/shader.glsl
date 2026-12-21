vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float avg = (c.r + c.g + c.b) / 3.0;
  float mx = max(c.r, max(c.g, c.b));
  float amt = (mx - avg) * (-u_amount * 2.2);
  vec3 col = mix(c.rgb, vec3(mx), amt);
  return vec4(clamp(col, 0.0, 1.0), c.a);
}