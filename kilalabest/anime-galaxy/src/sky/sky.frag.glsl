varying vec2 vUv;
uniform vec2 aspect;
uniform float angle;
uniform float time;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float grains(vec2 uv, float scale) {
  vec2 tile = uv * scale;
  vec2 cell = floor(tile);
  float n = hash(cell);
  vec2 delta = fract(tile) - (0.13 + 0.74 * vec2(hash(cell + 17.2), hash(cell + 59.1)));
  float point = max(0.0, 1.0 - length(delta) * 9.7);
  return n * n * n * point * point * (0.89 + 0.32 * sin((1.3 + n) * time + n * 480.0));
}

void main() {
  vec2 p = (vUv - 0.5) * aspect;
  float haze = exp(-dot(p, p) * 1.55);
  vec3 color = vec3(0.009, 0.013, 0.037) + haze * vec3(0.016, 0.024, 0.055);
  float galactic = p.y - p.x * 0.28;
  color += vec3(0.018, 0.017, 0.052) * exp(-galactic * galactic * 10.0);
  color += vec3(0.013, 0.004, 0.023) * max(0.0, -p.x);
  vec2 offset = vec2(sin(angle), cos(angle)) * 0.043;
  float flakes = grains(p + offset, 86.0) * 0.68 + grains(p - offset * 0.38, 155.0) * 0.36;
  color += vec3(0.77, 0.85, 1.0) * flakes;
  color += (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.014;
  gl_FragColor = vec4(color, 1.0);
}
