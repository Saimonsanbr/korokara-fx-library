vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 orig = texture(uTex, uv);
  vec2 px = 7.0 / resolution;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    acc += texture(uTex, clamp(uv + vec2(cos(a), sin(a)) * px, 0.0, 1.0)).rgb;
  }
  acc /= 8.0;
  vec3 col = mix(orig.rgb, 1.0 - (1.0 - orig.rgb) * (1.0 - acc * vec3(1.05, 0.98, 1.08)), u_glow);
  return vec4(clamp(col, 0.0, 1.0), orig.a);
}