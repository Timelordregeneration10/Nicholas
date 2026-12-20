attribute vec4 layoutData;
attribute vec4 variation;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
uniform float uFocal;
uniform float uEye;
uniform float uHorizon;
uniform float uWide;
uniform float uAmbient;
uniform vec2 uView;

varying vec2 vUv;
varying float vHeight;
varying vec4 vLook;

mat2 rotation(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  float aspect = uView.x / uView.y;
  float d = layoutData.y;
  float scale = 1. / max(.1, 1. - d * 1.55 * uTravel);
  float below = d * scale + uProgress * .047;
  float distanceToEye = uEye * uFocal / below;
  float x = layoutData.x * aspect * pow(scale, .85) * (1. + .366 * uProgress);
  float phase = 6.283 * variation.x;
  float size = layoutData.z * scale * mix(.625, 1.06, uWide);
  float wind = sin(uTime * .814 + phase) * uAmbient;
  float bank = sin(phase + uTime * .61 + uProgress * 2.3);
  x += .014 * bank * uAmbient;
  float lift = .0;
  vec3 p = vec3(position.xy, 0.);
  vUv = uv;

  #ifdef BUTTERFLIES
    float beat = uTime * (6. + 5. * variation.y) + uProgress * 21. + phase;
    float theta = .68 + .56 * sin(beat);
    p.z = abs(p.x) * sin(theta);
    p.x *= cos(theta);
    p.y *= .68;
    p.yz = rotation(-.57 - variation.z * .65) * p.yz;
    p.xz = rotation(.81 * bank) * p.xz;
    p.xy = rotation(.57 * sin(phase + .45 * uTime)) * p.xy;
    lift = .024 + .054 * variation.w + .026 * wind + .008 * sin(beat * .5);
    lift += uProgress * uProgress * (.065 + variation.y * .136);
    x += .034 * cos(uTime * .63 + phase) + .024 * wind;
  #endif

  #ifdef BLOOMS
    vUv = (uv * .986 + .007 + vec2(mod(layoutData.w, 3.), 1. - floor(layoutData.w / 3.))) / vec2(3., 2.);
    p.y = (p.y + .301) * (.59 + variation.w * .155);
    p.xy = rotation(.065 * bank + .115 * (variation.y - .5)) * p.xy;
    p.x *= variation.z < .5 ? -1. : 1.;
    p.z = -p.y * .092;
    p.y += wind * .021;
  #endif
  #ifdef RINGS
    p = vec3(position.x, 0., position.y) * 2.46;
  #endif
  float unit = distanceToEye / uFocal;
  vec3 world = vec3(x * unit, lift * unit, -distanceToEye) + p * size * unit;
  vHeight = world.y;
  float near = smoothstep(.405, .69, below);
  vLook = vec4(layoutData.w, near, phase, 1. - smoothstep(1.12, 1.31, uHorizon + below));
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
}
