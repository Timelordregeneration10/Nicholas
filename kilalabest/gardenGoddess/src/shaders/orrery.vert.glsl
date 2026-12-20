attribute vec4 band;
#ifdef PLANET
attribute vec4 path;
#endif
uniform vec2 uOrbit;
uniform vec2 uGates;
uniform float uTime;
uniform float uTravel;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMark;
varying vec2 vUv;
const float tau = 6.2831853;

mat2 rotate(float angle) {
  return mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
}

void main() {
  float t = .107 * uTime + .182 * (uTravel - uGates.y);
  float tilt = band.z * (1. + .16 * cos(t * 2. + band.w));
  float axis = band.w + t * sign(tilt);
  float a = uv.x * tau;
  float tube = band.y;
  float radius = uOrbit.x + band.x;
  float enamel = 0.;
  vec3 n;
  #ifdef PLANET
    a = path.x * tau + (path.z + 1.) * t;
    float longitude = tau * uv.x;
    float latitude = (uv.y - .5) * tau * .5;
    n = vec3(cos(longitude) * cos(latitude), sin(latitude), sin(longitude) * cos(latitude));
    tube = path.y;
    enamel = path.z == 0. ? 2. : 3. + mod(path.w + path.z, 3.);
  #else
    float thread = tau * uv.y;
    n = vec3(cos(a) * cos(thread), sin(a) * cos(thread), sin(thread));
    if (gl_InstanceID == 0) {
      enamel = 1.;
      float petal = pow(.5 + .5 * cos(12. * (a - t)), 19.);
      tube *= 1. + .74 * petal;
    }
  #endif
  vec3 p = vec3(cos(a), sin(a), 0.) * radius + n * tube;
  p.yz = rotate(tilt) * p.yz;
  p.xy = rotate(axis) * p.xy;
  n.yz = rotate(tilt) * n.yz;
  n.xy = rotate(axis) * n.xy;
  vWorld = p + vec3(0., uOrbit.y, -uGates.y);
  vN = n;
  vUv = uv;
  vMark = vec2(a - t, enamel);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
}
