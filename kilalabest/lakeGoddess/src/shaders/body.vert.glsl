varying vec2 vUv;
varying vec3 vWorld;
uniform float uTime;
uniform float uFrame;
uniform float uStride;
uniform float uAmbient;
uniform float uOpen;
uniform float uTrain;

mat2 turn(float angle) {
  float s = sin(angle), c = cos(angle);
  return mat2(c, s, -s, c);
}

void main() {
  vUv = uv;
  // Joint coordinates are in the 1024 x 1536 rig sheet, with positive y up.
  vec2 pixel = vec2(uv.x, 1. - uv.y) * vec2(1024., 1536.);
  float side = pixel.x >= 512. ? 1. : -1.;
  float x = abs(pixel.x - 512.);
  float y = pixel.y;
  vec3 p = vec3(x, 1520. - y, 0.);
  float breath = uAmbient * sin(uTime * 1.84 + uFrame * .046);
  float sway = uAmbient * sin(uTime * 1.41);
  float step = smoothstep(37., 55., uFrame);
  float extend = smoothstep(54., 71., uFrame);
  float reach = smoothstep(29., 48., uFrame);
  float lean = sin(step * 3.14);

  // Shoulders and elbows. The arms are free of the torso below the
  // armpits and have a graded attachment over the deltoid.
  float seam = 92. + .616 * max(0., y - 385.);
  seam += 54. * smoothstep(458., 615., y);
  float arm = smoothstep(289., 386., y) * (1. - smoothstep(713., 725., y));
  arm *= smoothstep(seam - 19. + 16. * smoothstep(335., 385., y), seam + 5., x);
  if (arm > 0.) {
    vec2 shoulder = vec2(84., 1185.);
    vec2 elbow = vec2(210., 1036.);
    float angle = -.369 + .04 * reach + .079 * extend + .022 * breath;
    float curl = -.093 + .041 * uOpen + .119 * reach + .032 * extend;
    if (side > 0.) {
      curl += .378 * extend + .017 * sway;
      angle += .048 * extend;
    }
    vec2 limb = p.xy;
    float lower = smoothstep(115., 245., length(p.xy - shoulder));
    limb = elbow + turn(curl * lower) * (limb - elbow);
    vec2 wrist = vec2(366., 912.);
    wrist = elbow + turn(curl) * (wrist - elbow);
    float hand = smoothstep(540., 619., y);
    float relax = .12 - .19 * extend + .045 * sway;
    limb = wrist + turn(relax * hand) * (limb - wrist);
    limb = shoulder + turn(angle) * (limb - shoulder);
    p.xy = mix(p.xy, limb, arm);
    p.z += arm * (lower * (24. + 42. * (1. - extend)) + hand * 15.);
  }

  float leg = smoothstep(735., 773., y) * (1. - smoothstep(133., 151., x));
  if (leg > 0.) {
    vec3 limb = p;
    float knee = 548.;
    float ankle = 216.;
    // Sagittal rotations preserve the length of each bone. The rear
    // calf swings away from the viewer as the knee travels forward.
    float raise = side > 0. ? uStride : .12 * lean;
    float femur = -.68 * raise;
    float shin = 1.02 * raise;
    float foot = .46 * raise;
    float hinge = smoothstep(933., 1010., y);
    float toe = smoothstep(1261., 1348., y);
    vec2 legPosition = limb.yz;
    legPosition = vec2(ankle, 0.) + turn((foot - shin) * toe) * (legPosition - vec2(ankle, 0.));
    legPosition = vec2(knee, 0.) + turn((shin - femur) * hinge) * (legPosition - vec2(knee, 0.));
    limb.yz = vec2(861., 0.) + turn(femur) * (legPosition - vec2(861., 0.));
    float inside = smoothstep(736., 1030., y);
    limb.x -= inside * (15. + (side > 0. ? 19. : 9.) * uStride);
    limb.x -= smoothstep(987., 1306., y) * (27. + (side < 0. ? 4. : -6.) * uStride);
    limb.z += side < 0. ? 9. * step : 0.;
    p = mix(p, limb, leg);
  }

  float skirt = (1. - arm) * (1. - leg) * smoothstep(521., 688., y);
  float hem = smoothstep(66., 251., x);
  p.x += skirt * hem * (uTrain * 19. + breath * 3.);
  p.y += skirt * hem * (uTrain * 42. + sin(uTime * 2. + x * .036) * uAmbient * 6.);
  p.z += skirt * (1. - hem) * 24.;
  p.x *= side;
  float upper = 1. - smoothstep(495., 824., y);
  p.y += upper * (4.1 * breath + 4. * uOpen - 6. * lean);
  p.x += upper * (-8. * lean + 3. * sway);
  float head = 1. - smoothstep(223., 279., y);
  vec2 pivot = vec2(0., 1253.);
  float tilt = .036 * breath + .036 * lean + .077 * uTrain;
  p.xy = pivot + turn(tilt * head) * (p.xy - pivot);
  float bow = -.26 * (1. - uOpen) - .1 * lean;
  p.yz = vec2(1253., 0.) + turn(-bow * head) * (p.yz - vec2(1253., 0.));
  p.z += head * (21. - x * .116);
  p.x += head * smoothstep(85., 140., x) * smoothstep(117., 218., y) * sway * 7.;
  // Let the two cord ends trail the bob while the knot stays pinned.
  float ribbon = smoothstep(615., 630., pixel.x) * smoothstep(143., 245., y) * head;
  p.x += ribbon * uAmbient * sin(uTime * 2.68 + uFrame * .071 - y * .027) * 9.;
  vec4 world = modelMatrix * vec4(p / 1506., 1.);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
