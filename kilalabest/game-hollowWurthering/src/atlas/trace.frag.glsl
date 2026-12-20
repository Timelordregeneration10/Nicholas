varying vec2 vUv;
uniform sampler2D uMap;
uniform float uScroll;
uniform float uOpen;
uniform float uFold;
uniform float uWidth;
uniform float uAspect;

void main() {
  vec2 pos = (vUv - .5) * vec2(uWidth, 1.);
  float d = length((pos + vec2(uScroll, 0.)) * vec2(.76, 1.));
  float front = smoothstep(.0, .86, uOpen) * (uAspect * .7 + .39);
  float light = 1. - smoothstep(front - .32, front, d);
  float border = smoothstep(0., .055, min(vUv.x, 1. - vUv.x));
  vec4 ink = texture2D(uMap, vUv);
  vec3 c = ink.rgb * (1. + exp(-abs(d - front + .23) * 16.) * 1.8);
  gl_FragColor = vec4(c, ink.a * light * border * (1. - uFold) * (.84 - .37 * uOpen));
}
