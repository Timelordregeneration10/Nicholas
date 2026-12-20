varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

void main() {
  vec2 p = abs(vUv);
  float r = length(p);
  float light = 0.;
  #ifdef RAYS
    light = (1. - smoothstep(.07, 1., p.y)) * (1. - p.x * p.x);
    light *= .59 + .41 * vUv.x;
  #endif
  #ifdef STARS
    light = exp(-9. * r) + .14 * exp(-3.5 * r);
    light += exp(-min(p.x, p.y) * 52.) * (1. - smoothstep(.01, 1., r)) * (.3 + .79 * vFocus);
  #endif
  #ifdef FIREFLIES
    float blurred = smoothstep(.4, .87, vFocus);
    float kernel = mix(.12, .34, blurred);
    light = (1. - smoothstep(.01, kernel, r)) * (1. - .44 * blurred);
    light += .29 * exp(-4.2 * r) * (1. - smoothstep(.58, 1., r));
  #endif
  #ifdef BEADS
    light = (1. - smoothstep(.05, .48, r)) + exp(-r * 4.) * .51;
    light += exp(-min(p.x, p.y) * 16.) * max(0., 1. - r) * pow(vFocus, 8.);
  #endif
  gl_FragColor = vec4(vColor.rgb, light * vColor.a);
}
