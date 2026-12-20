varying vec2 vUv;
uniform sampler2D uDawn;
uniform sampler2D uEye;
uniform sampler2D uNoise;
uniform vec4 uAim;
uniform vec4 uFlight;
uniform vec4 uWeather;
uniform vec2 uPan;
uniform float uHeight;

const float pi = 3.14159265;
const vec3 gold = vec3(1., .79, .46);

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

float star(vec2 p, float size) {
  vec2 f = abs(p / size);
  float spike = exp(-4.7 * sqrt(f.x * f.y) - .82 * (f.x + f.y));
  return .72 * spike + .53 * exp(-1.8 * dot(f, f));
}

// Celestial orbits are projected ellipses. Their line width is kept in
// screen pixels so they stay delicate while the camera closes on the moon.
vec3 orbit(vec2 p, float major, float minor, float spin, float phase) {
  p = turn(spin) * p;
  vec2 scale = vec2(major, minor);
  float d = length(p / scale) - 1.;
  float w = max(fwidth(d), .0002);
  float line = 1. - smoothstep(.1, 1.05, abs(d) / w);
  vec2 planet = scale * vec2(cos(phase), sin(phase));
  float glow = exp(-length(p - planet) * 18.);
  float node = star(p - planet, .033);
  return gold * (.28 * line * smoothstep(-.1, 1.1, .76 - p.y) + .48 * glow + node);
}

vec3 moon(vec3 sky, vec2 uv, float pitch) {
  float clock = uFlight.y;
  float wide = uAim.w;
  float zoom = smoothstep(.15, 2.77, uFlight.x);
  vec2 center = vec2(mix(.09, .191, wide) * uFlight.w, mix(-.071, .135, wide));
  center += vec2(-.18, .134) * zoom + vec2(.0, pitch * 1.45);
  center -= .012 * uPan;
  float radius = mix(.166, .317, wide) * (1. + zoom * .52);
  vec2 p = (uv - center) / radius;
  float r = length(p);
  float d = r - 1.;
  float aa = max(.001, fwidth(r));
  float disc = 1. - smoothstep(-aa, aa, d);
  float light = dot(p, vec2(.43, -.91));
  float rim = pow(max(0., .5 + .5 * light), 2.);
  float haze = exp(-abs(d) * 4.6);
  float terminator = length((p - vec2(-.084, .127)) * vec2(1., .954));
  float crescent = smoothstep(.98, 1.045, terminator);
  vec3 lunar = mix(vec3(.035, .097, .286), vec3(.245, .413, .713), r * r);
  vec2 tex = p * .325 + vec2(.13, .71);
  float maria = .67 * texture2D(uNoise, tex).b + .33 * texture2D(uNoise, tex * 4.1).b;
  lunar *= .78 + .43 * maria;
  lunar += (vec3(.94, .82, .66) + .21 * maria) * crescent * (.58 + .56 * rim);
  sky = mix(sky, lunar, disc * (.33 + .62 * crescent));
  sky += vec3(.27, .55, 1.) * haze * (.17 + .33 * rim);
  sky += mix(vec3(.37, .69, 1.), gold, rim) * exp(-max(0., abs(d) - aa) * 120.) * (.35 + rim);
  sky += vec3(.77, .87, 1.) * exp(-abs(d) * 15.) * rim * .3;
  sky += orbit(p, 1.28, 1.276, .43, .9 + clock * .062);
  sky += orbit(p, 1.72, .475, -.34, 3.55 + clock * .104);
  sky += orbit(p, 1.78, .514, -.34, .38 - clock * .065) * .55;
  return sky;
}

vec3 firmament(vec2 uv) {
  float t = uFlight.x;
  float aspect = uFlight.w;
  float pitch = smoothstep(2.44, 4.63, t);
  float zoom = smoothstep(0., 2.72, t);
  vec2 p = turn(-.042 * zoom - .31 * pitch) * (uv + uPan * .014);
  vec2 frame = vec2(max(aspect, 1.777), max(1., aspect / 1.777)) * (1.08 + .15 * zoom);
  vec2 coord = .5 + (p - vec2(.05 * zoom, pitch * .73)) / frame;
  vec3 col = texture2D(uDawn, coord).rgb;
  col += vec3(.029, .076, .139) * max(0., 1. - length(uv) * .97);
  col = moon(col, uv, pitch);
  float fade = smoothstep(.03, .26, coord.y);
  return mix(vec3(.55, .63, .95), col, fade);
}

vec3 vortex(vec2 ray) {
  float t = uFlight.x;
  float roll = .11 * (t - 4.) + .12 * sin(t * 1.93);
  float scale = mix(1.79, 3.36, smoothstep(4.43, 7.85, t));
  vec2 uv = turn(roll) * ray / scale + .5;
  vec3 cloud = texture2D(uEye, uv).rgb;
  float r = length(ray);
  float fringe = smoothstep(.385, .53, max(abs(uv.x - .5), abs(uv.y - .5)));
  cloud = mix(cloud, vec3(.067, .13, .391), fringe);
  cloud *= .93 + .3 * exp(-1.94 * r);
  return cloud;
}

vec3 well(vec2 ray) {
  float r = length(ray);
  float t = uFlight.x;
  float phase = .038 * uFlight.z;
  float fire = smoothstep(11.27, 15.5, t);
  float light = smoothstep(16.24, 17.82, t);
  vec2 uv = turn(phase) * ray * .32;
  float fog = texture2D(uNoise, uv + .5).b;
  fog += .39 * texture2D(uNoise, uv * 3.1 - phase * .011).b;
  vec3 voidColor = mix(vec3(.008, .023, .104), vec3(.106, .017, .125), fire);
  vec3 inner = mix(vec3(.048, .43, 1.), vec3(.94, .16, .57), fire);
  voidColor = mix(voidColor, vec3(.08, .146, .376), light);
  inner = mix(inner, vec3(.44, .73, 1.), light);
  vec3 color = voidColor + inner * fog * (.14 + .41 * exp(-9. * r));
  color += inner * exp(-20. * r) * .78;
  color += vec3(.69, .93, 1.) * exp(-42. * r);
  if (light > 0.) {
    // Turn the original sky back into view. The clouds lie below the
    // thresholds, dusk and the Milky Way above the keystones.
    vec2 p = turn(.32 * sin(t * 1.24)) * ray;
    vec2 sky = .5 + p / vec2(2.9, 1.72) / (1. + .48 * r);
    vec3 blue = texture2D(uDawn, sky - vec2(.035, .117)).rgb;
    vec3 purple = texture2D(uEye, .5 + turn(phase) * ray * .465 / (1. + .34 * r)).rgb;
    vec3 dusk = blue * vec3(.87, .77, .97) + vec3(.041, .012, .072);
    dusk += purple * vec3(.37, .25, .28) * smoothstep(.15, .68, r);
    color = mix(color, dusk, light * smoothstep(.0, .48, r));
  }
  return color;
}

void main() {
  float t = uFlight.x;
  vec2 uv = (vUv - .5) * vec2(uFlight.w, 1.);
  vec2 ray = (uv - uAim.xy) / uAim.z;
  vec3 color = vec3(0.);
  if (uWeather.x < 1.) {
    color = firmament(uv);
  }
  if (uWeather.x > 0. && t < 8.82) {
    float sky = smoothstep(0., 1., 1.45 * uWeather.x - .45 * vUv.y);
    color = mix(color, vortex(ray), sky);
  }
  if (t >= 6.72) {
    float shaft = smoothstep(6.72, 8.82, t);
    float reveal = smoothstep(.0, .68, (shaft * 1.62 - .91 * min(1., length(ray))));
    color = mix(color, well(ray), reveal);
  }

  // Ray intersection with the same plane and semicircular intrados as
  // the final arch mesh. The garden is already rendering behind this pass.
  float gate = uWeather.z;
  float alpha = 1.;
  if (gate > 0.) {
    vec2 local = ray * max(uWeather.w, 0.) / uHeight;
    float below = max(0., -local.y - .412);
    local.y = max(0., local.y - .113) + below * 3.8;
    float d = length(local) - .263;
    alpha -= gate * (1. - smoothstep(-.01, .011, d));
    float glow = exp(-abs(d) * 14.75) * gate;
    color += glow * vec3(.97, .68, .39);
  }
  gl_FragColor = vec4(color, alpha);
}
