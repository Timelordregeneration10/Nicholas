varying vec2 vUv;
uniform sampler2D uSky;
uniform sampler2D uWaves;
uniform sampler2D uMirror;
uniform vec2 uView;
uniform vec2 uPan;
uniform vec2 uOrigin;
uniform vec4 uTouches[5];
uniform float uHorizon;
uniform float uTime;
uniform float uFrame;
uniform float uProgress;
uniform float uTravel;
uniform float uWide;
uniform float uSplash;
uniform float uEye;
uniform float uFocal;
uniform float uImpact;

const vec3 silver = vec3(.62, .86, 1.);
const vec3 azure = vec3(.23, .63, 1.);

float sat(float x) {
  return clamp(x, 0., 1.);
}

float bell(float x) {
  return exp(-x*x);
}

float mist(vec2 p) {
  float a = texture2D(uWaves, p * vec2(1.3, 7.) + uTime * vec2(.008, -.005)).b;
  float b = texture2D(uWaves, p * vec2(2.9, 14.) - vec2(uTime * .018, 0.)).b;
  return (.7 * a + .3 * b);
}

// Coordinates use viewport heights and start at the vanishing point.
// The shore, ridges and galaxy subtend different angles during the dolly.
vec3 sky(vec2 p) {
  float aspect = uView.x / uView.y;
  float h = max(p.y, 0.);
  float focal = mix(.205, .475, uWide);
  float v = atan(h / focal) / atan(.685 / focal);
  float ridge = 1. - smoothstep(.26, .61, v);
  float coast = 1. - smoothstep(.0, .16, v);
  float depth = .018 + .096 * ridge + .134 * coast;
  float width = max(.661, aspect * 1.06);
  float u = (p.x + uPan.x * (.002 + depth * .079)) / (width * (1. + depth * uProgress));
  v /= 1. + uProgress * (.035 + .075 * ridge);
  vec2 tex = vec2(.5 + u, .004 + .994 * v);
  vec3 color = texture2D(uSky, tex).rgb;
  // Keep stellar pinpoints round on phones while fitting the entire valley.
  float blend = smoothstep(.41, .63, v) * (1. - uWide);
  vec2 zenith = vec2(.512 + p.x / 2.24 + .018 * uProgress, .395 + h * .935);
  color = mix(color, texture2D(uSky, zenith).rgb, blend);
  float star = smoothstep(.46, 1., v) * smoothstep(.47, .98, color.g);
  float pulse = sin(uTime * 2. + dot(tex, vec2(132., 212.)));
  color *= .88 + .22 * star * pulse;
  color = mix(color, color * vec3(.75, .69, .81), smoothstep(.48, .94, v));
  color += vec3(.024, .006, .047) * smoothstep(.37, .95, v);

  float center = p.x * (1. - .13 * uProgress);
  float halo = bell(center / (.155 + .075 * uWide));
  float glow = halo * bell((h - .06) / (.13 + .07 * uProgress));
  color += vec3(.11, .25, .29) * glow;
  color += vec3(.15, .14, .16) * halo * bell(h / .065);
  if (h < .105) {
    float fog = mist(p + vec2(uTravel * .023, 0.));
    float bank = smoothstep(.22, .79, fog);
    float density = (.22 + .39 * bank) * bell(h / (.018 + bank * .037));
    color = mix(color, vec3(.57, .76, .96), density);
    color += vec3(.24, .318, .36) * (.39 + bank * .74 + halo * .32) * exp(-h * 76.);
  }
  return color;
}

// Derivative of a travelling packet of circular waves. xy is the
// surface slope, z stores the light caught along the forward crest.
vec3 ring(vec2 delta, float radius, float width, float strength) {
  float r = length(delta);
  float x = (r - radius) / width;
  float envelope = bell(x * .44) * strength * smoothstep(0., width * 2., r);
  float wave = sin(x * 2.75);
  return vec3(delta * wave / max(r, .0001), pow(max(0., -wave), 4.)) * envelope;
}

vec3 surfaceWaves(vec2 pos, vec2 noise) {
  vec2 d = pos - uOrigin;
  float r = length(d);
  float opened = smoothstep(2., 9., uFrame);
  float crest = .13 + .42 * uSplash;
  float strength = opened * (.86 + .58 * uSplash);
  float roll = uTime * .22 + uFrame * .018;
  float rip = fract(roll);
  float stepWave = smoothstep(48., 58., uFrame);
  float radius = .078 + .007 * sin(uTime * 2.01) + .32 * smoothstep(7., 28., uFrame) - .355 * smoothstep(31., 56., uFrame);
  d.x += .016 * stepWave;
  vec2 rough = d + noise * (.006 + .016 * uSplash);
  vec3 slope = ring(rough, radius, .021, strength * .81);
  slope += ring(rough, radius + .086 + .016 * sin(uTime * 1.46), .016, strength * .41);
  slope += ring(rough, radius + rip * .69, .032, strength * 2.1 * rip * (1. - rip));
  slope += ring(rough, radius + .17 + rip * .96, .037, strength * 1.33 * rip * (1. - rip));
  slope += ring(rough, crest, .037, 1.3 * uSplash);
  slope += ring(rough, crest + .18, .022, uSplash * .94);
  slope *= 1. - .23 * smoothstep(.6, 1.7, r);

  // Much closer rings encircle the vial in the opening shot.
  if (uFrame < 19.) {
    float z = uEye * uFocal / (.955 + .014 * uFrame - uHorizon);
    vec2 front = pos - vec2(-uPan.x * .006, z);
    front.y *= .82;
    front += noise * .008 * z;
    float arc = .68 + .26 * sin(atan(front.y, front.x) * 4. + uTime * 1.68);
    float phase = fract(uTime * .18 + uFrame * .017);
    float power = (1. - smoothstep(6., 19., uFrame));
    slope += ring(front, z * (.238 + .009 * cos(uTime)), z * .012, power * arc);
    slope += ring(front, z * (.166 + .007 * sin(uTime)), z * .009, power * arc * .66);
    slope += ring(front, z * (.07 + .29 * phase), z * .012, power * 2.9 * phase * (1. - phase));
  }
  for (int i = 0; i < 5; i++) {
    vec4 touch = uTouches[i];
    float t = uTime - touch.z;
    if (t >= 0. && t < 2.45) {
      vec2 diff = pos - vec2(touch.x, touch.y - uTravel);
      float scale = max(.55, touch.y - uTravel) / uFocal;
      float amp = touch.w * smoothstep(0., .1, t) * (1. - smoothstep(.13, 2.45, t));
      slope += ring(diff, scale * sqrt(t) * .159, scale * .009, amp);
    }
  }
  // The stone hits the lake where the goddess stood. Disturb the reflected
  // sky at the actual contact point, including while backing out of the dive.
  if (uImpact > 0. && uImpact < 1.) {
    float t = uImpact;
    float energy = smoothstep(0., .047, t) * (1. - smoothstep(.21, .95, t));
    vec2 ripple = d + noise * .021;
    slope += ring(ripple, .024 + .78 * sqrt(t), .018, energy * 2.35);
    slope += ring(ripple, .013 + .57 * sqrt(t), .022, energy * 1.67);
    slope += ring(ripple, .47 * t, .04, energy * 1.22);
  }
  return slope;
}

vec3 lake(vec2 p) {
  float aspect = uView.x / uView.y;
  float distanceToEye = uEye * uFocal / max(.0007, p.y);
  vec2 position = vec2(p.x / uFocal, 1.) * distanceToEye;
  vec2 world = position + vec2(0., uTravel);
  vec2 flow = uTime * vec2(.013, .021);
  world.y += .052 * sin(1.32 * world.x + 1.09 * world.y - uTime * .44);
  vec2 a = texture2D(uWaves, world * vec2(.38, .78) + flow).rg - .5;
  vec2 b = texture2D(uWaves, world * vec2(.88, 1.18) - flow * 1.23).gr - .5;
  vec2 c = texture2D(uWaves, world * vec2(.09, .29) - flow * .53).rg - .5;
  vec2 capillary = texture2D(uWaves, world * vec2(.82, 2.7) + .014 * c + flow * 1.31).rg - .5;
  vec2 wind = a * .58 + b * .42 + c * .69 + capillary * .29;
  vec3 wave = surfaceWaves(position, a + b);
  float near = smoothstep(0., .38, p.y);
  float lakeMask = smoothstep(0., .037, p.y);
  vec2 offset = wind * vec2(.008, .025) * (.39 + near * .74);
  offset += wave.xy * vec2(.013, .03) * (.56 + near);
  vec2 mirror = p + offset * lakeMask;
  mirror.y = abs(mirror.y);
  vec3 reflected = sky(mirror);
  vec2 uv = vec2(.5 + mirror.x / aspect, uHorizon + mirror.y);
  vec4 object = texture2D(uMirror, uv);
  reflected = reflected * (1. - object.a) + object.rgb;

  float facing = sat(p.y / length(vec3(p, uFocal)));
  float fresnel = pow(1. - facing, 4.);
  vec3 deep = vec3(.009, .037, .108);
  vec3 water = mix(deep, reflected * vec3(.91, .955, 1.), .52 + fresnel * .42);
  water *= mix(vec3(1.), vec3(.395, .54, .773), smoothstep(.145, .63, p.y));
  water += vec3(.025, .1, .185) * lakeMask * bell(p.x / .32) * bell(p.y / .26);

  // Broken path of moonlight, most concentrated near the horizon.
  float path = bell((p.x + offset.x * 3.) / (.033 + p.y * .24));
  float highlights = smoothstep(.136, .475, wind.y + .24 * capillary.x);
  float glitter = smoothstep(.315, .54, .82 * capillary.y + .37 * a.x + .18 * b.y);
  water += silver * path * (.067 + highlights * .49) * exp(-p.y * 2.);
  water += silver * (.48 * glitter + .031 * highlights) * lakeMask;
  water += mix(azure, silver, sat(.67 + wind.x)) * (wave.z * .49 + .108 * abs(wave.y)) * lakeMask;
  water += azure * (.085 * length(wave.xy)) * lakeMask;

  // Foam and a shallow pool of light tied to the exact intersection of
  // the rig with the plane, including the change from two feet to one.
  vec2 delta = position - uOrigin + vec2(.016 * smoothstep(48., 58., uFrame), 0.);
  float dist = length(delta);
  float intensity = smoothstep(2., 9., uFrame);
  float halo = bell(dist / (.21 + .36 * uSplash));
  float foam = sat(.55 + (a.x + b.y) * 1.4 + wave.z);
  water += vec3(.27, .57, .74) * halo * intensity * (.25 + uSplash * (.44 + foam * .76));
  water += silver * bell((dist - .3) / .182) * uSplash * foam * foam * .55;
  float impulse = smoothstep(.0, .056, uImpact) * (1. - smoothstep(.074, .49, uImpact));
  water += silver * bell(dist / .137) * impulse * (.94 + foam);
  return water;
}

void main() {
  float aspect = uView.x / uView.y;
  vec2 p = vec2((vUv.x - .5) * aspect, vUv.y - (1. - uHorizon));
  vec3 color = p.y >= 0. ? sky(p) : lake(vec2(p.x, -p.y));
  float line = exp(-abs(p.y) * uView.y * .92);
  color += silver * line * .108;
  color += azure * exp(-abs(p.y) * 125.) * .056;
  gl_FragColor = vec4(color, 1.);
}
