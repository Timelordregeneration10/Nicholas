float glint(vec2 p, float angle, float size) {
  vec2 uv = rotate(p, -angle) / size;
  float core = bell(uv.y * 1.54) * bell(uv.x * .35);
  float tail = bell((uv.y + .032 * uv.x * uv.x) * 2.9) * bell(uv.x * .16);
  return core + .49 * tail + .83 * exp(-length(uv) * .32);
}

vec3 breakers(vec2 p) {
  float f = uFrame;
  float sweep = ramp(8., 14.);
  vec2 crest = p + vec2(236. + sweep * 411., -83. - sweep * 142.);
  float wave = glint(crest, -.35, 15. + sweep * 11.) * gate(8., 10., 13., 15.);
  float burst = glint(p + vec2(25., -341.), -.92, 18.) * gate(17., 18.8, 19.1, 20.);
  float speed = ramp(17., 25.);
  vec2 spray = p + vec2(622. - 232. * speed, 94. - 54. * sin(7. * speed));
  float spark = glint(spray, -.8, 17.) * gate(17., 19., 19.1, 20.5);
  spark += glint(spray + vec2(41., 43.), -.64, 11.) * gate(21., 23., 24., 25.);
  spark += glint(p + vec2(146., -478.), -.48, 36.) * gate(19., 20., 20., 21.);
  return vec3(.59,.83,1.) * wave + vec3(.26,.75,1.) * spark + vec3(.66,.92,1.) * burst;
}

void main() {
  vec2 p = (vUv - .5) * uView - uOrigin;
  float d = length(p);
  float rollout = 1. - uPrelude;
  float cool = gate(1., 6., 9., 13.);
  float red = gate(10., 12., 22., 27.);
  float blink = gate(23., 27., 30., 31.);
  float beam = abs(p.y + bell(uFrame * .36) * .000045 * p.x * p.x);
  float stripe = exp(-abs(p.x) / (278. + 86. * red));
  float streak = (.8 * exp(-beam * 1.05) + .14 * exp(-beam * .15)) * stripe;
  float pillar = exp(-abs(p.x) * 1.1 - abs(p.y) * .006);
  float strength = .46 + cool * .19;
  vec3 tint = mix(ICE, vec3(.98, .48, .52), red * .7);
  vec3 shine = tint * (streak + pillar * .69);
  shine += PEARL * starburst(p, strength) + ICE * (streak + .52 * pillar);
  shine += vec3(1., .48, .45) * red * streak * (.56 + .55 * sin(.023 * p.x + uFrame));
  float flare = exp(-length(p + vec2(92., -61.)) * .0075);
  shine += ICE * flare * (.31 * cool + .22 * blink);
  shine += vec3(.27, .57, 1.) * bell(d / 128.) * (.11 + .23 * cool + .09 * blink);
  // Blue bounce light separates the silhouette from the sea.
  vec2 wake = rotate(p - vec2(36., -83.), -.48);
  float bounce = bell(wake.x * .014) * bell(wake.y * .01);
  shine += vec3(.37, .48, .73) * bounce * gate(3., 7., 29., 31.);
  if (uFrame > 8. && uFrame < 25.) {
    shine += breakers(p);
  }
  vec2 crossRay = rotate(p, .65);
  shine += .87 * CYAN * bell(crossRay.x * 1.9) * exp(-d * .024);
  float occlusion = 1. - smoothstep(5., 24., -p.y) * .64 * rollout;
  float strengthFalloff = 1. - .27 * red - .36 * cool;
  gl_FragColor = vec4(shine, (1. - ramp(30.,31.)) * .85 * strengthFalloff * occlusion);
}
