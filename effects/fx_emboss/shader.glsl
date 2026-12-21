vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.6 / resolution;
  vec3 c1 = texture(uTex, clamp(uv - px, 0.0, 1.0)).rgb;
  vec3 c2 = texture(uTex, clamp(uv + px, 0.0, 1.0)).rgb;
  vec3 diff = (c2 - c1) * u_strength * 2.2 + 0.5;
  float g = dot(diff, vec3(0.299, 0.587, 0.114));
  return vec4(clamp(vec3(g), 0.0, 1.0), 1.0);
}