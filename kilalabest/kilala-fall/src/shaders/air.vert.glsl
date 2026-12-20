attribute vec4 seed;
attribute vec4 phase;
uniform float uTime;
uniform float uClock;
uniform float uTravel;
uniform float uRush;
uniform float uUpdraft;
uniform float uRelease;
uniform float uLift;
uniform float uWide;
uniform float uGround;
uniform vec2 uView;
uniform vec2 uPan;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

const float tau = 6.283185;
mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

#if defined(UPDRAFT) || defined(WISP) || defined(POLLEN)
float flowTime() {
  return .38 * (uTime - 22.) + .62 * uClock - .54 * uRelease;
}

// Two rising currents unfurl on either side. A third curves in under
// the soles, descending with them as the last of the lift dies away.
vec3 current(float lane, float u) {
  float time = flowTime();
  float lift = uLift * inversesqrt(1. + .42 * uLift * uLift);
  float under = step(1.5, lane);
  float sweep = .93 * time + 6.35 * u + 2.33 * lane;
  float angle = sweep + .36 * sin(5. * u + lane) + under * 1.16;
  float radius = .21 + .44 * u + .76 * u * u + .17 * sin(4.2 * u + .5 * lane);
  float height = .054 + u * (.83 + 1.16 * u + .54 * lift);
  height += .18 * sin(7. * u - 1.8 * time + 3.2 * lane) * sin(3.14159 * u);
  float support = .87 * lift * uUpdraft;
  radius = mix(radius, .96 - .55 * sin(3.14 * u), under);
  height = mix(height, .062 + support + 1.05 * (u - .32) * (u - .32), under);
  radius += uRelease * (.57 + .24 * u);
  return vec3(radius * sin(angle), height, -uGround + .73 * radius * cos(angle));
}
#endif

void main() {
  float aspect = uView.x / uView.y;
  float t = uClock;
  float rush = uRush;
  float angle = tau * seed.x;
  float wave = sin(t * (1.1 + phase.w) + angle);
  float land = smoothstep(16., 20.6, uTime);
  vec3 p = position;
  vUv = uv;
  vFocus = phase.x;
  vec3 gold = vec3(1., .761, .383);
  vec3 ice = vec3(.52, .847, 1.);
  float size = seed.w * seed.w;
  float intensity = .75 + .25 * wave;
  float period = fract(seed.z + uTravel * .048 + .008 * t);
  float d = .27 + 16. * (1. - period);
  float fade = smoothstep(.02, .25, period) * (1. - smoothstep(.935, 1., period));
  vec2 base = vec2((seed.x - .5) * 12., (seed.y - .5) * 8.);
  vec2 drift = vec2(.074 * cos(t * .7 + seed.z * tau), .09 * wave);
  vec3 pos;
  vec4 clip;
  #if defined(UPDRAFT) || defined(POLLEN)
    float lane = float(gl_InstanceID % 3);
    float age = fract(seed.z + (flowTime() + 1.) * (.21 + .16 * phase.y));
    pos = current(lane, age);
    vec3 eddy = vec3(cos(angle + t), .78 * wave, sin(angle + t));
    fade = smoothstep(0., .14, age) * (1. - smoothstep(.79, 1., age)) * uUpdraft;
  #endif
  #ifdef STARS
    vec3 tint = mix(ice, gold, smoothstep(.21, .75, phase.z + .29 * land));
    float scale = .017 + .11 * pow(size, 4.);
    float energy = mix(.38 + .56 * size, .68, rush);
    float dust = step(.89, phase.x);
    base += drift + vec2(-.12, .97) * uTime * (1. - rush) * (1. - land);
    base -= .18 * uPan;
    vec2 at = base + vec2(0., land * .13 * sin(t * .58 + angle));
    if (gl_InstanceID > 355) fade *= 1. - land;
    clip = projectionMatrix * vec4(at, -d, 1.);
    float pixel = clamp(scale / d, .0019, .019);
    vec2 halo = position.xy * (1. + 1.7 * dust) * pixel;
    clip.xy += halo * clip.w * vec2(2. / aspect, 2.);
    vColor = vec4(tint, fade * energy * intensity);
  #elif defined(STREAKS)
    float run = fract(seed.y + uTravel * .043 + t * .088);
    float distance = 15.2 * (1. - run) + .46;
    float radius = .78 + 3.41 * seed.z;
    vec2 radial = vec2(cos(angle), sin(angle));
    vec2 through = radius * radial;
    float lengthwise = (.37 + 2.26 * size) * rush;
    vec2 normal = vec2(radial.y, -radial.x);
    clip = projectionMatrix * vec4(through + .008 * normal * position.y,
      -distance - position.x * lengthwise, 1.);
    float glow = smoothstep(.15, .41, run) * (1. - smoothstep(.86, .985, run));
    float bright = glow * (.085 + .25 * phase.w) * rush;
    if (gl_InstanceID < 7) {
      float age = fract(phase.y + t * .066);
      vec2 comet = vec2(phase.x * aspect - aspect * .25, .14 + seed.z * .55);
      comet -= vec2(.94, .49) * age;
      vec2 delta = rotate(.48) * vec2(.12 + .23 * phase.w, .00175) * position.x;
      delta += vec2(-.001, .00176) * position.y;
      clip = vec4((comet + delta) * vec2(2. / aspect, 2.), .998, 1.);
      bright = .69 * smoothstep(.02, .27, age) * (1. - smoothstep(.6, .97, age))
        * (1. - smoothstep(2.4, 3.94, uTime));
    }
    vColor = vec4(mix(ice, vec3(1., .6, .63), phase.z), bright);
  #elif defined(POLLEN)
    pos += eddy * (.02 + .12 * phase.z + .28 * uRelease);
    pos.y = max(.014, pos.y);
    float sparkle = .5 + .5 * sin(5. * t + angle);
    float scale = .014 + .032 * size + .027 * step(.9, phase.x);
    clip = projectionMatrix * viewMatrix * vec4(pos + scale * p, 1.);
    vColor = vec4(1., .82, .46, fade * (.37 + .63 * sparkle));
  #elif defined(WISP)
    // Extrude perpendicular to the projected curve so it tapers even
    // as the wind turns behind her. Keep the curve's true depth.
    float lane = float(gl_InstanceID % 3);
    float strand = float(gl_InstanceID / 3);
    float u = uv.x;
    vec3 center = current(lane, u);
    vec4 origin = projectionMatrix * viewMatrix * vec4(center, 1.);
    vec4 next = projectionMatrix * viewMatrix * vec4(current(lane, u + .002), 1.);
    vec2 tangent = (next.xy / next.w - origin.xy / origin.w) * uView;
    vec2 normal = normalize(vec2(-tangent.y, tangent.x));
    float lengthwise = sin(3.14159 * u);
    float glint = .5 + .5 * sin(12.3 * u - 2.6 * t + lane);
    float trail = lengthwise * (.3 + .7 * glint);
    float width = (.011 + .034 * trail) * mix(1., .24, strand);
    float offset = strand * (.016 + .026 * glint) * sin(9. * u - t + lane);
    clip = origin;
    clip.xy += normal * (width * p.y + offset) * clip.w * vec2(2. / aspect, 2.);
    float glow = trail * uUpdraft * (1. - uRelease) * mix(1., .68, strand);
    vColor = vec4(mix(vec3(1., .42, .57), vec3(1., .83, .42), glint), glow);
  #else
    float spin = t * (1.2 + seed.x * 1.34) + angle + uTravel * .31;
    float tilt = sin(phase.x * 23. + t * .72);
    p.z += .7 * p.x * p.x + .97 * p.y * p.y + .18 * p.y;
    p.x *= 1. + .46 * p.y;
    p.y *= .72;
    p.yz = rotate(spin) * p.yz;
    p.xz = rotate(1.17 * tilt) * p.xz;
    p.xy = rotate(spin * .66 + phase.w * tau) * p.xy;
    float scale = .039 + size * .12;
    vec3 tint = mix(vec3(1., .207, .425), vec3(1., .802, .737), phase.x);
    #ifdef UPDRAFT
      pos += eddy * (.035 + .17 * seed.y + .22 * uRelease);
      pos.x += uRelease * (.13 + .47 * phase.z);
      pos.y = max(.036, pos.y + .18 * phase.w - uRelease * uRelease * .74);
      tint = mix(tint, vec3(1., .82, .45), smoothstep(.53, .89, phase.z));
      scale = .037 + .07 * size;
      clip = projectionMatrix * viewMatrix * vec4(pos + p * scale, 1.);
      vFocus = 0.;
    #else
      float age = fract(seed.y + t * (.026 + .06 * phase.y));
      base.y = 5. * (.5 - age) + .56 * sin(angle + t * .54);
      base.x += .4 * tilt - age * .84;
      base += drift - .17 * uPan;
      float reveal = smoothstep(14.46, 18.33, uTime);
      fade *= smoothstep(.01, .15, age) * (1. - smoothstep(.88, 1., age));
      fade *= 1. - .86 * rush * (1. - reveal);
      vec2 screen = (projectionMatrix * vec4(base, -d, 1.)).xy * vec2(.5 * aspect, .5) / d;
      float title = 1. - smoothstep(.2, 2., uTime);
      vec2 target = vec2(-aspect * .238 * uWide, .25 - .22 * uWide);
      fade *= 1. - title * (1. - smoothstep(.14, .39, length((screen - target) * vec2(1., 1.6))));
      fade *= 1. - .84 * (1. - smoothstep(.02, .23, length(screen)));
      vFocus = smoothstep(.71, .99, period);
      scale *= 1. + .55 * vFocus;
      pos = vec3(base, -d);
      clip = projectionMatrix * vec4(pos + p * scale, 1.);
    #endif
    tint *= .923 + .108 * cos(spin);
    tint += vec3(.115, .107, .19) * (1. - land);
    vColor = vec4(tint, fade);
  #endif
  gl_Position = clip;
}
