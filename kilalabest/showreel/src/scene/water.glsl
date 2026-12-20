varying vec2 uv0;
uniform vec2 pointer;
uniform float time, aspect, travel, sink;
uniform sampler2D grit, skyline;
uniform float immersion;

// Look up through the underside of the lake. Fast capillaries ride on a
// slower swell, with the distant ripples compressed towards the horizon.
vec3 surfaceLight(vec3 water, vec2 p, float v, float t) {
  float deep = max(0., travel);
  float rise = 1. - smoothstep(.32, 1., immersion);
  float extent = .221 + .27 * rise - .028 * deep;
  float alt = extent - v;
  float light = exp(-deep * .44);
  float shaft = (p.x + .045 - .28 * rise) / (.38 + v);
  float ray = noise(vec2(shaft * 11., t * .57));
  ray = .61 * ray * ray + .24 * noise(vec2(shaft * 32., t));
  ray += .17 * noise(vec2(shaft * 98., t * 1.33));
  float sun = exp(-1.9 * abs(shaft));
  water += light * vec3(.085, .41, .68) * exp(-2.65 * v) * (.65 + 1.1 * sun) * (.19 + 1.76 * ray);
  water += vec3(.052, .29, .52) * exp(-4.8 * v - deep * .65);
  if (alt < -.06) {
    return water;
  }
  float depth = (.48 + .24 * immersion + .21 * deep) / max(.045, alt + .097);
  vec2 q = vec2(p.x, .85) * depth * 1.45 + vec2(.042, -.17) * t;
  vec2 drift = texture2D(grit, q * .088 + t * .015).rg - .5;
  float swell = noise(q * 2. + drift * .37 + vec2(t, -.3 * t));
  float wave = noise(q * 5.1 + vec2(-t, t * .38));
  float line = wave * .26 + swell * .74;
  float lacework = noise(q * 14.7 + drift * .65 + vec2(.53, -.24) * t);
  float ridge = line - .5 + .34 * drift.y + .096 * (lacework - .5);
  vec2 refraction = vec2(p.x * .34 + drift.x * .07, .08 + 1.21 * alt + .3 * ridge);
  vec3 sky = texture2D(skyline, clamp(vec2(.5, .02) + refraction, .002, .998)).rgb;
  vec3 deepBlue = vec3(.008, .087, .187);
  vec3 ice = mix(vec3(.031, .31, .65), vec3(.32, .79, 1.), line);
  float mirror = smoothstep(.29, .68, line);
  vec3 color = mix(deepBlue, ice, mirror) * .53 + sky * (.19 + .23 * mirror);
  float lace = 1. - smoothstep(.007, .055, abs(ridge + .024));
  float flare = exp(-5.8 * abs(shaft) - 5. * v);
  color += vec3(.41, .85, 1.) * (lace * (.13 + .37 * lacework) + .31 * sun * mirror);
  color += vec3(.81, 1., 1.) * flare * (1.2 + 1.7 * ridge);
  color *= .93 - .38 * smoothstep(.18, .48, abs(uv0.x - .5));
  color += vec3(.12, .34, .48) * pow(lacework, 4.) * (.53 + .47 * sun);
  float visible = smoothstep(-.031, .13, alt + .039 * ridge);
  return mix(water, color, visible * light);
}

void main() {
  vec2 p = (uv0 - .5) * vec2(aspect, 1.);
  p += pointer * .012;
  float t = time * .33;
  float wave = .5 + .5 * sin(t + travel);
  float side = length(p * vec2(.7, 1.));
  float v = 1. - uv0.y;
  // Project a moving slit of surface light down through the suspended silt.
  float x = (p.x - .35 * aspect) / (v + .49);
  vec2 n = texture2D(grit, .21 * p + vec2(.004 * t, .005 * t - .04 * travel)).rg - .5;
  float beams = noise(vec2(x * 7. + n.r * .14, t * .21));
  beams = .63 * beams * beams + .24 * noise(vec2(x * 18., t * .37))
    + .13 * noise(vec2(x * 53. + n.y * .35, t * .44));
  float glow = exp(-2.6 * length(p - vec2(.33 * aspect, .55))) * (.59 + .42 * wave);
  vec3 water = mix(vec3(.021, .034, .063), vec3(.019, .098, .158), glow);
  water += vec3(.044, .25, .32) * glow
    + vec3(.12, .38, .45) * beams * exp(-2.85 * v - .75 * abs(x));
  water += vec3(.05, .125, .215) * exp(-2.9 * length(p + vec2(.43 * aspect, -.45)));
  water += vec3(.16, .066, .245) * exp(-2.7 * length(p + vec2(.36 * aspect, .41)));
  water += vec3(.036, .08, .13) * exp(-3. * length(p - vec2(.33 * aspect, -.36)));
  water *= 1. - .27 * smoothstep(.49, 1.05, side);
  water += vec3(.012, .016, .024) * noise(p * 7. + .055 * t);
  if (travel < 5. && sink == 0.) {
    water = surfaceLight(water, p, v, t + immersion * 1.5);
  }
  water = mix(water, vec3(.009, .038, .065), smoothstep(.0, .61, sink) * .83);
  float clearing = smoothstep(.03, .38, sink) * (1. - smoothstep(.59, .84, sink));
  float glowBehind = exp(-3.6 * length(p - vec2(.02, .14)));
  float shaft = (p.x - .23) / (.61 + v);
  float fan = noise(vec2(shaft * 17., .27 * t)) + .38 * noise(vec2(shaft * 49., .51 * t));
  water += vec3(.032, .178, .248) * clearing * glowBehind * (.28 + .61 * fan * fan);
  gl_FragColor = vec4(water, 1.);
}
