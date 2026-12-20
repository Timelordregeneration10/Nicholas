varying vec2 vFlow;
varying float vCrest;
uniform float uSplash;
uniform float uTime;
uniform sampler2D uWaves;

void main() {
  float s = vFlow.y;
  float noise = texture2D(uWaves, vFlow * vec2(2.23, .29) - vec2(0., .12 * uTime)).b;
  float lace = smoothstep(.39, .76, noise * .81 + .18 * vCrest + .33 * (1. - s));
  float highlight = smoothstep(.73, 1., s) * vCrest + pow(1. - s, 4.);
  vec3 c = mix(vec3(.32, .76, 1.), vec3(1.), .34 * lace + .77 * highlight);
  float opacity = uSplash * (.72 * highlight + .53 * lace) * smoothstep(.03, .25, sin(vFlow.x * 3.141593));
  gl_FragColor = vec4(c, min(.98, opacity));
}
