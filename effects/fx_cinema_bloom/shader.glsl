vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 orig = texture(uTex, uv);
  vec3 bloom = vec3(0.0);
  vec2 px = 5.0 / resolution;
  for (int x = -2; x <= 2; x++) {
    for (int y = -2; y <= 2; y++) {
      vec3 s = texture(uTex, clamp(uv + vec2(float(x), float(y)) * px, 0.0, 1.0)).rgb;
      float l = dot(s, vec3(0.299, 0.587, 0.114));
      bloom += s * smoothstep(u_threshold, 1.0, l);
    }
  }
  bloom /= 25.0;
  return vec4(clamp(orig.rgb + bloom * u_intensity * 1.4, 0.0, 1.0), orig.a);
}