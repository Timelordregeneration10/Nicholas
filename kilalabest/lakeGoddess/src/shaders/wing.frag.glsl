uniform float uVanish;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vWing;
uniform sampler2D uPlume;
uniform sampler2D uWing;
uniform float uFrame;
uniform float uTime;
uniform float uLift;
uniform float uSplash;
uniform vec2 uPan;

void main() {
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  bool primary = vWing.z < 0.;
  vec4 p = primary ? texture2D(uPlume, vUv, -.6) : texture2D(uWing, vUv, -.38);
  if (vWorld.y < 0. || p.a < .038) discard;
  float clock = uTime * .91 + uFrame * .163;
  vec3 eye = normalize(cameraPosition - vWorld);
  vec3 light = normalize(vec3(.79 * sin(clock) - uPan.x * .44, .39 + .24 * uLift, 1.));
  vec3 halfVector = normalize(light + eye);
  float spec = pow(abs(dot(halfVector, n)), 24.);
  float sweep = sin(clock + 6.5 * vWing.x - vWing.y * 1.89);
  float pearl = pow(max(sweep, 0.), 16.);
  float sheen = (.32 * pearl + .26 * spec) * (.24 + .95 * p.g);
  vec3 cold = mix(vec3(.32, .8, 1.), vec3(.88, .64, 1.), .5 + .5 * sweep);
  vec3 color = p.rgb * vec3(.91, .99, 1.07);
  if (primary) color *= vec3(.51, .68, .89);
  color += cold * sheen + vec3(.032, .051, .12) * (1. - p.b);
  color = mix(color, vec3(.55, .85, 1.), exp(-vWorld.y * 12.) * (.3 + .7 * uSplash));
  gl_FragColor = vec4(color, smoothstep(.04, .79, p.a));
  // A single world-space front passes through feathers, dress and reflection.
  float crest = vWorld.y + .038 * sin(42. * vWorld.x + 9. * vWorld.y);
  float edge = crest + .23 - 1.94 * uVanish;
  gl_FragColor.rgb += vec3(.36, .81, 1.) * exp(-abs(edge) * 16.) * uVanish;
  gl_FragColor.a *= smoothstep(-.09, .12, edge);
}
