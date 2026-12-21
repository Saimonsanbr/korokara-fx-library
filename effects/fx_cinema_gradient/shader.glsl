vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 teal = vec3(0.06, 0.32, 0.38);
  vec3 orange = vec3(1.0, 0.56, 0.22);
  vec3 tint = mix(teal, orange, smoothstep(0.15, 0.85, lum));
  vec3 graded = mix(c.rgb, c.rgb * 0.65 + tint * 0.55, u_amount);
  return vec4(clamp(graded, 0.0, 1.0), c.a);
}