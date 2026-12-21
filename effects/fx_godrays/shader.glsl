vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 lightPos = vec2(0.5 + sin(time * 0.5) * 0.15, 0.15);
  vec2 delta = (uv - lightPos) / 14.0;
  vec2 p = uv;
  vec3 rays = vec3(0.0);
  float decay = 1.0;
  for (int i = 0; i < 14; i++) {
    p -= delta;
    vec3 s = texture(uTex, clamp(p, 0.0, 1.0)).rgb;
    float l = smoothstep(0.55, 1.0, dot(s, vec3(0.299, 0.587, 0.114)));
    rays += s * l * decay;
    decay *= 0.92;
  }
  vec4 orig = texture(uTex, uv);
  return vec4(clamp(orig.rgb + (rays / 14.0) * u_intensity * 1.8, 0.0, 1.0), orig.a);
}