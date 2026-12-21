vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  vec3 col = c.rgb;
  col = mix(col, col * vec3(1.04, 1.01, 0.94), 0.6);
  col = col * (1.0 - 0.14 * u_fade) + vec3(0.05, 0.045, 0.04) * u_fade;
  float n = fract(sin(dot(uv * resolution + floor(time * 24.0), vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) * 0.14 * u_grain;
  return vec4(clamp(col, 0.0, 1.0), c.a);
}