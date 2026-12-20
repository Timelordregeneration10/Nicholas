float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = smoothstep(0., 1., fract(p));
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

// A moving sheet of converging light, shared by the water, bed and stone.
float caustic(vec2 p, float t) {
  vec3 q = vec3(p, .21 * t);
  mat3 basis = mat3(-2., -1., 2., 3., -2., 1., 1., 2., 2.);
  q = basis * q;
  float v = length(.5 - fract(q));
  q = basis * q * .48;
  v = min(v, length(.5 - fract(q)));
  q = basis * q * .46;
  v = min(v, length(.5 - fract(q)));
  return pow(clamp(1. - v * 1.52, 0., 1.), 4.);
}
