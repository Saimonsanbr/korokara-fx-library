vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float pulse = 0.65 + 0.35 * sin(time * 1.6);
  float leak1 = exp(-length(uv - vec2(0.12, 0.25)) * 2.8);
  float leak2 = exp(-length(uv - vec2(0.92, 0.78)) * 3.0);
  vec3 flare = (vec3(1.0, 0.48, 0.12) * leak1 + vec3(1.0, 0.22, 0.42) * leak2) * pulse * u_amount;
  return vec4(clamp(c.rgb + flare * 0.85, 0.0, 1.0), c.a);
}