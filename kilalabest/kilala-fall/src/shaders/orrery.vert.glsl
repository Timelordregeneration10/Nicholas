attribute float surface;
uniform float uTravel;
uniform float uStride;
uniform float uCount;
uniform float uTime;
uniform float uShow;
uniform float uFire;
varying vec3 vPoint;
varying float vPart;
varying float vShine;
varying float vLevel;

void main() {
  float station = floor(float(gl_InstanceID) / uCount);
  float spoke = mod(float(gl_InstanceID), uCount);
  float origin = 32. + uStride * station;
  float layer = origin - uTravel;
  // Cull whole instances. Cutting across a beam would leave a triangle
  // whose other corners still project to the middle of the tunnel.
  if (layer < -7. || layer > 62.) {
    gl_Position = vec4(2., 2., 2., 1.);
    return;
  }
  float d = layer + position.z;
  float twist = .057 + .096 * uFire + .035 * sin(uTime * 1.3);
  float bank = .86 * sin(uTime * 1.62) + uTravel * .052;
  float angle = 6.283185 * spoke / uCount + bank + d * twist;
  float dist = max(0., d);
  float breath = .08 * sin(d * .78 + uTime * 2.15);
  float radius = 1. + breath + (1. - uShow) * 1.4;
  vec2 p = position.xy * radius;
  p = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p;
  float bend = smoothstep(2., 22., dist);
  p += bend * vec2(sin(.169 * d + uTime), cos(.19 * d - uTime * .65)) * (1.41 + uFire);
  vPoint = vec3(p, -d);
  vPart = surface;
  vShine = .5 + .5 * cos(station * .81 - uTime * 3.42 + spoke * 1.57);
  vLevel = station + spoke * 11.;
  gl_Position = projectionMatrix * vec4(vPoint, 1.);
}
