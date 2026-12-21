vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec2 p = uv - 0.5;
  float dist = length(p);
  if (dist < u_radius) {
    float pct = (u_radius - dist) / max(0.001, u_radius);
    float theta = pct * pct * u_angle;
    float s = sin(theta), c = cos(theta);
    p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  }
  return texture(uTex, clamp(p + 0.5, 0.0, 1.0));
}