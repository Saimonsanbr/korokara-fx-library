vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 j = vec2(sin(time * 19.0), cos(time * 23.0)) * 0.0025;
  vec4 c = texture(uTex, clamp(uv + j, 0.0, 1.0));
  vec3 col = c.rgb * mix(vec3(1.0), vec3(1.12, 1.0, 0.82), u_warmth);
  vec2 d = abs(uv - 0.5) * 2.0;
  float rounded = length(max(d - vec2(0.84 - u_border * 0.08), 0.0));
  float frame = 1.0 - smoothstep(0.06, 0.12, rounded);
  return vec4(clamp(col, 0.0, 1.0) * mix(1.0, frame, step(0.01, u_border)), c.a);
}