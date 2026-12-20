// Radiating shards at the end of the cut.
float wedges(vec2 p, float count, float seed) {
  float polar = atan(p.y, p.x);
  float a = (polar + 3.14159265) * count / 6.2831853 + seed;
  float cell = floor(a);
  vec2 rand = fract(sin(vec2(cell, cell + 36.76) * vec2(73.33, 183.19)) * 4125.283);
  float limit = length(p) / (145. + rand.x * 282.);
  float width = max(0., 1. - 1. / max(.01, limit)) * (.07 + rand.y * .44);
  float d = abs(fract(a) - .5 + (rand.x - .5) * .42);
  return (1. - smoothstep(width, width + .016, d)) * step(1., limit);
}

vec3 firstHit(vec3 color, vec2 p) {
  float luma = dot(color, vec3(.33,.52,.15));
  float halo = cloud(p * vec2(.00027,.00021));
  float bright = exp(-length(p - vec2(-46., 61.)) * .006);
  float light = smoothstep(.38, .91, luma + .62 * bright * halo);
  light += max(0., .22 - abs(luma - .63)) * exp(-length(p) / 332.);
  light += bright * (.33 + .47 * halo);
  return vec3(light);
}

float softSlash(vec2 p, float rate) {
  float left = bell((p.x * .7 - p.y + sin(p.x * .013) * 12.) / (27. + .18 * abs(p.x)));
  float path = .027 * p.y * p.y / (31. + abs(p.y));
  float near = exp(-abs(p.x + path) / 86.) * (1. - smoothstep(-32., 118., p.y));
  float smear = min(1., near * 1.42 + left * .94) * exp(-length(p) * rate);
  return smear;
}

// The lens inverts as the slash crosses the camera (frames 31–37).
vec3 reverseLight(vec2 p, float f) {
  vec2 ray = rotate(p, -2.173);
  float d = length(p);
  float angle = atan(p.y, p.x);
  float pressure = noiseAt(vec2(angle * .14, .04));
  float speed = pow(pressure, 2.4) * smoothstep(120., 510., d);
  float curl = cloud(vec2(ray.x * .0004, ray.y * .0004 - .074 * f));
  float point = 1. - smoothstep(.9, 1., length((ray - vec2(86., 0.)) / vec2(93., 31.)) + .36 * (curl - .42));
  float smoke = softSlash(p, .0043);
  float beam = bell((ray.x - 52.) / 145.) * bell(ray.y / 48.);
  float trail = 1. - smoothstep(88., 172., p.y);
  float burn = smoke * (.81 + .34 * curl) + .49 * beam + point;
  burn += .62 * exp(-length(p + vec2(60., 115.)) * .007) * trail;
  burn += .52 * bell((p.x + 27.) / 63.) * smoothstep(53., 196., -p.y);
  burn += (.19 + .93 * trail) * starburst(p, .67);
  float needle = pow(abs(sin(angle * 24. + cos(angle * 7.))), 33.);
  burn += .31 * needle * exp(-d * .01);
  vec3 indigo = vec3(.036, .059, .203) + speed * .19 * (1. - ramp(31., 32.));
  vec3 core = mix(indigo, vec3(1.), sat(burn));

  // A single sharp negative between the two outward fronts.
  float cross = p.y - p.x * .74 + .00027 * p.x * p.x;
  float shadow = bell((cross + 66.) / 140.) * exp(-.0034 * d);
  float rays = (bell(ray.y / 62.) + bell((p.x + 15.) / 49.)) * .48;
  float lower = 1. - smoothstep(-13., 4., cross);
  float inverse = 1. - sat(shadow * 1.21 * lower + rays * (1. - lower) * exp(-.0021 * d));
  inverse -= .41 * bell((p.y - p.x * .14) / (9. + d * .12)) * smoothstep(290., 602., -p.x);
  inverse += .35 * exp(-abs(p.x + p.y * .15) * .28);
  core = mix(core, vec3(inverse), ramp(32.31, 32.84));

  float fan = smoothstep(-3., 1., cross - mix(130., -17., ramp(34., 35.)));
  float swing = mix(.16, .7, ramp(34., 36.));
  float flare = 1. - smoothstep(-1., 1., p.x - 42. * sin(d * .003) + .055 * d);
  float head = smoothstep(-17., 32., p.y + .29 * p.x + 27. * sin(p.x * .008));
  float feather = mix(fan, head * flare, ramp(34., 35.));
  float diagonal = abs(p.y - p.x * .855 - abs(p.x) * .045);
  float lance = bell(diagonal / (17. + abs(p.x) * .085));
  float textureLine = bell((p.x + .22 * p.y) / (20. + d * .106));
  float streaks = pow(abs(cos(angle * 21. + .49 * sin(17. * angle))), 33.);
  float fringe = exp(-d * .0038) * streaks * .64 * pressure * smoothstep(-.23, .68, -sin(angle));
  float wash = swing + (.99 - swing) * feather + lance * .52 + fringe + .29 * textureLine;
  float pencil = p.x + p.y * .72;
  float shafts = bell((pencil - 86.) / 4.) + bell((pencil - 102.) / 7.) + bell((pencil + 69.) / 9.);
  wash += exp(-abs(cross) * .012) * .23 + speed * .12 + shafts * .52 * (1. - feather);
  wash -= .16 * bell((p.y + .34 * p.x - 16.) / 59.) * smoothstep(77., 440., -p.x);
  return mix(core, vec3(wash), ramp(33.25, 33.95));
}

float streak(vec2 p, float scale, float offset) {
  float d = p.x + p.y * scale + offset;
  return (1. - smoothstep(.14, 1.53, abs(d))) + .21 * bell(d / 5.);
}

float inkWaves(vec2 p) {
  float progress = ramp(38., 43.);
  float spread = ramp(41., 46.);
  float release = ramp(46., 52.);
  float x = p.x;
  float diag = p.y - x * .666 - x * x * .00052;
  float y = p.y - mix(0., 60., progress);
  float thinning = ramp(39., 40.);
  float diagonal = 1. - smoothstep(0., 2., abs(diag) - 19. + 18.4 * thinning);
  diagonal += .74 * bell(diag * .038) * (1. - thinning);
  diagonal += (1. - smoothstep(.4, 2., abs(diag + 11.))) * thinning;
  diagonal *= 1. - ramp(40., 41.1);
  float second = bell((p.y - x * .865 - x * x * .0012) / 25.) * smoothstep(56., 350., x);
  diagonal += second * (1. - ramp(37.9, 39.6));
  // A vast white stroke sweeps from behind the raised arm to the right.
  vec2 center = vec2(-11. - 74. * spread, 490. + 25. * spread);
  vec2 axis = rotate(p - center, -.05);
  vec2 radius = vec2(593. + spread * 180., 610. + spread * 47.);
  float k = length(axis / radius);
  float front = (k - 1.) * radius.y;
  float fine = cloud(vec2(k * .28, atan(axis.y, axis.x) * .1));
  float tip = smoothstep(90., 710., x + spread * 88.);
  float width = (18. + 47. * spread) * (tip + .19) * (.64 + .53 * fine);
  float sweep = bell(front / (10. + width)) * (.38 + .18 * tip);
  sweep += 1. - smoothstep(width, width + 2., abs(front) + fine * 4.);
  sweep += .28 * bell((front + 28.) / 41.) * tip;
  sweep *= smoothstep(.0, .48, axis.x / 670. + .13 * spread);
  sweep *= ramp(38., 41.) * (.46 + .55 * spread) * (1. - release);

  float curl = y - (243. + 127. * spread) + .00087 * (x + 392.) * (x + 392.);
  float slash = bell(curl / (12. + 28. * spread)) * smoothstep(-673., -316., x);
  slash += (1. - smoothstep(.0, 8., abs(curl) - 19. * spread)) * smoothstep(-670., -156., x);
  slash *= 1. - smoothstep(-165., 224., x);
  slash *= ramp(40., 44.) * (1. - release);
  float undercut = p.y + 68. - .00028 * (x + 222.) * (x + 222.);
  float stroke = bell(undercut / 25.) * smoothstep(70., 337., -x) * (1. - ramp(38., 40.));
  return diagonal + sweep + slash + stroke;
}

// Ink fibres split the white cone into three hard-edged torn ribbons.
float brush(vec2 p) {
  float fracture = ramp(38., 43.);
  float sweep = ramp(42., 46.);
  float close = ramp(46., 50.5);
  float distance = length(p);
  vec2 ray = rotate(p, -(2.19 - .09 * uPortrait - close * .47));
  float s = max(0., ray.x);
  float t = sat(s / 741.);
  float a = ray.y / (s + 5.);
  float motion = (uFrame - 38.) * .00435;
  float noise = cloud(vec2(s * .000236 - motion, a * .132));
  float bristle = (noise - .5) * smoothstep(51., 370., s);
  float wide = mix(.59, .33, fracture);
  float d = a - .07 + .075 * bristle;
  float cone = 1. - smoothstep(wide, wide + .006, abs(d));
  float split = .045 + .31 * t + t * bristle * .27;
  float gap = 1. - smoothstep(.0, .006, abs(d - .235) - split * fracture);
  float tear = .6 + .1 * sin(s * .011 + bristle * 5.);
  float edge = a - .53 * t;
  float slash = 1. - smoothstep(.0, .012, abs(edge - .38 - bristle * .19) - (.026 + .116 * t * t));
  float top = (1. - smoothstep(.0, .006, abs(d + .21 - bristle * .12) - (.029 + .082 * t)));
  float cut = smoothstep(.0, .012, abs(d + .048 - .037 * bristle) - (t * .12 + .02) * fracture);
  float inner = smoothstep(.0, .008, abs(a + .19 - bristle * .042) - .035 * fracture);
  float chip = smoothstep(.0, .01, abs(d - .147 - .16 * bristle) - .023 * noise);
  float white = cone * (1. - gap) * inner * cut * chip;
  white = mix(white, .24 * white * noise, sweep);
  white += top * smoothstep(tear - .23, tear, t) * (1. - sweep);
  white += slash * (1. - .15 * sweep);
  float line = abs(a + .086 + .096 * sweep + bristle * .012);
  white += 1. - smoothstep(.0, .007, line - .011 - .027 * sweep);
  white += .84 * (1. - smoothstep(.0, .005, abs(a - .122) - .019)) * (1. - sweep);
  white += .44 * bell((a - .05) * 14.) * (1. - t);
  white += .68 * bell((a + .1) * 64.);
  float open = 1. - smoothstep(.1, 1., close);
  return sat(white) * step(0., ray.x) * smoothstep(.0, 3., distance) * open;
}

// The left edge catches the wind and curls back across the camera.
float tornSail(vec2 p) {
  if (p.x > 0. || p.y < 0.) return 0.;
  float s = -p.x;
  float snap = ramp(39., 42.);
  float turn = ramp(42., 46.);
  float grain = cloud(p * vec2(.00038,.00047) + vec2(-.049, .004 * uFrame));
  float rise = smoothstep(342., 746., s);
  float flare = smoothstep(389. + 134. * turn, 605. + 107. * turn, s + 32. * (grain - .5));
  float jag = 11. * sin(.13 * s + 1.76 * grain) + 18. * (grain - .5);
  float bottom = s * (.39 - .06 * turn) + 53. * rise + jag * rise;
  float top = s * (.48 - .056 * turn) + 68. * rise + 268. * flare + 2. * jag * rise;
  float fan = 1. - smoothstep(0., 2., max(bottom - p.y, p.y - top));
  float middle = p.y - .84 * s;
  float pierce = 1. - smoothstep(.2, 2., abs(middle) - s * .022 - 1.);
  float sail = 1. - smoothstep(.8, 2., abs(middle) - .29 * s + 18. * grain);
  sail *= (1. - ramp(40., 43.7)) * smoothstep(195., 535., s);
  float flake = 1. - smoothstep(0., 2., abs(p.y - .53 * s + 63. * grain) - s * .09);
  return max(max(fan, sail), max(.8 * pierce, flake * (1. - snap))) * (1. - ramp(46., 50.));
}

vec3 splitSky(vec3 action, vec2 p) {
  float shade = .73 - .19 * ramp(37., 38.) - .3 * ramp(38., 39.) - .16 * ramp(39., 40.) - .08 * ramp(40., 42.);
  float impact = brush(p);
  impact = max(impact, tornSail(p));
  impact += inkWaves(p);
  vec2 uv = vUv * vec2(1280., 720.);
  float curl = uv.x + uv.y - 136. - 15. * sin(uv.y * .013) - 7. * cos(uv.x * .04);
  float corner = (1. - smoothstep(0., 7., curl)) * ramp(41., 44.);
  impact += corner + bell(curl * .035) * ramp(42., 46.) * .43;
  float hero = smoothstep(.016, .168, max(action.r, action.b));
  impact = max(impact, hero);
  vec2 streakOrigin = p + vec2(345., -650.);
  float flashes = streak(streakOrigin, .034, 0.) + streak(streakOrigin, .061, 13.);
  flashes += streak(streakOrigin, .97, -103.) + streak(streakOrigin, 1.025, -100.);
  flashes += streak(streakOrigin, -.46, -34.) + streak(streakOrigin, -.41, -18.);
  flashes += streak(streakOrigin, .21, -19.) + streak(streakOrigin, .135, -21.);
  flashes += streak(streakOrigin, .51, -93.) + streak(streakOrigin, .475, -96.);
  impact += flashes * gate(41., 45.6, 46.1, 49.) * .88;
  impact += starburst(p, .37);
  return vec3(mix(shade, 1., sat(impact)));
}

vec3 parting(vec3 ink, vec2 point) {
  // Complete the missing follow-through. The cut opens along the same diagonal
  // as the first galaxy, with a last blue fringe before it burns out to white.
  vec2 p = rotate(point, -.43 - .14 * uEnding);
  float f = uFrame;
  float radius = length(p);
  float time = ramp(46., 55.5);
  float center = -215. + time * 264.;
  float cut = p.y - center - p.x * p.x * (.00036 - .00028 * time);
  float front = ramp(47., 60.);
  float noise = cloud(vec2(p.x * .000065 + f * .019, p.y * .0004));
  float debris = (noise - .5) * 118. * sin(front * 3.141593);
  float extent = 4. + front * front * (uView.x * .31 + 386.) + 53. * front;
  float sd = abs(cut) + debris - extent;
  float glint = starburst(vec2(p.x + 370. - time * 934., cut), 2.5);
  float arc = 1. - smoothstep(-2., 1.5, sd);
  float echo = exp(-abs(sd - 29. - debris * 1.23) * .29);
  float glare = exp(-abs(sd) / (18. + 130. * front));
  float star = wedges(p - vec2(-175. + front * 380., center), 46., .72);
  vec3 flare = vec3(1.) * (arc + glint + echo + star * .65);
  flare += vec3(.46, .74, 1.) * glare * 1.29;
  flare += vec3(.25,.4,.59) * front * bell(radius * .002);
  return ink + flare * ramp(46., 47.8);
}

vec3 impacts(vec3 action, vec2 p, float quiet) {
  float first = firstImpact();
  if (first > 0.) {
    return mix(action, firstHit(action, p), first * (1. - quiet * .58));
  }
  if (uFrame < 30.05) return action;
  vec3 c = reverseLight(p, uFrame);
  if (uFrame > 36.95) {
    c = mix(c, splitSky(action, p), ramp(36.95, 38.12));
  }
  if (uFrame > 46.) {
    c = parting(c, p + uOrigin);
  }
  c = mix(c, c * .66 + .12, quiet * (1. - ramp(46., 53.)));
  return mix(action, c, ramp(30.05, 31.));
}
