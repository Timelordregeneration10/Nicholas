attribute vec4 placement;
varying vec2 vUv;
varying float vDepth;
varying float vLight;
uniform vec4 uWeather;
uniform float uTime;
uniform float uTravel;
uniform float uRegion;
uniform vec2 uGates;

void main() {
  float z = placement.x;
  float side = placement.y;
  float seed = placement.z;
  float angle = placement.w;
  vec3 p;
  float phase = uTime * 1.16 + z * 3. + angle * 6. + uv.x * 8.;
  float rustle = sin(phase) * .76 + sin(phase * 1.76) * .24;
  float wind = uWeather.w * (.83 + uWeather.x * .55);

  #ifdef WISTERIA
    float width = 3.12 + .89 * seed;
    float rise = .82 * pow(1. - uv.x, 3.);
    p = vec3(side * (3.4 - width * uv.x), 4.08 + rise - width * .56 * (1. - uv.y), -z);
    p.z += sin(uv.x * 5. + angle) * .23;
    p.x += (.041 + .028 * angle) * (1. - uv.y) * wind * rustle;
    vUv = uv;
    vLight = .63 + uv.y * .27;
  #else
    float rise = .77 + .37 * seed;
    float approach = 1. - smoothstep(1., 5., z);
    float foot = 1.05 + angle * .24 - approach * (.095 + angle * .12);
    float wide = 2.21 + .55 * angle;
    float f = uv.x;
    float y = rise * uv.y;
    p = vec3(side * (foot + f * wide), y - .15, -z);
    p.z -= .37 * cos(f * 2.41 + angle);
    p.x += side * (.1 - y * .11) + wind * rustle * .031 * y * y;
    p.y += sin(f * 6. + z) * .051 * y + .014 * sin(phase * .79) * wind * y;
    vUv = vec2(angle > .5 ? 1. - uv.x : uv.x, uv.y);
    vLight = .67 + .28 * seed + .065 * rustle;
  #endif
  vec4 eye = viewMatrix * vec4(p, 1.);
  vDepth = -eye.z;
  gl_Position = projectionMatrix * eye;
  float boundary = uRegion < .5 ? uGates.x : uGates.y;
  if (z - uTravel > 10. || z - uTravel < -.4 ||
      (uRegion >= 0. && uRegion < 2. && uTravel > boundary)) {
    gl_Position = vec4(2., 2., 2., 1.);
  }
}
