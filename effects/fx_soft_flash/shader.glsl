vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float f = pow(0.5 + 0.5 * sin(time * u_speed * 3.14159), 4.0) * u_power * 0.75;
  return vec4(clamp(c.rgb + vec3(f), 0.0, 1.0), c.a);
}