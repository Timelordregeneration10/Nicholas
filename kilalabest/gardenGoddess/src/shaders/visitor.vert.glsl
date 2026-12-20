uniform float uTime;
uniform float uKind;
uniform vec4 uPose;
uniform vec4 uWeather;
uniform vec2 uPan;
varying vec2 vUv;
varying float vDrape;

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}
float band(float x, float a, float b, float c, float d) {
  return smoothstep(a, b, x) * (1. - smoothstep(c, d, x));
}

void main() {
  vUv = uv;
  vec2 px = vec2(uv.x, 1. - uv.y) * vec2(1024., 1536.);
  float x = px.x, y = px.y;
  // Work in local pixel coordinates during skinning. Positive z points
  // toward the camera. The centres are measured on the individual poses.
  vec3 p = vec3(px, 0.);
  float time = uTime * uWeather.w;
  float appear = uPose.x, greet = uPose.y, leave = uPose.z, give = uPose.w;
  float breath = sin(1.76 * time + uKind) * uWeather.w;
  float sway = sin(1.14 * time + uKind + .34) * uWeather.w;
  float upper = 1. - smoothstep(428., 726., y);
  float wind = 1. + .58 * leave + .54 * (1. - appear);
  float salut = sin(greet * 3.14159);
  vec2 collar = vec2(462., 269.);
  float hem = smoothstep(557., 1105., y);
  float freeCloth = 0.;
  float cradle = 0.;

  if (uKind < .5) {
    // Palm, elbow, and shoulder are separate pivots. Lift the offering
    // in an arc, opening the wrist while the forearm reaches forwards.
    float arm = smoothstep(516., 571., x) * band(y, 265., 313., 492., 591.);
    vec2 hand = vec2(686., 378.);
    vec2 elbow = vec2(581., 495.);
    vec2 shoulder = vec2(548., 357.);
    float bend = smoothstep(555., 619., x) * arm;
    float wrist = smoothstep(663., 706., x) * arm;
    float throwAngle = .26 * give - .135 * greet - .054 * salut;
    p.xy = hand + turn(wrist * (-.085 * breath + .17 * greet - .23 * give)) * (p.xy - hand);
    p.xy = elbow + turn(bend * (throwAngle + .049 * sway)) * (p.xy - elbow);
    p.yz = vec2(elbow.y, 0.) + turn(-.39 * bend * greet) * vec2(p.y - elbow.y, p.z);
    p.xy = shoulder + turn(arm * (.025 * breath - .085 * salut)) * (p.xy - shoulder);
    p.z += arm * 18.;
    float train = smoothstep(574., 722., x) * band(y, 418., 506., 845., 1088.);
    freeCloth = train * smoothstep(551., 944., x);
    float lift = (1. - smoothstep(121., 371., x)) * smoothstep(493., 624., y);
    p.y -= lift * (17. * salut + 11. * breath);
  } else if (uKind < 1.5) {
    collar = vec2(541., 321.);
    // The index and middle fingers brush the strings at different phases.
    float reach = sin(greet * 13. + time * 2.3) * uWeather.w;
    float hand = band(x, 592., 665., 752., 786.) * band(y, 337., 374., 450., 482.);
    vec2 wrist = vec2(639., 483.);
    p.xy = wrist + turn(.062 * reach * hand) * (p.xy - wrist);
    p.z += hand * (14. + 7. * reach);
    p.x += hand * sin(time * 5. + y * .15 + 24. * greet) * 3.;
    float strum = band(x, 686., 715., 748., 791.) * band(y, 290., 332., 478., 498.);
    p.x += strum * sin(28. * time + x * .71) * .97;
    float knee = smoothstep(755., 926., y) * smoothstep(494., 657., x);
    float ankle = smoothstep(1093., 1294., y);
    p.yz = vec2(807., 0.) + turn(knee * (.24 * sway - .19 * salut)) * vec2(p.y - 807., p.z);
    p.xy = vec2(745., 857.) + turn(knee * (.042 * breath - .058 * salut)) * (p.xy - vec2(745., 857.));
    p.x += ankle * knee * sway * 9.;
    freeCloth = (1. - smoothstep(25., 401., x)) * smoothstep(257., 444., y);
    hem *= 1. - knee;
  } else {
    collar = vec2(503., 270.);
    // The gap between the swept fringe and the brass rim is diagonal.
    // Confine the orrery's lift to its side even on the coarse mobile mesh.
    float gap = clamp(322. + 1.06 * (y - 200.), 292., 392.);
    float blend = 12. + 28. * smoothstep(276., 416., y);
    cradle = (1. - smoothstep(gap - blend, gap + blend, x)) * band(y, 54., 121., 431., 619.);
    float ease = .8 * give + .2 * greet;
    vec2 orb = vec2(236., 278.);
    p.xy = orb + turn(cradle * (.024 * sway - .059 * ease)) * (p.xy - orb);
    p.xy += vec2(16. * ease, -22. * ease + 6. * breath) * cradle;
    p.z += cradle * (18. + 18. * ease);
    float veil = smoothstep(621., 941., x) * smoothstep(137., 419., y);
    freeCloth = veil;
  }

  // A shallow curved facial surface supports a nod and a tiny gaze turn.
  vec2 d = p.xy - collar;
  float head = 1. - smoothstep(-47., 19., d.y);
  float temple = uKind > 1.5 ? 195. : 133.;
  head *= (1. - cradle) * (1. - smoothstep(temple, temple + 83., abs(d.x)));
  float dome = max(0., 1. - dot((d + vec2(0., 116.)) / 148., (d + vec2(0., 116.)) / 148.));
  p.z += head * 31. * dome;
  p.xz = vec2(collar.x, 0.) + turn(head * (.08 * uPan.x - .18 * salut)) * vec2(d.x, p.z);
  p.yz = vec2(collar.y, 0.) + turn(head * (-.18 * (1. - appear) + .107 * salut)) * vec2(d.y, p.z);
  float tilt = .028 * breath + (uKind == 1. ? -.086 : .067) * salut - .022 * uPan.x;
  p.xy = collar + turn(tilt * head) * (p.xy - collar);
  float fringe = head * smoothstep(67., 129., abs(d.x)) * smoothstep(-181., -54., d.y);
  float breeze = uKind > 1.5 ? .65 * (1. - .35 * leave) : wind;
  p.x += fringe * (5. * sway + 5. * sin(time * 2.29 + y * .028)) * breeze;
  p.x += upper * (4.8 * sway + 6. * salut);
  p.y -= upper * (3.7 * breath + 4. * greet);
  p.z += upper * 12. * salut;

  // A pinned waist and free edge, with phase lag along the bias of the
  // fabric. Small folds run along the larger, slower wind wave.
  float fall = max(freeCloth, hem);
  float phase = .013 * y + .008 * x - 1.98 * time - 3.7 * greet;
  float pleat = sin(.042 * x + .006 * y - 1.23 * time);
  float billow = sin(phase) * wind;
  p.x += fall * (11. * billow + 6. * sway + 14. * leave);
  p.y += fall * (11. * cos(phase) + 6. * pleat + freeCloth * 19. * billow);
  p.z += fall * (21. * billow + 7. * pleat - 48. * freeCloth);
  vDrape = fall * (.057 * billow + .028 * pleat);
  vec3 local = vec3(p.x - 512., 768. - p.y, p.z) / 1536.;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(local, 1.);
}
