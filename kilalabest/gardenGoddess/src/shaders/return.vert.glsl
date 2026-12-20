attribute vec4 seed;
uniform vec2 uView;
uniform vec4 uHands;
uniform vec3 uLanding;
uniform float uTime;
varying vec2 vUv;
varying vec4 vColor;
varying float vPoint;

const float pi = 3.14159265;
const int lights = LIGHT_COUNT;

void main() {
  int i = gl_InstanceID % lights;
  bool image = gl_InstanceID >= lights;
  float star = float(i % 3);
  bool head = i < 3;
  float lag = head ? 0. : .206 * seed.x;
  float aspect = uView.x / uView.y;
  float moment = uLanding.z - lag - star * .022;
  float rise = smoothstep(.012, .33, moment);
  float t = smoothstep(.28, 1., moment);
  float lift = sin(pi * t);
  float turn = star * pi * 2. / 3. + 4.26 * t + uTime * .21;
  vec2 lip = vec2((uHands.x - .5) * aspect, uHands.y - .5);
  vec2 p = mix(lip, uLanding.xy, t);
  p.y -= .44 * uHands.w * (1. - rise);
  // Diverge into three small orbits, coalesce and land at the point
  // where the guardian's feet meet the mirror. Every sample is reversible.
  float radius = min(.19, aspect * .32);
  p.x += lift * radius * cos(turn);
  p.y += lift * (.188 + .082 * sin(turn));
  vec2 dust = vec2(cos(seed.w * pi * 2.), sin(seed.w * pi * 2.));
  p += dust * lag * (.11 + .09 * seed.z) * (.17 + lift);
  float size = head ? .144 : .009 + .037 * seed.z;
  float a = head ? .928 : .65 * (1. - .72 * seed.x);
  a *= smoothstep(-.061, .237, moment) * (1. - smoothstep(.955, 1.069, moment));
  if (image) {
    float shore = mix(-.56, uLanding.y, t);
    p.y = shore * 2. - p.y;
    p.x += .0045 * sin(515. * p.y + 2.8 * uTime);
    a *= .43 * smoothstep(.19, .4, t);
    size *= 1.26;
  }
  vec3 tint = star < .5 ? vec3(1., .466, .167) :
    star < 1.5 ? vec3(.231, 1., .721) : vec3(.437, .683, 1.);
  if (head && !image) {
    // A single bright burst, just before the first water rings appear.
    float flash = exp(-abs(uLanding.z - 1.004) * 17.);
    a += flash * .412;
    size += flash * .13;
  }
  vUv = position.xy * 2.;
  vColor = vec4(tint, a);
  vPoint = image ? .49 : 1.;
  gl_Position = vec4(2. * (p + position.xy * size) / vec2(aspect, 1.), .1, 1.);
}
