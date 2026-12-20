varying vec2 vUv;
uniform sampler2D uEden;
uniform sampler2D uAether;
uniform sampler2D uNight;
uniform sampler2D uMarble;
uniform sampler2D uRoses;
uniform sampler2D uNoise;
uniform vec2 uView;
uniform vec2 uOrigin;
uniform vec2 uGates;
uniform vec2 uEntry;
uniform vec2 uOrbit;
uniform vec4 uAim;
uniform vec4 uWeather;
uniform vec4 uFace;
uniform float uTravel;
uniform float uTime;
uniform float uProgress;
uniform float uHeight;
uniform float uShore;

float sq(float v) { return v * v; }

// Intersect an eye ray with the arch's vertical plane. Its intrados is
// half a circle above two straight jambs. Only the view through the opening
// changes until the camera itself crosses the threshold.
float aperture(vec2 ray, float distance, out float glimmer) {
  vec2 point = uOrigin + ray * max(0., distance);
  float above = smoothstep(-.16, .09, point.y);
  float opening, awaken;
  if (uTravel < uGates.x) {
    point.y = max(0., point.y - .568 * uHeight);
    opening = .263 * uHeight - length(point);
    awaken = 1. - smoothstep(6.2, 9.8, distance);
  } else {
    point.y -= uOrbit.y;
    opening = uOrbit.x - length(point);
    float bloom = 1. - smoothstep(6.93, 10.88, distance);
    awaken = smoothstep(.0, .34, bloom + min(2., opening) * .08 - .16);
  }
  glimmer = exp(-abs(opening) * 8.) * above * awaken * smoothstep(.2, 2.2, distance);
  return smoothstep(-.041, .041, opening) * above * awaken;
}

vec2 landscapeUV(vec2 p, float horizon, float age) {
  float aspect = uView.x / uView.y;
  float h = max(uAim.y / horizon, (1. - uAim.y) / (1. - horizon));
  float foreground = smoothstep(-.1, .42, -p.y) + .36 * smoothstep(.45, 1., abs(p.x));
  float dolly = .04 + age * (.14 + foreground * .23);
  float w = max(1.15, max(aspect * 1.05, 1.72 * min(h, 1.08) * smoothstep(.35, 1.6, aspect)));
  vec2 scale = vec2(w, max(h, 1.)) * (1. + dolly);
  vec2 parallax = vec2(uOrigin.x, uOrigin.y - 1.36) * (.017 + .048 * foreground);
  return vec2(.5, 1. - horizon) + (p + parallax) / scale;
}

vec3 sky(vec2 p, float world) {
  vec3 col;
  if (world < .5) {
    vec2 uv = landscapeUV(p, .598, smoothstep(0., uGates.x, uTravel));
    float bloom = uFace.w * (1. - smoothstep(.19, .235, uProgress));
    col = texture2D(uEden, uv, bloom * 1.86).rgb;
    // The sunset stays on the far bank. Draw the pinks and greens nearer
    // to lilac as Flora steps forward, keeping her face in focus.
    float luminance = dot(col, vec3(.25, .63, .12));
    vec3 twilight = mix(vec3(.104, .068, .235), vec3(1., .846, .987), luminance);
    col = mix(col, twilight, bloom * .47);
    float rays = .5 + .5 * sin(87. * (p.x + .31) + 53. * p.y + uTime * .38);
    float sun = exp(-sq((p.x + .25 - p.y * .66) * 3.9) - sq((p.y - .09) * 3.5));
    col += vec3(.16, .088, .033) * sun * (.4 + .6 * rays);
  } else if (world < 1.5) {
    vec2 uv = landscapeUV(p, .482, smoothstep(uGates.x, uGates.y, uTravel));
    float clouds = smoothstep(.52, .76, uv.y) * (1. - smoothstep(.47, .7, uv.x));
    uv.x -= .004 * clouds * sin(uTime * .12);
    col = texture2D(uAether, uv).rgb;
    float falls = smoothstep(.04, .39, col.b - col.r) * (1. - smoothstep(.44, .73, uv.y));
    col += vec3(.115) * falls * sin(489. * uv.y + uTime * 6. + uv.x * 330.);
  } else {
    vec2 uv = landscapeUV(p, .509, smoothstep(uGates.y, uShore, uTravel));
    float lake = smoothstep(.397, .425, uv.y) * (1. - smoothstep(.47, .493, uv.y));
    lake *= 1. - smoothstep(.11, .19, abs(uv.x - .5));
    uv.y += lake * .0024 * sin(uv.x * 64. + 92. * uv.y + uTime * 1.52);
    col = texture2D(uNight, uv).rgb;
    float stars = smoothstep(.51, .77, uv.y) * smoothstep(.36, .94, col.g);
    col += stars * .18 * sin(uTime * 2.3 + uv.x * 241. + uv.y * 372.);
  }
  return col;
}

vec3 avenue(vec2 ground) {
  float across = abs(ground.x);
  vec2 uv = ground / 2.89 + vec2(.5, .68);
  vec3 tile = texture2D(uMarble, uv, -.47).rgb;
  vec2 n = ground * vec2(.24, .26);
  float shade = texture2D(uNoise, n + vec2(uTime * .003, 0.)).b;
  shade = .73 * shade + .27 * texture2D(uNoise, n * 4. - vec2(0., uTime * .006)).b;
  float dapple = smoothstep(.4, .61, shade);
  float brass = smoothstep(.074, .31, tile.r - tile.b);
  float band = sin(ground.y * 3.1 - ground.x * 1.79 + uTime * .52);
  float light = pow(max(0., band), 4.) * brass;
  vec3 tint = mix(vec3(.56, .53, .79), vec3(1.14, 1.04, .96), dapple);
  float day = smoothstep(uGates.x - 2., uGates.x + 1., ground.y);
  float night = smoothstep(uGates.y - 2., uGates.y + 1., ground.y);
  tint = mix(tint, mix(vec3(.59, .69, .88), vec3(1.16, 1.12, .95), dapple), day);
  tint = mix(tint, mix(vec3(.16, .27, .62), vec3(.73, .84, 1.3), dapple), night);
  vec3 floorColor = tile * tint + light * vec3(.51, .43, .2);
  floorColor += mix(vec3(.22, .12, .03), vec3(.16, .3, .59), night)
    * exp(-sq(ground.x * 1.75)) * (.25 + shade);
  // The bases of the two columns meet the path in world space, before
  // and after the switch to first person. Sunset casts their shadows forward.
  float threshold = uEntry.x - ground.y;
  vec2 base = vec2(abs(ground.x - .11 * threshold) - uEntry.y * .316, threshold);
  float foot = exp(-sq(base.x * 3.1) - sq(base.y * 4.6));
  float shadeLine = exp(-sq(base.x * 4.4)) * smoothstep(-.07, .21, threshold)
    * (1. - smoothstep(.1, 2.67, threshold));
  floorColor *= 1. - .51 * foot - .32 * shadeLine;
  floorColor += vec3(.12, .079, .026) * exp(-abs(threshold) * 19.);
  floorColor *= 1. - .56 * smoothstep(.87, 1.47, across);
  float lip = smoothstep(uShore - .17, uShore - .145, ground.y);
  floorColor = mix(floorColor, vec3(.27, .32, .68) * (.72 + dapple * .45), lip);
  floorColor += vec3(1., .89, .6) * exp(-abs(uShore - .122 - ground.y) * 106.);
  return floorColor;
}

// Between the upright flower clumps the descending lens can see down to
// the soil. Lay a continuous, shaded bed along the curb in world space.
vec3 groundcover(vec2 ground, vec3 scene, float reach) {
  float across = abs(ground.x);
  float seed = sign(ground.x) * .37;
  vec2 noise = texture2D(uNoise, ground * .19).rg - .5;
  float verge = across + .083 * noise.x + .025 * sin(ground.y * 12. + seed * 8.);
  float edge = smoothstep(1.226, 1.36, verge);
  float shade = .78 + .22 * smoothstep(1.29, 1.79, across);
  float along = ground.y * .19 + seed + .008 * noise.y + .035 * (across - 1.35);
  float width = .14 + .42 * (across - 1.35) + noise.x * .025;
  vec2 uv = vec2(.94 - 1.76 * abs(fract(along) - .5), clamp(width, .016, .27));
  vec4 leaves = texture2D(uRoses, uv, .57);
  vec3 soil = vec3(.066, .054, .13);
  vec3 bed = mix(soil, leaves.rgb * vec3(.68, .66, .81), leaves.a) * shade;
  float contact = smoothstep(1.087, 1.38, verge);
  return mix(scene * (1. - .55 * contact * reach), bed, edge * reach);
}

void main() {
  float aspect = uView.x / uView.y;
  vec2 q = vec2((vUv.x - .5) * aspect - uAim.x, vUv.y - 1. + uAim.y);
  float c = cos(uAim.w), s = sin(uAim.w);
  vec2 p = mat2(c, s, -s, c) * q;
  vec2 ray = p / uAim.z;
  float world = uTravel < uGates.x ? 0. : (uTravel < uGates.y ? 1. : 2.);
  float ahead = (world < .5 ? uGates.x : uGates.y) - uTravel;
  float glow = 0.;
  float portal = 0.;
  if (world < 2.) {
    portal = aperture(ray, ahead, glow);
  }
  vec3 color = sky(p, world);
  if (portal > .0) {
    color = mix(color, sky(p, world + 1.), portal);
  }
  // Reveal the real water through the valley first. The last square of
  // marble remains opaque and passes beneath the eye as we step off it.
  float delay = .48 * smoothstep(.02, .67, length(p * vec2(1., .78)));
  float alpha = 1. - smoothstep(delay, delay + .52, uWeather.y);
  if (ray.y < 0.) {
    float depth = uOrigin.y / max(.0001, -ray.y);
    vec2 ground = vec2(uOrigin.x + ray.x * depth, uTravel + depth);
    float reach = 1. - smoothstep(4.9, 10.5, depth);
    float quay = smoothstep(uShore - 7., uShore - 3.8, uTravel);
    float paving = 1. - smoothstep(1.39, 1.46, abs(ground.x));
    float shore = 1. - smoothstep(uShore - .045, uShore, ground.y);
    paving *= mix(reach, shore, quay);
    if (paving > .001) {
      color = mix(color, avenue(ground), paving * mix(1., shore, quay));
      alpha = max(alpha, paving * shore);
    }
    if (world < .5 && abs(ground.x) > 1. && ground.y < 7.) {
      float verge = (1. - smoothstep(3.7, 7., ground.y)) * (1. - smoothstep(2.01, 3.59, abs(ground.x)));
      color = groundcover(ground, color, verge * reach);
    }
  }

  float corona = 1. - smoothstep(0., .27, length(p - vec2(0., .04)));
  color += mix(vec3(1., .78, .4), vec3(.54, .73, 1.), step(.5, world)) * glow * .6;
  color += vec3(.12, .08, .05) * corona * (1. + uWeather.x);
  color *= mix(vec3(.925, .89, .97), vec3(.94, .967, 1.), smoothstep(.19, .48, uProgress));
  vec2 centered = (vUv - .5) * vec2(aspect, 1.);
  vec2 offset = (centered - uFace.xy) / max(.05, uFace.z * 2.29);
  float behind = uFace.w * exp(-dot(offset, offset));
  float flora = 1. - smoothstep(.19, .235, uProgress);
  color = mix(color, vec3(.113, .087, .25), behind * (.41 + .16 * flora));
  gl_FragColor = vec4(color, alpha);
}
