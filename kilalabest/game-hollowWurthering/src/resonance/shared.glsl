varying vec2 vUv;
uniform vec2 uView;
uniform vec2 uOrigin;
uniform float uFrame;
uniform float uPrelude;
uniform float uEnding;
uniform float uPortrait;
uniform sampler2D uNoise;

const vec3 ICE = vec3(.23, .58, 1.);
const vec3 PEARL = vec3(1., .91, .75);
const vec3 CYAN = vec3(.27, .93, 1.);
const vec3 SKY = vec3(.035, .085, .32);

float sat(float x) {
  return clamp(x, 0., 1.);
}

float ramp(float a, float b) {
  return smoothstep(a, b, uFrame);
}

float gate(float a, float b, float c, float d) {
  return ramp(a, b) * (1. - ramp(c, d));
}

float firstImpact() {
  return gate(3.49, 3.95, 4.22, 4.81);
}

float bell(float x) {
  return exp(-x * x);
}

vec2 rotate(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

float noiseAt(vec2 uv) {
  return texture2D(uNoise, uv).r;
}

float cloud(vec2 uv) {
  return noiseAt(uv) * .61 + noiseAt(uv * 1.93) * .26 + noiseAt(uv * 4.14) * .13;
}

float starburst(vec2 p, float strength) {
  float r = length(p);
  float glare = exp(-r * .064) + .39 * exp(-r * .017);
  float beam = exp(-abs(p.y) * 1.28 - abs(p.x) * .008);
  float vertical = exp(-abs(p.x) * 1.56 - abs(p.y) * .012);
  return (glare + beam + vertical) * strength;
}
