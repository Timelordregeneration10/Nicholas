attribute vec4 plant;
uniform vec2 uGates;
uniform vec2 uView;
uniform vec4 uFrom;
uniform vec4 uWeather;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
varying vec2 vUv;
varying vec4 vColor;
varying float vKind;
varying float vLight;

const float pi = 3.14159265;

vec3 stalk(float height, vec2 bend) {
  float spring = height * height * (1.6 - .6 * height);
  return vec3(plant.x + bend.x * spring, plant.z * height, -plant.y + bend.y * spring);
}

void main() {
  vUv = uv;
  float t = uv.y;
  float k = 2. * uv.x - 1.;
  float seed = plant.w;
  float side = sign(plant.x);
  float z = plant.y;
  float depth = z - uTravel;
  float rhythm = uTime * 1.46 - z * 2.43 + seed * 6.28;
  float swing = sin(rhythm) * (.054 + uWeather.x * .044);
  vec2 bend = vec2(-side * (.06 + .095 * seed) + swing, .14 * cos(rhythm * .62));
  vec3 root = stalk(1., bend);
  vec3 axis = normalize(vec3(bend.x * 2. + .41 * cos(58. * seed), .71, .49 + seed * .67));
  float day = smoothstep(uGates.x - .2, uGates.x + .2, z);
  float night = smoothstep(uGates.y - .2, uGates.y + .2, z);
  float opacity = smoothstep(.61, 1.21, depth) * (1. - smoothstep(5.5, 7.7, depth));
  float bloom = 1. - smoothstep(2.28 + seed, 5.23 + seed * 2., depth);
  float radius = .032 + seed * seed * .048;
  int part = gl_InstanceID % 13;
  float tier = 0.;
  float spin = 14. * seed;
  vec3 color = mix(vec3(1., .26, .49), vec3(1., .9, .77), smoothstep(.28, .74, fract(seed * 56.)));
  color = mix(color, mix(vec3(1., .69, .15), vec3(1., .98, .82), smoothstep(.37, .59, seed)), day);
  color = mix(color, mix(vec3(.56, .52, 1.), vec3(.85, .95, 1.), seed), night);
  float hue = night;
  #ifdef OFFERING
    part = gl_InstanceID + 3;
    tier = max(0., floor(float(part - 4) / 9.));
    float start = .124 + tier * .005;
    bloom = smoothstep(start, start + .028, uProgress);
    opacity = smoothstep(.124, .14, uProgress) * (1. - smoothstep(.17, .188, uProgress));
    radius = .047 * (.45 + .55 * opacity) * (1. - tier * .22);
    color = mix(vec3(1., .73, .62), vec3(1., .28, .42), tier * .42);
    axis = normalize(vec3(.19, .42, .88));
    root = vec3(uFrom.xy, 0.);
    spin = .42 * uTime + 14. * uProgress + tier * .31;
  #endif

  vec3 U = normalize(cross(axis, vec3(0., 0., 1.)));
  vec3 V = cross(axis, U);
  vec3 p;
  vLight = 1.;
  if (part == 0) {
    // A bowed cylindrical stem. The leaves and the bloom use the same
    // position function, so the roots stay fixed in a gust.
    p = stalk(t, bend) + .004 * vec3(cos(k * pi), 0., sin(k * pi));
    color = mix(vec3(.075, .16, .19), vec3(.41, .54, .24), t);
    opacity *= smoothstep(.15, .71, t);
    vKind = 0.;
  } else if (part < 3) {
    float direction = part == 1 ? 1. : -1.;
    float base = .35 + float(part) * .15;
    float width = sin(pi * t);
    p = stalk(base, bend) + vec3(direction * t * .141, t * .21 - t * t * .124,
      k * .046 * width + t * .057);
    p.y += width * (.011 * k * k + .03 * swing);
    color = mix(vec3(.07, .24, .23), vec3(.4, .584, .25), t);
    vKind = 0.;
  } else if (part == 3) {
    float ring = uv.x * pi * 2.;
    p = root + radius * .28 * (t * (U * cos(ring) + V * sin(ring)) + axis * (1. - .74 * t * t));
    color = mix(vec3(1., .916, .41), vec3(.98, .5, .092), t);
    vKind = 1.;
  } else {
    float n = float(part - 4);
    float theta = n * (2. * pi / 9.) + spin;
    vec3 radial = U * cos(theta) + V * sin(theta);
    vec3 tangent = V * cos(theta) - U * sin(theta);
    float opening = mix(.29, 1.46 - .24 * tier, bloom) + .136 * sin(n * 7. + seed * 15.);
    float lengthwise = .11 + .93 * t;
    float flare = pow(max(.0, sin(pi * pow(t, 1.31))), .61);
    float width = k * (.31 + .082 * tier) * flare;
    float tilt = opening + .38 * (t - .4);
    float cup = .133 * k * k * flare + .093 * sin(3.4 * t);
    vec2 profile = vec2(lengthwise * sin(tilt), lengthwise * cos(tilt) + cup);
    p = root + radius * (radial * profile.x + tangent * width + axis * profile.y);
    vLight = .92 + .25 * t + .15 * dot(radial, vec3(.5, .7, -.3));
    vKind = 2.;
  }
  color *= mix(vec3(1., .955, .99), vec3(.7, .79, 1.15), hue);
  vColor = vec4(color, opacity);
  #ifdef OFFERING
    float depthScale = 1. / (1. - p.z);
    vec2 screen = uFrom.xy + (p.xy - uFrom.xy) * depthScale;
    gl_Position = vec4(screen * vec2(2. * uView.y / uView.x, 2.), .55 - p.z, 1.);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  #endif
}
