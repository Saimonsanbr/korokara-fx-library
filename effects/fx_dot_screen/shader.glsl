vec4 korokaraEffect(sampler2D uTex, vec2 uv, vec2 resolution, float time) {
  vec4 c = texture(uTex, uv);
  float avg = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec2 p = uv * resolution * (0.25 + u_scale * 0.7);
  float d = sin(p.x) * sin(p.y) * 4.0;
  float v = clamp(avg * 10.0 - 5.0 + d, 0.0, 1.0);
  return vec4(vec3(v), c.a);
}