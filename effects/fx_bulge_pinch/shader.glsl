vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float d = length(p);
  if (d < u_radius) {
    float pct = d / max(0.001, u_radius);
    if (u_strength > 0.0) p *= mix(1.0, smoothstep(0.0, u_radius / max(0.001, d), pct), u_strength * 0.75);
    else p *= mix(1.0, pow(pct, 1.0 + abs(u_strength)), 0.75);
  }
  return texture(uTex, clamp(p + 0.5, 0.0, 1.0));
}