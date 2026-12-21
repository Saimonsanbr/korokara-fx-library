vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  g = clamp((g - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float vig = smoothstep(1.1, 0.2, length(uv - 0.5) * 1.45);
  return vec4(vec3(g * mix(1.0, vig, 0.5)), c.a);
}