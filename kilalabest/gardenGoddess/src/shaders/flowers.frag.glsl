varying vec2 vUv;
varying vec4 vColor;
varying float vLight;
varying float vKind;

void main() {
  if (vColor.a < .02) discard;
  float t = vUv.y;
  float k = abs(2. * vUv.x - 1.);
  vec3 c = vColor.rgb * vLight;
  if (vKind > 1.5) {
    float vein = sin((k * 1.41 + t * .18) * 18.);
    float gold = smoothstep(.82, 1., max(k * .94, t));
    c *= .68 + .28 * t + .057 * vein;
    c += vec3(1., .85, .63) * (.17 * gold + .08 * exp(-k * 11.));
    #ifdef OFFERING
      c += (.074 + .72 * gold) * vec3(1., .88, .43);
    #endif
  } else if (vKind > .5) {
    c += .15 * cos(vUv.x * 76.) * cos(t * 27.);
  } else {
    c *= .73 + .27 * smoothstep(.0, .9, k);
  }
  gl_FragColor = vec4(c, vColor.a);
}
