attribute vec4 seed;
attribute vec4 drift;
varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;
uniform vec2 uView;
uniform vec2 uPan;
uniform vec2 uOrigin;
uniform float uTime;
uniform float uWide;
uniform float uProgress;
uniform float uFrame;
uniform float uSpeed;
uniform float uSplash;
uniform float uSize;

const float pi = 3.141593;

void main() {
  float aspect = uView.x / uView.y;
  float pixel = 1. / uView.y;
  float life = uTime * (.61 + drift.y) + seed.x * 6.28;
  float intensity = .5 + .5 * sin(life * 2.43);
  vec2 xy = position.xy;
  vUv = 2. * xy;
  vec3 cold = mix(vec3(.48, .84, 1.), vec3(.93, .81, 1.), drift.x);
  vFocus = drift.w;

  #ifdef STARS
    vec2 sky = vec2((seed.x - .5) * aspect * 1.08, .71 * seed.y);
    sky *= 1. + .046 * uProgress;
    sky -= uPan * .003;
    float altitude = .061 + min(.13, .49 * abs(sky.x));
    float size = .008 + .057 * pow(seed.z, 7.);
    float flicker = .18 + .82 * pow(intensity, 4.);
    vec2 p = sky + xy * max(size, pixel * 8.);
    vColor = vec4(cold, flicker * smoothstep(altitude, altitude + .065, sky.y));
    gl_Position = vec4(2. * p.x / aspect, 2. * p.y - projectionMatrix[2].y, .99, 1.);
  #endif

  #ifdef RAYS
    float theta = .108 + seed.x * (pi - .216);
    vec2 dir = vec2(cos(theta), sin(theta));
    float t = fract(seed.y + uProgress * .39 + uTime * .009);
    float extent = .068 + .205 * drift.w + .085 * abs(uSpeed);
    float radius = .147 + t * .81;
    float width = max(pixel * 1.65, .0016);
    vec2 p = vec2(0., .049) + dir * (radius + xy.x * extent);
    p += vec2(-dir.y, dir.x) * xy.y * width;
    float fade = smoothstep(.028, .17, t) * (1. - smoothstep(.81, 1., t));
    fade *= smoothstep(.114, .258, p.y);
    float strength = (.13 + .36 * seed.w) * (.56 + .44 * intensity);
    vColor = vec4(cold, fade * (strength + .27 * abs(uSpeed)));
    gl_Position = vec4(2. * p.x / aspect, 2. * p.y - projectionMatrix[2].y, .99, 1.);
  #endif

  #ifdef FIREFLIES
    float depth = fract(seed.y + .57 * uProgress);
    float phase = uTime * (.29 + .41 * drift.w) + drift.z * 6.28;
    float x = (seed.x - .5) * (.85 + depth * .59) * aspect;
    x += sin(phase) * .034 - uPan.x * .046 * depth;
    float y = (.123 - seed.z * seed.z * .79) * (.46 + .69 * depth);
    y += .034 * cos(phase * 1.24) + uPan.y * .024 * depth;
    y += .29 * smoothstep(.18, .93, uProgress) * drift.y;
    float size = (.012 + .057 * pow(drift.x, 3.)) * (.63 + depth * depth * 1.5);
    vec2 p = vec2(x, y) + xy * size;
    float fade = smoothstep(0., .2, depth) * (1. - smoothstep(.88, 1., depth));
    fade *= smoothstep(.022, .107, abs(x) + .46 * abs(y + .012));
    fade *= .17 + .915 * pow(intensity, 1.64);
    vec3 rose = vec3(1., .414, .69);
    vec3 warm = mix(rose, vec3(1., .86, .34), step(.5, seed.w));
    vColor = vec4(drift.w < .53 ? cold : warm, fade);
    vFocus = depth;
    gl_Position = vec4(p.x * 2. / aspect, p.y * 2. - projectionMatrix[2].y, .1, 1.);
  #endif

  #ifdef BEADS
    float t = fract(seed.z + uFrame * .047 + uTime * (.65 + drift.x * .38));
    float angle = seed.x * 2. * pi;
    float wave = smoothstep(5., 19., uFrame) * (1. - smoothstep(29., 55., uFrame));
    float radius = .047 + .27 * wave + (seed.y + t) * (.082 + .22 * uSplash);
    float top = (.012 + .31 * pow(drift.w, 3.)) * (.12 + uSplash);
    vec3 p = vec3(radius * cos(angle), 4. * top * t * (1. - t), radius * sin(angle));
    p.z -= uOrigin.y;
    float size = .002 + .015 * pow(seed.w, 4.) + .013 * uSplash * drift.z;
    float diameter = max(3. * pixel, size * uSize);
    vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.);
    vec2 stretch = vec2(1., 1. + abs(t - .5) * .87 * uSplash);
    clip.xy += 2. * xy * diameter * stretch * clip.w / vec2(aspect, 1.);
    gl_Position = clip;
    float fade = sin(t * pi) * smoothstep(4., 10., uFrame);
    fade *= .29 + .85 * uSplash + .28 * wave;
    fade *= .14 + .86 * smoothstep(-.05, .2, sin(angle) + abs(cos(angle)) * .56);
    vColor = vec4(.64, .893, 1., fade);
  #endif
}
