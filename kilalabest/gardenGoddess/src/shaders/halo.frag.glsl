varying vec2 vUv;
uniform float uTime;
uniform float uKind;
uniform vec4 uPose;

float line(float d, float w) {
  float aa = max(.001, fwidth(d) * .65);
  return 1. - smoothstep(w - aa, w + aa, abs(d));
}
float ray(float a, float count) {
  return abs(fract(a * count / 6.2831853 + .5) - .5) * 6.2831853 / count;
}

void main() {
  vec2 p = (vUv * 2. - 1.) * 1.28;
  float r = length(p);
  float angle = atan(p.y, p.x);
  float time = uTime * .062 + uPose.y * .24;
  float a = angle + time;
  if (r > 1.25) discard;
  float show = smoothstep(.038, .61, uPose.x) * (1. - smoothstep(.0, .81, uPose.z));
  vec3 nectar = vec3(1., .694, .234);
  vec3 spirit = uKind < 1.5 ? vec3(.29, 1., .83) : vec3(.27, .4, 1.);
  float pulse = .83 + .17 * cos(uTime * 2. - angle * 3.);
  float rim = line(r - .755, .0045) + .73 * line(r - .8, .0028);
  float corona = exp(-abs(r - .77) * 13.);
  float radial = abs(cos(angle * 13. + time)) * abs(sin(angle * 17. - time));
  float beams = pow(radial, 2.) * (1. - smoothstep(.53, 1.23, r));
  float gold = rim + .39 * corona + .58 * beams;
  float gems = 0.;

  if (uKind < .5) {
    // Eight intersecting petals run from the centre of the disc to the
    // flowers on its rim. Each mirrored pair shares a single pair of arcs.
    vec2 q = mat2(cos(time), sin(time), -sin(time), cos(time)) * p;
    mat2 stepAngle = mat2(.707107, .707107, -.707107, .707107);
    float petals = 0.;
    for (int i = 0; i < 4; i++) {
      float arch = length(abs(q) - vec2(.404, -.18)) - .442;
      petals += line(arch, .0036);
      q = stepAngle * q;
    }
    float gap = ray(a, 8.);
    vec2 bud = vec2(gap * r, r - .807);
    float petal = .058 + .018 * cos(5. * atan(bud.x, bud.y));
    float outline = length(bud) - petal;
    float silk = line(outline, .0045) + .29 * (1. - smoothstep(-.02, .01, outline));
    float vine = r - .816 - .081 * cos(8. * a);
    nectar = vec3(1., .791, .69);
    spirit = vec3(.516, .306, .899);
    gold += .91 * petals + .7 * line(r - .59, .0032);
    gold += silk + .73 * line(vine, .0035) * smoothstep(.051, .115, gap);
    gems = exp(-length(bud) * 61.) + exp(-gap * 57. - abs(r - .81) * 18.);
  } else if (uKind < 1.5) {
    // Swept harp strings and a feathered edge.
    float sweep = a - .74 * r;
    gold += line(ray(sweep, 32.) + abs(.75 - r) * .29 - .064, .0034);
    gems = exp(-ray(a, 8.) * 66. - abs(.78 - r) * 12.);
    gold += line(r - .912, .003) * smoothstep(.15, .45, sin(a * 8.));
  } else {
    // An astrolabe with a moving inner ecliptic and a minute scale.
    gold += line(r - .94, .0035);
    gold += line(r - .62, .003);
    float tick = ray(a, 72.);
    gold += line(tick * r, .003) * (1. - smoothstep(.019, .028, abs(r - .88)));
    float arc = length(vec2(p.x * cos(a - angle) - p.y * sin(a - angle),
      (p.y * cos(a - angle) + p.x * sin(a - angle)) * 1.9));
    gold += line(arc - .99, .005);
    gems = exp(-ray(a, 8.) * 37. - abs(r - .94) * 35.);
  }
  vec2 d = vec2(ray(angle - time * .76, 8.) * .79, abs(r - .8));
  float glint = exp(-d.x * 142. - d.y * 14.) + exp(-d.y * 196. - d.x * 19.);
  gold += glint * 1.9 + gems;
  vec3 tint = nectar * gold * pulse + (.16 * corona + .44 * exp(-r * r * 2.)) * spirit;
  gl_FragColor = vec4(tint, show * (1. - smoothstep(1., 1.25, r)));
}
