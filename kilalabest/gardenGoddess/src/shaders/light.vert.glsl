attribute vec4 seed;
attribute vec4 drift;
uniform vec4 uTouch[TOUCH_COUNT];
uniform vec4 uFrom;
uniform vec4 uFace;
uniform vec4 uTo;
uniform vec4 uGuide;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
uniform vec2 uView;
uniform vec4 uWeather;
uniform vec2 uOrigin;
varying vec2 vUv;
varying vec4 vColor;
varying float vPoint;

const vec3 amber = vec3(1., .683, .245);
const vec3 white = vec3(1., .927, .773);
const vec3 ice = vec3(.383, .684, 1.);
const float pi = 3.14159265;

void main() {
  vUv = position.xy * 2.;
  vPoint = 1.;
  float time = uTime;
  float aspect = uView.x / uView.y;
  float phase = 2. * pi * seed.w + time * (.56 + drift.z);
  float size = .03;
  float alpha = 1.;
  vec3 tint = white;
  vec2 p = vec2(0.);
  #ifdef SPARKS
    float t = fract(seed.z + uTravel * .093 + time * (.009 + drift.y * .02));
    float z = 1. - t;
    float x = (seed.x - .5) * aspect * (1.12 + .66 * t * t);
    float y = (seed.y - .55) * 1.34 - .12 + .05 * t;
    float wisp = time * .33 + seed.x * 8. + seed.w * 4.;
    x += .046 * sin(wisp) - .28 * uOrigin.x * t;
    y += .061 * cos(wisp * 1.6) + t * .14;
    float blink = .5 + .5 * sin(phase * 2.8);
    float foreground = smoothstep(.72, .96, t);
    size = (.014 + .067 * pow(drift.w, 3.)) * (.39 + t * t * .92);
    size += .057 * foreground * pow(drift.x, 6.);
    tint = mix(amber, white, drift.w);
    if (drift.y > .69) tint = mix(vec3(1., .48, .62), ice, .38 + .56 * seed.x);
    p = vec2(x, y);
    vPoint = 1. - smoothstep(.43, .97, foreground * drift.x);
    alpha = (.25 + 1.14 * blink * blink) * smoothstep(.0, .21, z) * smoothstep(.0, .22, t);
    alpha *= .66 + .24 * uWeather.x;
    alpha *= 1. - uFace.w * (1. - smoothstep(.6, 1.35, distance(p, uFace.xy) / uFace.z));
  #endif
  #ifdef BLESSING
    int i = gl_InstanceID;
    float source = uFrom.w;
    tint = source < .5 ? vec3(1., .59, .27) : (source < 1.5 ? vec3(.39, 1., .84) : ice);
    float gift = uTo.z;
    if (i < 95) {
      // A comet detaches from the hand. A distribution of delayed samples
      // makes the tail deterministic when scrolling backwards.
      float lag = i == 0 ? 0. : seed.x * .33;
      float t = clamp(gift * 1.33 - lag, .0, 1.);
      float air = sin(t * pi);
      float bend = source < .5 ? -.21 : .17;
      p = mix(uFrom.xy, uTo.xy, t);
      p += air * vec2(bend * cos(t * 3.1), .095);
      float turn = phase * 2. + t * 14.;
      p += .061 * (air + .48) * lag * vec2(cos(turn), sin(turn)) * 3.;
      size = i == 0 ? .125 : .009 + .028 * drift.x;
      alpha = i == 0 ? .95 : .48 * pow(1. - seed.x, .7);
      alpha *= uFrom.z * (1. - smoothstep(.84, 1., t));
      alpha *= mix(i == 0 ? .145 : .015, 1., smoothstep(.01, .21, t));
    } else if (i < 128) {
      p = uGuide.xy + vec2(.018 * cos(phase * 2.1), .018 * sin(phase * 2.1)) * drift.x;
      size = i == 95 ? .117 : .011 * seed.y;
      alpha = uGuide.w * (i == 95 ? .52 : .29);
      tint = amber;
      vPoint = i == 95 ? .06 : .83;
    } else {
      int star = (i - 128) % 3;
      float lit = star == 0 ? .186 : (star == 1 ? .359 : .62);
      tint = star == 0 ? vec3(1., .44, .18) : (star == 1 ? vec3(.24, 1., .74) : ice);
      float orbit = time * 1.34 + float(star) * 2.0944 + drift.x * .32;
      float land = 1. - smoothstep(.735, .784, uProgress);
      p = uTo.xy + vec2(.043 * cos(orbit), .021 * sin(2. * orbit)) * land;
      alpha = smoothstep(lit, lit + .018, uProgress) * uTo.w;
      alpha *= 1. - smoothstep(.762, .771, uProgress);
      size = i < 131 ? .11 : .026 * drift.w;
      if (i >= 131) {
        p += .027 * drift.z * vec2(cos(phase), sin(phase));
      }
    }
  #endif
  #ifdef ARRIVAL
    // A double helix tightens around the length of the dress as it takes
    // shape. Let the rear strand pass behind the centre of the figure.
    float scale = uFace.z / .12;
    float show = uFace.w;
    float turn = (seed.x - .5) * 15. - uTime * 1.88 - 4.3 * show;
    if (gl_InstanceID % 2 == 0) turn += pi;
    float spread = .32 + .12 * sin(pi * seed.x) - .13 * show;
    float radius = scale * (spread + .097 * (seed.y - .5));
    p = uFace.xy + vec2(radius * cos(turn),
      scale * (.111 - seed.x * 1.03) + .19 * radius * sin(turn));
    p += .029 * vec2(cos(phase), sin(phase)) * drift.y;
    float blink = .62 + .38 * sin(phase * 3.9);
    size = mix(.009, .072, pow(drift.x, 3.)) * (.83 + .23 * scale);
    alpha = smoothstep(.0, .22, show) * (1. - smoothstep(.54, .942, show));
    alpha *= (blink + .34) * (.39 + .61 * smoothstep(-.9, -.45, sin(turn)));
    alpha *= smoothstep(.74, 1.07, distance(p, uFace.xy) / uFace.z);
    tint = uFrom.w < .5 ? vec3(1., .54, .26) : uFrom.w < 1.5 ? vec3(.61, 1., .95) : ice;
    tint = mix(tint, white, drift.x * .73);
  #endif
  #ifdef TOUCH
    vec4 contact = uTouch[gl_InstanceID % TOUCH_COUNT];
    float age = max(0., time - contact.z);
    float bounce = 1. - exp(-age * 2.85);
    float r = contact.w * (.029 + .099 * drift.x) * bounce;
    p = contact.xy + r * vec2(cos(phase), sin(phase)) + vec2(0., age * .036 - age * age * .026);
    tint = mix(amber, ice, drift.w * drift.w);
    alpha = contact.w * (1. - smoothstep(.0, 1.43, age));
    size = .046 * (.32 + seed.w) * (.53 + .78 * contact.w);
  #endif
  size = max(7. / uView.y, size);
  vColor = vec4(tint, alpha * (1. - smoothstep(.756, .789, uProgress)));
  vec2 q = p + size * position.xy;
  gl_Position = vec4(2. * q / vec2(aspect, 1.), .1, 1.);
}
