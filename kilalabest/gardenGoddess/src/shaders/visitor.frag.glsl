varying vec2 vUv;
varying float vDrape;
uniform sampler2D uBody;
uniform sampler2D uNoise;
uniform float uTime;
uniform float uKind;
uniform vec4 uPose;
uniform vec4 uEye;
uniform float uLid;
uniform vec2 uPan;

vec3 complexion(vec3 source, vec2 px) {
  vec2 d = (px - uEye.xy) / uEye.zw;
  if (max(abs(d.x), abs(d.y)) > 1.27) return source;
  float curl = d.x * d.x;
  float upper = -.86 + .64 * curl - .18 * d.x;
  float lower = .81 - .83 * curl - .17 * d.x;
  float lash = mix(upper, .48 - .47 * curl - .17 * d.x, uLid);
  float iris = (1. - smoothstep(.37, .78, abs(d.x))) * (1. - smoothstep(.41, .84, abs(d.y)));
  vec2 look = vec2(-uPan.x, uPan.y) * vec2(.00161, .00072) * iris;
  vec3 eye = texture2D(uBody, vUv + look, -.44).rgb;
  vec3 face = mix(source, eye, iris);
  if (uLid > .001) {
    vec3 skin = mix(vec3(1., .84, .773), vec3(1., .88, .82), smoothstep(-1., .7, d.y));
    float edge = (1. - smoothstep(.85, 1.08, abs(d.x))) * smoothstep(-1.25, -.94, d.y);
    float mask = (1. - smoothstep(max(.81, lower), 1.16, d.y)) * edge;
    float cover = max(1. - smoothstep(-.07, .05, d.y - lash), smoothstep(.61, .94, uLid));
    float weight = smoothstep(0., .19, uLid);
    face = mix(face, skin, mask * cover * weight);
    float thickness = (.16 - .05 * uLid) * (1. + .3 * d.x);
    float line = 1. - smoothstep(thickness - .04, thickness + .055, abs(d.y - lash));
    face = mix(face, vec3(.17, .043, .117), edge * weight * line);
  }
  return face;
}

float sparkle(vec2 delta, float k) {
  vec2 d = abs(delta) / k;
  float pin = exp(-length(d) * 2.4);
  return pin + exp(-dot(d, vec2(.49, 6.))) + exp(-dot(d, vec2(6., .49)));
}

void main() {
  vec4 texel = texture2D(uBody, vUv, -.41);
  if (texel.a < .032) discard;
  vec2 px = vec2(vUv.x, 1. - vUv.y) * vec2(1024., 1536.);
  vec3 c = complexion(texel.rgb, px);
  float visibility = uPose.x * (1. - uPose.z);
  vec3 aura = uKind < .5 ? vec3(1., .71, .89) :
    uKind < 1.5 ? vec3(.56, 1., .9) : vec3(.45, .69, 1.);
  float edge = smoothstep(.03, .956, texel.a);
  float gold = smoothstep(.143, .38, c.r - c.b) * smoothstep(.44, .76, c.g);
  gold *= smoothstep(.06, .16, c.g - c.b);
  float sheen = sin(.035 * px.x - .024 * px.y + uTime * 2.4 + uPose.y * 8.);
  float flash = pow(max(0., sheen), 13.);
  c *= 1. + vDrape;
  c += vec3(.25, .22, .17) * gold * flash;
  float rim = 1. - smoothstep(.73, .97, texel.a);
  c += aura * (.26 * rim + .06 * (1. - vUv.x));

  vec2 jewel = uKind < .5 ? vec2(441., 332.) : uKind < 1.5 ? vec2(753., 554.) : vec2(236., 278.);
  vec2 crown = uKind < .5 ? vec2(546., 81.) : uKind < 1.5 ? vec2(654., 134.) : vec2(571., 80.);
  float pulse = .55 + .45 * sin(uTime * 2.83 + 6. * uPose.y);
  float glint = sparkle(px - crown, 9.) * (1. - pulse);
  glint += sparkle(px - jewel, uKind > 1.5 ? 32. : 15.) * pulse * .64;
  c += (aura + .26) * glint;
  if (uKind > .5 && uKind < 1.5) {
    float strings = (1. - smoothstep(44., 55., abs(px.x - 760.))) *
      (1. - smoothstep(78., 95., abs(px.y - 423.)));
    c += strings * vec3(.55, .43, .31) * pow(max(0., sin(px.x * .229 - 7.1 * uTime - uPose.y * 26.)), 8.);
  }

  if (visibility < .999) {
    vec2 fleck = vUv * vec2(1.37, 2.61) + uTime * .017;
    float dust = texture2D(uNoise, fleck).b;
    float dustFine = texture2D(uNoise, fleck * 8.5).r;
    // Form a complete luminous silhouette before resolving the silk and
    // the face. Only the tips of the train lag behind the rest of the pose.
    float veil = .17 * (1. - smoothstep(.04, .56, vUv.y));
    float cut = visibility - .42 - veil + .31 * (dust - .5) + .24 * (dustFine - .5);
    float reveal = smoothstep(-.29, .34, cut);
    float ghost = smoothstep(.06, .48, visibility);
    edge *= mix(ghost * .59, 1., reveal);
    float shimmer = 1. - smoothstep(.007, .078, abs(cut));
    c = mix(.87 * aura + .11 + c * .19, c, smoothstep(-.09, .26, cut));
    c += aura * (.26 * shimmer + .09 * (1. - reveal));
  }
  if (edge < .01) discard;
  gl_FragColor = vec4(c, edge);
}
