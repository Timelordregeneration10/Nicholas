uniform float uTip;

// A moving pair of breaking light fronts. S is distance along a ray, D is
// distance from its curved axis. The eddy coordinates travel with the front.
vec3 wave(vec2 p, float side, float charge) {
  float s = p.x * side;
  if (s <= 0.) return vec3(0.);
  float reach = sat(s / 660.);
  float slope = mix(.36, .067, charge) + .048 * sin(uFrame * .6);
  float curve = s * (slope + .000095 * s) + 18. * sin(s * .0054) * charge;
  if (side > .0) {
    curve = s * (.72 + charge * .11 + s * .00081 * charge) - 21. * sin(s * .013);
  }
  vec2 uv = vec2(s * .00032 - uFrame * .021, (p.y - side * curve) * .00116);
  float eddy = cloud(uv + side * .28);
  float nick = (eddy - .48) * (6. + 21. * reach);
  float d = p.y - side * curve + nick;
  float w = (3. + min(s * (.043 + .119 * charge), 81.)) * (.82 + .25 * eddy);
  float edge = abs(d) - w;
  float branch = abs(d + w * 1.7) - w * .17;
  float glow = exp(-abs(edge) * .026);
  float cuts = smoothstep(.36, .42, eddy + .18 * sin(d / w * 2.8));
  float dark = sat(1. - reach * (1.05 - .48 * charge)) * (side > 0. ? .94 : .68 + charge * .4);
  float crest = (1. - smoothstep(-.6, 1., edge)) * (.73 + .27 * cuts);
  crest += (1. - smoothstep(.0, 2., branch)) * smoothstep(.43, .55, eddy);
  vec3 sheen = mix(vec3(1., .99, 1.), vec3(.44, .75, 1.), reach * .83);
  return (sheen * crest + ICE * glow * .22) * dark;
}

// Broad dark fins open behind the crystal. Each edge splits into smaller
// strips where the angular noise crosses a threshold.
float fin(vec2 p, float angle, float width, float bend) {
  vec2 q = rotate(p, -angle);
  if (q.x < .0) return 0.;
  float u = q.x;
  float v = q.y / (u + 1.);
  float shear = bend * sin(u * .0053 + uFrame * .137);
  float n = cloud(vec2(u * .000195 + uFrame * .006, v * .154 + .53));
  float d = (v + shear) / width + (n - .5) * (.36 + .53 * ramp(15., 23.));
  float fringe = .44 * n + .15 * sin(d * 7. + n);
  return 1. - smoothstep(.76 + fringe, .79 + fringe, abs(d));
}

vec3 petals(vec3 sky, vec2 p, vec2 blade) {
  float f = uFrame;
  float split = ramp(14., 24.);
  float t = gate(6., 13., 30., 31.);
  float till = gate(16., 21., 25., 29.);
  float r = length(p);
  float left = fin(p, 2.78 + .056 * sin(.32 * f), .109 + .05 * sin(.52 * f), .092);
  float leftEdge = fin(p, 2.89 + .024 * f / 25., .065, .096);
  float vane = fin(p, 1.69 - .072 * sin(.4 * f), .146 - .076 * split, -.106);
  float glass = fin(p, 1.84, .23 + .12 * till, .02);
  float reflection = fin(p, 2.22 + .2 * split, .45, .05);
  float fall = exp(-r * .001);
  float tone = .21 + .62 * fall;
  vec3 deep = vec3(.043, .033, .153);
  vec3 edge = vec3(.12, .37, 1.);
  vec3 iris = mix(vec3(.21, .26, 1.), vec3(.59, .65, 1.), split);
  float glint = .42 + .51 * sin(.018 * blade.x - .24 * f);
  sky += iris * glass * fall * (.26 + .28 * till);
  sky = mix(sky, mix(deep, iris, .32 + .17 * glint), t * reflection * .47);
  float flow = cloud(vec2(atan(p.y, p.x) * .088 - .004 * f, r * .000069 + f * .003));
  float shoulder = -.15 * (p.y - 360.) + p.x + 430. + 60. * flow;
  float wing = smoothstep(105., 233., p.y) * (1. - smoothstep(-27., 13., shoulder));
  sky = mix(sky, vec3(.036, .024, .142), gate(17., 21., 25., 29.) * wing * .89);
  sky = mix(sky, deep * tone, t * max(vane, left) * (.51 + .34 * flow));
  sky = mix(sky, edge * tone, t * leftEdge * (.56 - .46 * split));
  sky += t * ICE * fall * flow * .91 * fin(p, 2.83 + .11 * split, .026, .085);
  sky += t * vec3(.17, .35, .83) * flow * fin(p, 1.55 + .09 * sin(.32 * f), .024, .09);
  sky += edge * .55 * t * fin(p, 1.312 + .15 * split, .009, -.085);
  return sky;
}

vec3 discharge(vec3 sky, vec2 p) {
  float f = uFrame;
  float activeTime = (1. - uPrelude) * (1. - ramp(30.1, 31.));
  float angle = 2.163 + .02 * sin(.47 * f) - .15 * uPortrait;
  vec2 q = rotate(p, -angle);
  float s = max(0., q.x);
  float rise = smoothstep(0., 6., s);
  float red = gate(10.3, 11.15, 25., 27.);
  float purple = gate(17., 21., 26., 28.);
  float lit = gate(3., 5.8, 8.4, 12.);
  float pressure = ramp(1., 6.);
  float collapse = ramp(24.9, 28.5);
  float shock = gate(26., 28., 29., 31.);
  float opening = gate(-5., 3., 10., 13.2);
  vec3 color = sky;

  if (f > 5.9) {
    color = petals(color, p, q);
  }
  if (f < 15. || f >= 26.) {
    float wake = opening * (1. - .15 * pressure) + shock * .76 + .5 * (1. - ramp(-2., 2.));
    color += wave(p, 1., pressure * (1. - collapse)) * wake;
    color += wave(p, -1., pressure * (1. - collapse)) * wake;
    float detonation = bell((f - 6.3) / 2.15);
    float sweep = 68. + 28. * (f - 5.) * (f - 5.);
    vec2 center = p - vec2(-sweep, 24. + .21 * sweep);
    color += vec3(.74, .86, 1.) * (exp(-length(center) * .01) * detonation * .83);
    color += vec3(.42, .78, 1.) * exp(-length(p - vec2(-55., 102.)) / 179.) * lit * .46;
  }

  float a = q.y / max(1., s);
  float n = cloud(vec2(a * .086, s * .0001 - f * .005));
  float widening = gate(5., 10.5, 19., 26.);
  float wall = .171 - .118 * purple + .031 * widening;
  float ripple = .009 * sin(s * .013 + f * .21) + .038 * (n - .5);
  float edge = (abs(a + ripple) - wall) * s;
  float body = (1. - smoothstep(-.45, .67, edge)) * rise * ramp(5., 10.5);
  float seam = exp(-abs(edge) * .15);
  float hot = exp(-abs(q.y) / max(20., s * .44));
  vec3 violet = mix(vec3(.114, .043, .179), vec3(.146, .061, .47), purple);
  vec3 shade = mix(violet * 2., violet, smoothstep(.04, .085, abs(a)));
  shade += vec3(.13, .26, .65) * (seam * .76 + step(.16, a) * .24);
  shade *= 1. - .44 * smoothstep(180., 720., s);
  color = mix(color, shade, body);
  float fire = gate(9.8, 11.8, 25., 27.5);
  float veinWidth = mix(.062, .009, smoothstep(10., 24., f)) * s + 1.3;
  float vein = (1. - smoothstep(.0, 1.3, abs(q.y) - veinWidth)) * rise;
  float far = smoothstep(10., 500., s);
  vec3 crimson = mix(vec3(1., .57, .75), vec3(.93, .21, .146), far);
  crimson = mix(crimson, vec3(1., .29, .52), purple * .68);
  float lightning = bell((f - 11.35) / .85) + bell((f - 15.) / 1.3);
  vec3 surround = mix(vec3(1., .02, .13), vec3(.95, .07, .71), purple);
  color += surround * exp(-abs(q.y) / 69.) * fire * rise * (.4 + lightning * .27);
  color = mix(color, crimson * (1. + lightning * .37) * (.81 + n * .34), vein * fire);
  color += vec3(.43, .06, .32) * red * exp(-length(p) / 128.);
  color += vec3(.61, .64, .87) * purple * hot * rise * step(.053, abs(a)) * (.42 + .36 * n);
  float thin = abs(a) - .108;
  color += vec3(.77, .86, 1.) * exp(-abs(s * thin) * .44) * purple * rise * .7;

  // The flare grows into a spike, is swallowed by the red crystal, then
  // contracts into an ellipsoid over the hand before the second impact.
  float axial = (s / max(1., uTip)) * 2. - 1.;
  float width = min(49., 15. + uTip * .102) * sqrt(max(0., 1. - axial * axial));
  float remnant = gate(27., 28., 29., 31.);
  float speed = smoothstep(4., 10., f) * (1. - ramp(22., 26.));
  float taper = min(102., s * .163);
  width = mix(width, taper, speed * ramp(7., 10.));
  width *= 1. - .76 * bell((f - 7.) * 1.22);
  float scratch = (n - .5) * 10.8 * speed;
  float core = (1. - smoothstep(-.4, 1., abs(q.y + scratch) - width)) * rise;
  core *= 1. - smoothstep(1., 1.02, axial);
  float crystal = (1. - ramp(10., 11.) + ramp(25., 26.4));
  float first = 1. - ramp(2., 6.);
  float halo = bell(q.y / (width + 37.)) * rise * bell(s / (uTip + 44.));
  color += mix(vec3(.31, .66, .99), vec3(1., .83, .81), collapse) * halo * crystal * .42;
  float cool = gate(7., 9., 11., 12.) * smoothstep(303., 750., s);
  vec3 ivory = mix(vec3(1., .986, .953), vec3(.47, .62, .89), cool);
  color = mix(color, ivory, crystal * core);
  color += first * fin(p, 2.35, .122, .11) * smoothstep(60., 100., s) * bell(s * .0052) * CYAN;
  color += first * fin(p, 1.92, .18, .018) * bell((s - 106.) * .019) * vec3(.7, 1., 1.);
  color += CYAN * first * bell(length(p - vec2(-42., 96.)) * .012) * .93;
  if (f > 25.) {
    float lingering = smoothstep(63., 280., s) * (1. - smoothstep(0., 6., abs(q.y) - 6.));
    float rebound = gate(26.9, 28., 29., 30.7);
    color += PEARL * rebound * rise * smoothstep(43., 93., s)
      * (1. - smoothstep(.078, .11, abs(a))) * 1.55;
    color = mix(color, vec3(.9, .16, .13), (shock + remnant * .23) * lingering * .4);
    color += vec3(.85, .84, 1.) * exp(-length(p) * .003) * shock * .19;
    float returnBlow = smoothstep(119., 205., s) * (1. - smoothstep(.014, .079, abs(a)));
    color = mix(color, vec3(.81,.12,.09), returnBlow * gate(29., 30., 30.7, 31.) * .78);
  }
  return mix(sky, color, activeTime);
}
