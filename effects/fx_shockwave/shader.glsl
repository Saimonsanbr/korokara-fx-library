vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float dist = length(p);
  float waveR = fract(time * 0.45 * u_speed) * 0.85;
  float diff = dist - waveR;
  float ring = exp(-pow(diff * 16.0, 2.0)) * sin(diff * 45.0) * 0.04 * u_power;
  vec2 q = uv + normalize(p + vec2(0.0001)) * ring;
  return texture(uTex, clamp(q, 0.0, 1.0));
}