uniform float uVanish;
varying vec2 vUv;
varying vec3 vWorld;
uniform sampler2D uBody;
uniform float uBlink;
uniform float uTime;
uniform float uSplash;
uniform float uFrame;
uniform float uAmbient;
uniform float uStride;

vec4 portrait() {
  vec2 px = vec2(vUv.x, 1. - vUv.y) * vec2(1024., 1536.);
  vec4 texel = texture2D(uBody, vUv, -.52);
  const vec2 eyeCenter = vec2(555., 173.);
  vec2 eye = px - eyeCenter;
  if (abs(eye.x) < 24. && abs(eye.y) < 24. && uBlink > .001) {
    // Sweep the inked lash over the iris, keeping its blue highlights
    // stationary. Pick up the lid and cheek colors on either side of the eye.
    float a = eye.x / 21.;
    float open = -12. + 10. * a * a + 1.3 * a;
    float shut = 6. - 8. * a * a + .75 * a;
    float dist = eye.y - mix(open, shut, uBlink);
    float column = (eyeCenter.x + eye.x * .5) / 1024.;
    vec3 upper = textureLod(uBody, vec2(column, 1. - 151. / 1536.), 0.).rgb;
    vec3 lower = textureLod(uBody, vec2(column, 1. - 189. / 1536.), 0.).rgb;
    vec3 skin = mix(upper, lower, smoothstep(-15., 16., eye.y));
    float edge = 1. - smoothstep(.8, 1.05, abs(a));
    float mask = edge * smoothstep(-23., -16., eye.y) * (1. - smoothstep(13., 19., eye.y));
    float cover = max(1. - smoothstep(-1., 1., dist), smoothstep(.69, .96, uBlink));
    float stroke = (2.6 - .89 * uBlink) * (1. + .37 * a);
    float lash = 1. - smoothstep(stroke - .7, stroke + .59, abs(dist));
    float weight = smoothstep(.0, .19, uBlink);
    texel.rgb = mix(texel.rgb, skin, weight * mask * cover);
    texel.rgb = mix(texel.rgb, vec3(.104, .035, .094), weight * edge * lash);
  }
  return texel;
}

void main() {
  if (vWorld.y < 0.) discard;
  vec4 p = portrait();
  if (p.a < .045) discard;
  float warm = smoothstep(.028, .139, p.r - p.b);
  vec3 tint = mix(vec3(.93, .97, 1.04), vec3(.988, .931, .895), warm);
  float glint = sin(vUv.x * 10. + vUv.y * 9. + uTime * .81 + uFrame * .13);
  float silver = smoothstep(.036, .12, p.b - p.r);
  // Keep the painted highlights and white scallops legible as the light moves.
  silver *= 1. - .81 * smoothstep(.81, .86, vUv.y);
  p.rgb = max(vec3(0.), (p.rgb - .48) * 1.047 + .458) * tint;
  if (vUv.y < .51 && vUv.x > .5) {
    float behind = smoothstep(.4, .65, 1. - vUv.y);
    p.rgb *= mix(vec3(1.), vec3(.853, .868, .963), behind * uStride);
  }
  p.rgb += vec3(.155, .2, .25) * silver * pow(max(0., glint), 9.) * uAmbient;
  float rim = exp(-max(vWorld.y, 0.) * 15.);
  p.rgb = mix(p.rgb, vec3(.66, .9, 1.), rim * (.43 + .54 * uSplash));
  p.rgb += vec3(.084, .19, .28) * uSplash * exp(-vWorld.y * 3.5);
  gl_FragColor = vec4(p.rgb, smoothstep(.03, .96, p.a));
  // A single world-space front passes through feathers, dress and reflection.
  float crest = vWorld.y + .038 * sin(42. * vWorld.x + 9. * vWorld.y);
  float edge = crest + .23 - 1.94 * uVanish;
  gl_FragColor.rgb += vec3(.36, .81, 1.) * exp(-abs(edge) * 16.) * uVanish;
  gl_FragColor.a *= smoothstep(-.09, .12, edge);
}
