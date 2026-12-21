vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 px = 1.5 / resolution;
  float l0 = dot(texture(uTex, uv).rgb, vec3(0.299, 0.587, 0.114));
  float lx = dot(texture(uTex, uv + vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) - dot(texture(uTex, uv - vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
  float ly = dot(texture(uTex, uv + vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114)) - dot(texture(uTex, uv - vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114));
  float edge = clamp(1.0 - length(vec2(lx, ly)) * 5.0 * u_strength, 0.0, 1.0);
  float paper = mix(0.82, 1.0, l0);
  return vec4(vec3(edge * paper), 1.0);
}