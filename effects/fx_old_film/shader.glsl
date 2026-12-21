float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 src = texture(uTex, uv);
  vec3 sep = vec3(
    dot(src.rgb, vec3(0.393, 0.769, 0.189)),
    dot(src.rgb, vec3(0.349, 0.686, 0.168)),
    dot(src.rgb, vec3(0.272, 0.534, 0.131))
  );
  vec3 col = mix(src.rgb, sep, u_sepia);
  float n = (hash12(uv * resolution + floor(time * 24.0) * 17.0) - 0.5) * 0.18 * u_scratch;
  float scratchX = fract(sin(floor(time * 12.0) * 78.233) * 43758.5453);
  float scratch = smoothstep(0.0025, 0.0, abs(uv.x - scratchX)) * 0.35 * u_scratch;
  float flicker = 1.0 + 0.05 * u_scratch * sin(time * 37.0);
  float vig = smoothstep(1.15, 0.25, length(uv - 0.5) * 1.4);
  return vec4(clamp((col + n + scratch) * flicker * mix(1.0, vig, 0.65), 0.0, 1.0), src.a);
}