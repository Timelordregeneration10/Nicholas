varying vec2 vUv;
uniform float uTime, uLight;
uniform vec3 uTint;

void main() {
  vec2 p = (vUv - .5) * 2.;
  float d = length(p);
  float f = .9 + .1 * sin(3.1 * uTime);
  float crosslight = exp(-abs(p.x) * 130. - abs(p.y) * 7.);
  crosslight += exp(-abs(p.y) * 155. - abs(p.x) * 9.);
  float mist = exp(-d * 4.9) + .11 * exp(-d * 2.5);
  vec3 c = uTint * mist + vec3(.8, .94, 1.) * crosslight;
  gl_FragColor = vec4(c * f * uLight, 1. - smoothstep(.7, .99, d));
}
