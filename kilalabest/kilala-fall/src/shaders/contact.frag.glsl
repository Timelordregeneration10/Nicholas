uniform float uHeight;
uniform float uUpdraft;
varying vec2 vPoint;

void main() {
  vec2 p = vPoint;
  float size = 1. + uHeight * .43;
  vec2 q = (p + vec2(-.09, .09)) / vec2(.46, .22) / size;
  float shade = .56 * exp(-dot(q, q)) / (size * size);
  vec2 sole = vec2(abs(p.x) - .082, p.y + .053) / vec2(.059, .132);
  shade += .69 * exp(-dot(sole, sole)) * exp(-uHeight * 9.);
  // Trace the flower in the paving as the wind gathers, leaving the
  // contact shadows visible all the way through the last few centimetres.
  float open = 1. - smoothstep(.08, 1.86, uHeight);
  float r = length(p) / (.68 + .32 * open);
  float sector = .785398;
  float a = mod(atan(p.y, p.x) + .5 * sector, sector) - .5 * sector;
  vec2 petal = (r * vec2(cos(a), sin(a)) - vec2(.48, 0.)) / vec2(.4, .126);
  float line = exp(-15. * abs(length(petal) - 1.));
  float light = .31 * exp(-2.1 * r * r) + .46 * line + .14 * exp(-dot(petal, petal));
  light *= uUpdraft * open * smoothstep(.09, .3, r);
  float alpha = clamp(shade + light, 0., 1.);
  vec3 color = mix(vec3(.125, .077, .25), vec3(1., .87, .55), light / max(.001, shade + light));
  gl_FragColor = vec4(color, alpha);
}
