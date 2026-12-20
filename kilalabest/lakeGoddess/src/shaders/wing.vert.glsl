attribute vec4 feather;
varying vec2 vUv;
#ifdef BEADS
  attribute vec4 drop;
  uniform vec2 uView;
  uniform float uSize;
  varying vec4 vColor;
  varying float vFocus;
#else
  varying vec3 vWorld;
  varying vec3 vWing;
#endif
uniform float uTime;
uniform float uLift;
uniform float uOpen;
uniform float uFrame;
uniform float uReach;
uniform float uAmbient;

vec3 direction(float elevation, float sweep) {
  return vec3(cos(elevation) * cos(sweep), sin(elevation), cos(elevation) * sin(sweep));
}

void main() {
  #ifdef BEADS
    vec3 local = vec3(drop.xy, -.018);
  #else
    vec3 local = position;
    vUv = uv;
    vWing = local;
  #endif
  float side = feather.x;
  float clock = uTime * 1.88 + uFrame * .075;
  float pitch = clamp(uLift, -1.1, 1.08);
  float up = max(pitch, 0.);
  float down = max(-pitch, 0.);

  // Unroll the wing into span and chord coordinates about the shoulder.
  vec2 q = mat2(.766, -.643, .643, .766) * ((local.xy - vec2(0., .104)) * vec2(.645, .596));
  float span = q.x;
  float chord = q.y;
  float arm = .576 + .258 * up - .167 * down;
  float flight = -.088 + .69 * up - .683 * down;
  flight = mix(-1.51, flight, uOpen);
  float sweep = .28 * down - .225 * up + .133 * uAmbient * sin(clock - 1.56 + side * .14);

  // Integrate a rounded wrist hinge so the two bones keep their lengths.
  float joint = .22;
  float flex = clamp((span - joint + .143) / .286, 0., 1.);
  float distal = .143 * flex * flex + max(0., span - joint - .143);
  vec3 inner = direction(arm, -.19);
  vec3 outer = direction(flight, sweep);
  vec3 axis = normalize(mix(inner, outer, flex));
  vec3 normal = normalize(cross(vec3(0., 0., 1.), axis));
  float twist = (.32 * down - .14 * up) * flex;
  vec3 crossAxis = normal * cos(twist) + cross(axis, normal) * sin(twist);
  float breadth = mix(.56, 1., uOpen) * (1.03 + up * .07);
  vec3 p = vec3(.033, .755, -.072) + inner * (span - distal) + outer * distal;
  p += crossAxis * chord * breadth;
  p.z += local.z + .041 * sin(span * 5.) - chord * chord * 1.15;

  // Each shaft has its own phase and flexes away from the overlying skin.
  float tip = feather.y * feather.y;
  float phase = clock - span * 5.2 + feather.z * 4.2;
  float flick = uAmbient * sin(phase * 1.67) * .022 * tip;
  p += normal * (flick - .016 * tip * down);
  p.z += tip * .065 * sin(phase) - .035 * feather.w * feather.w;
  p.y += uAmbient * .011 * span * sin(clock - span * 4.8 + side * .18);
  p.x *= side * mix(1., uReach, smoothstep(.018, .3, p.x));

  #ifdef BEADS
    // Fine trails thrown by the first upstroke, falling back into the lake.
    float release = smoothstep(20., 30., uFrame) * (1. - smoothstep(32., 51., uFrame));
    float age = fract(drop.z + uTime * (1.1 + drop.w * .44) + uFrame * .053);
    p.x += side * age * (.09 + feather.w * .28) * uReach;
    p.y -= age * (.078 + .18 * release + age * (.64 + .43 * drop.w));
    p.z += .16 * age * feather.w;
    vec4 world = modelMatrix * vec4(p, 1.);
    vec4 clip = projectionMatrix * viewMatrix * world;
    float width = max(4.2, (.005 + .018 * pow(drop.w, 4.)) * uSize * uView.y);
    clip.xy += 2. * position.xy * vec2(1., 1. + 1.63 * age) * width * clip.w / uView;
    float opacity = release * sin(3.141593 * age) * smoothstep(.0, .034, world.y);
    vColor = vec4(.78, .941, 1., opacity * (.4 + .58 * drop.w));
    vFocus = drop.w;
    vUv = 2. * position.xy;
    gl_Position = clip;
  #else
    vec4 world = modelMatrix * vec4(p, 1.);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  #endif
}
