vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.5 / resolution;
  vec3 c = texture(uTex, uv).rgb;
  vec3 gx = texture(uTex, uv + vec2(px.x, 0.0)).rgb - texture(uTex, uv - vec2(px.x, 0.0)).rgb;
  vec3 gy = texture(uTex, uv + vec2(0.0, px.y)).rgb - texture(uTex, uv - vec2(0.0, px.y)).rgb;
  vec3 edge = sqrt(gx * gx + gy * gy) * 3.2 * u_gain;
  vec3 neon = edge * vec3(0.4 + 0.6 * sin(time), 0.9, 1.2);
  return vec4(clamp(mix(c, neon, u_mix), 0.0, 1.0), 1.0);
}