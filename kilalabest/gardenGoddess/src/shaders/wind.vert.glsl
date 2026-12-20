attribute vec4 seed;
attribute vec4 drift;
uniform float uTime;
uniform float uTravel;
uniform float uProgress;
uniform vec4 uGuide;
uniform vec2 uView;
uniform vec4 uWeather;
uniform vec4 uFace;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  vUv = uv;
  float time = uTime;
  float phase = seed.x * 6.2832 + time * (.45 + drift.x);
  float t = fract(seed.z + uTravel * .072 + time * (.012 + drift.y * .019));
  float depth = 11.8 * (1. - t) + .38;
  float fade = smoothstep(.015, .22, t) * (1. - smoothstep(.979, 1., t));
  fade *= 1. - smoothstep(.69, .764, uProgress);
  float day = smoothstep(.19, .25, uProgress) * (1. - smoothstep(.427, .485, uProgress));
  float night = smoothstep(.425, .487, uProgress);
  float wind = .33 + uWeather.x * .28 + .42 * day;
  float x = (seed.y - .5) * 8. + wind * sin(phase);
  float y = .36 + seed.w * 3.17 + .145 * cos(phase * 2.1);
  vec3 p = vec3(position.xy, 0.);
  float size = .05;
  vFocus = smoothstep(.68, .983, t);

  #ifdef PETALS
    // Tumbling curled petals in a horizontal gust. Gravity determines the
    // fall, while the angle of the blade modulates lateral drag.
    float fall = fract(seed.w + time * (.032 + .063 * drift.y));
    float flutter = phase * 2.24 + uTravel * .1;
    x += .13 * cos(flutter) - .52 * fall;
    y = 3.57 - fall * 3.59 + .08 * sin(flutter * 2.);
    fade *= smoothstep(.01, .14, fall) * (1. - smoothstep(.83, 1., fall));
    p.z = .79 * p.y * p.y + .27 * p.x * p.x + .14 * p.x;
    p.y *= .78;
    p.xy = turn(flutter) * p.xy;
    p.yz = turn(phase * 2.9) * p.yz;
    p.xz = turn(cos(phase) * 1.3) * p.xz;
    size = .036 + .099 * pow(drift.z, 3.);
    vec3 tint = mix(vec3(1., .37, .52), vec3(1., .865, .88), drift.w);
    tint = mix(tint, vec3(1., .89 + .1 * drift.z, .58 + .4 * drift.w), day);
    tint = mix(tint, vec3(.51 + .39 * drift.w, .62, 1.), night);
    vColor = vec4(tint, fade);
  #else
    float beat = time * (7.6 + 3.8 * drift.y) + 7.4 * seed.x + uProgress * 45.;
    float fold = .77 + .59 * sin(beat);
    #ifdef GUIDE
      fold = .47 + .45 * sin(beat + .6);
    #endif
    p.z = abs(p.x) * sin(fold);
    p.x *= cos(fold);
    p.y *= .654;
    p.yz = turn(-.68 + .3 * sin(phase)) * p.yz;
    p.xz = turn(.69 * cos(phase * 1.67)) * p.xz;
    p.xy = turn(-.54 + .67 * sin(phase)) * p.xy;
    vec3 tint = mix(vec3(1.33, .89, .42), vec3(.74, 1., 1.12), seed.w);
    x += .45 * cos(phase * .6);
    y = .55 + seed.x * 1.28 + .29 * sin(phase * 1.56);
    size = (.088 + .11 * drift.x) * smoothstep(.15, 1.7, depth);
    vColor = vec4(tint, fade);
    #ifdef GUIDE
      vec2 offset = uGuide.xy + p.xy * uGuide.z * 1.13;
      gl_Position = vec4(2. * offset * vec2(uView.y / uView.x, 1.), .3, 1.);
      vColor = vec4(1.12, .98, .86, uGuide.w);
      vFocus = .0;
      return;
    #endif
  #endif

  vec4 clip = projectionMatrix * viewMatrix * vec4(vec3(x, y, -uTravel - depth) + p * size, 1.);
  vec2 screen = clip.xy / clip.w * .5 * vec2(uView.x / uView.y, 1.);
  float nearFace = 1. - smoothstep(.56, 1.48, distance(screen, uFace.xy) / uFace.z);
  vColor.a *= 1. - nearFace * uFace.w;
  gl_Position = clip;
}
