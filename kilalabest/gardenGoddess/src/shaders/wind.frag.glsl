uniform sampler2D uWing;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

void main() {
  vec4 color = vColor;
  #ifdef PETALS
    vec2 d = (vUv - .5) * 2.;
    d.y += .17 * d.x * d.x;
    d.x *= 1.15 - d.y * .38;
    float r = length(d);
    color.a *= 1. - smoothstep(.79 - vFocus * .47, 1., r);
    color.rgb += .11 * (d.y + .55) + .18 * exp(-abs(d.x) * 9.);
    if (!gl_FrontFacing) color.rgb *= vec3(.87, .77, .87);
  #else
    vec4 wing = texture2D(uWing, vUv, -.33 + vFocus * 1.2);
    color.rgb *= wing.rgb;
    color.a *= wing.a;
  #endif
  gl_FragColor = color;
}
