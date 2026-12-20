uniform float uRadius;
uniform float uPower;
varying vec2 vPoint;

void main() {
  float angle = atan(vPoint.y, vPoint.x);
  float r = length(vPoint);
  float distance = (r - 1.) * uRadius;
  vec2 flow = vec2(angle * .112 - uFrame * .044, r * .29 - uFrame * .032);
  float eddy = cloud(flow);
  float scratch = noiseAt(vec2(angle * .14 + uFrame * .02, r * 1.24));
  float hot = smoothstep(.38, .78, eddy);
  float current = pow(hot, 3.);
  float d = distance + (eddy - .5) * (8. - ramp(9., 15.) * 6.5) * hot;
  float vapor = exp(-abs(d) * .015) * (.22 + hot * .6);
  float edge = exp(-abs(d) * mix(.046, .23, ramp(7., 17.)));
  float wire = bell(d / max(2.4, fwidth(distance)));
  float curl = bell((d + 15. + eddy * 24. + sin(angle * 9. + uFrame * .85) * 23.) / 8.);
  float water = gate(3., 5., 17., 26.);
  float jet = max(0., .5 - abs(scratch - .5)) * hot * exp(-abs(d + 19.) / 15.) * water;
  vec3 blue = vec3(.055, .43, .98);
  float spread = ramp(9., 16.);
  vec3 layer = blue * vapor * (1. - spread * .33) + CYAN * (edge * .68 + jet);
  layer += vec3(.94, .98, 1.) * (wire + .67 * current * exp(-abs(d) * .091));
  layer += vec3(.42, .91, 1.) * (curl * hot * water + .55 * jet);
  float front = 1. - ramp(8., 13.) * smoothstep(-.08, .16, vPoint.y);
  layer *= front * (.43 + .71 * hot + .17 * water + .21 * uPrelude);
  layer *= 1. - .34 * water;
  layer += vec3(.92, .98, 1.) * wire * .42 * spread * front;
  gl_FragColor = vec4(layer, uPower * smoothstep(.43, .72, r) * (1. - smoothstep(1.14, 1.45, r)));
}
