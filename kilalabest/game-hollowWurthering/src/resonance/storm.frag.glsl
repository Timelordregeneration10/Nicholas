uniform sampler2D uSky;
uniform float uExposure;

// A low-angle wave in front of the distant clouds. Its moving crest occludes
// the far end of the horizon without covering the sword hand.
vec3 tide(vec3 sky, vec2 p, float energy) {
  float advance = ramp(8., 23.);
  float x = p.x + 3. * uFrame - 61.;
  float h = p.y + 220. - x * (.47 + .00024 * x + .048 * advance);
  if (h > 175.) return sky;
  float t = .0025 * uFrame;
  float shift = cloud(vec2(x * .00023 - t, .53 + .07 * t));
  vec2 flow = vec2(x * .00035 - t, h * .00081 + .13);
  float foam = cloud(flow);
  float spray = cloud(flow * 4. + t);
  h += (shift - .51) * 53. + (foam - .5) * 22. + (spray - .5) * 9.;
  float light = exp(-abs(h) / 46.) * (.3 + .91 * foam);
  float edge = bell((h + (spray - .48) * 36.) / 6.5);
  float splash = light * smoothstep(.48, .79, foam + .21 * (spray - .5));
  float far = smoothstep(115., 584., p.x);
  vec3 base = mix(vec3(.046, .104, .29), vec3(.028, .036, .067), far);
  base += vec3(.045, .095, .24) * light * (1. - .67 * far);
  base += vec3(.017, .04, .15) * advance;
  vec3 ridge = mix(base, sky, smoothstep(-1., 1., h));
  ridge += vec3(.51,.72,1.) * splash * (.37 + 1.8 * edge);
  ridge += ICE * (.12 + .47 * advance) * smoothstep(0., 45., h) * exp(-abs(h) / 100.) * .33;
  return mix(sky, ridge, energy);
}

void main() {
  if (uFrame >= 31.) {
    gl_FragColor = vec4(0., 0., 0., 1.);
    return;
  }
  vec2 p = (vUv - .5) * uView - uOrigin;
  float f = uFrame;
  float r = length(p);
  float arc = 1. - uPrelude;
  float angle = atan(p.y, p.x);
  float t = sat((f + 18.) / 48.);
  float roll = .045 * sin(t * 5.1) - .06 * uPrelude + .14 * ramp(14., 26.);
  vec2 uv = (vUv - .5) * uView;
  uv = rotate(uv, roll);
  float size = max(1., uView.x / 1280.);
  uv = uv / vec2(1280., 720.) / size;
  uv = uv * (.74 + .13 * sin(2.9 * t));
  uv += vec2(.55 - .042 * t, .448 - .047 * t);
  vec2 pulse = p / vec2(1280., 720.);
  float flash = gate(1., 6., 8., 13.);
  float charge = gate(11., 18., 22., 31.);
  uv += pulse * (flash * .065 - .055 * charge);
  uv.y = .001 + .5 * (sqrt(uv.y * uv.y + .0036) + uv.y);
  uv.x = 1. - abs(1. - abs(uv.x));
  float launch = gate(2., 5., 8., 12.);
  vec3 surges = texture2D(uSky, uv, 1.35 * launch + .92 * charge).rgb;

  // The storm is visible only where the sword lights up the cloud layers.
  float falloff = mix(510., 1080., uExposure);
  float spot = bell(length(p * vec2(1., .82)) / falloff);
  float edge = smoothstep(.3, .89, length(vUv - .5));
  vec3 sky = mix(vec3(.036, .057, .135), vec3(.014, .013, .037), edge + arc * .16);
  float pane = smoothstep(.09, .86, surges.b) * charge * .22;
  vec3 sea = mix(pow(surges, vec3(1.16, 1.52, 1.6)), surges.b * vec3(.38, .56, .81), .25 + pane);
  sea *= vec3(.84, .91, .96) * (1. - edge * .44);
  sky = mix(sky, sea, min(1., uExposure * (spot + .4 * uExposure)));
  float veil = smoothstep(.36, .51, length((vUv - .5) * vec2(1.17, .43)));
  sky = mix(sky, vec3(.032,.032,.068), (.3 + .55 * veil) * launch);
  float bend = p.x - .0007 * p.y * p.y - 354. + .31 * p.y;
  float hollow = smoothstep(4., 181., bend);
  sky = mix(sky, vec3(.04,.091,.225), hollow * gate(10., 14., 21., 28.) * .78);
  float shimmer = .5 + .5 * cos(17. * angle + 3. * sin(11. * angle + t)) * cos(7. * angle);
  float shaft = (.046 + shimmer * .15) * exp(-r * .0033);
  sky += ICE * (shaft + .16 * exp(-r * .008)) * (1. - .58 * charge - .45 * launch);
  sky += SKY * exp(-length(p - vec2(-143., 328.)) / 260.) * (1. - uExposure);
  // Two distant lights in the cover, pulled towards the tip as the portal fills the screen.
  vec2 lens = rotate(p, -.51);
  float bow = lens.y + .00056 * lens.x * lens.x;
  float dawn = bell(bow / 140.) + .24 * bell(bow / 21.);
  sky += vec3(.42, .61, .87) * dawn * uPrelude * .58;
  sky += vec3(.12, .17, .23) * exp(-r * .0034) * uExposure * (1. - .72 * charge);
  sky = discharge(sky, p);
  if (f > 5.) {
    sky = tide(sky, p, gate(5., 9., 25., 29.));
  }
  float closing = gate(23.7, 27.3, 30., 31.);
  float shadow = smoothstep(115., 498., length(p * vec2(1., .62)));
  sky *= 1. - .78 * shadow * closing;
  float fall = smoothstep(.39, .54, length((vUv - .5) * vec2(1.12,.51)));
  sky = mix(sky, vec3(.028,.03,.046), fall * launch * .92);
  sky *= 1. - .11 * gate(19., 21., 26., 27.);
  sky = mix(sky, vec3(.038, .064, .218), ramp(30., 31.));
  gl_FragColor = vec4(sky, 1.);
}
