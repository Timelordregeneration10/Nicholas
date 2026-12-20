uniform float uTime;
uniform float uTravel;
uniform vec2 uGates;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMark;
varying vec2 vUv;
const vec3 ivory = vec3(1., .961, .81);
const vec3 gold = vec3(1., .693, .269);
const vec3 blue = vec3(.253, .496, .998);
const float tau = 6.2831853;

float tooth(float angle, float count) {
  return abs(fract(angle * count / tau + .5) - .5);
}

void main() {
  float depth = uGates.y - uTravel;
  float appear = (1. - smoothstep(8.6, 11.4, depth)) * smoothstep(-1.9, -.5, depth);
  appear *= smoothstep(.025, .31, vWorld.y);
  if (appear < .01) discard;
  vec3 n = normalize(vN);
  vec3 eye = normalize(cameraPosition - vWorld);
  vec3 reflection = reflect(-eye, n);
  vec3 light = normalize(vec3(.61, .77, .64));
  float fresnel = pow(1. - max(0., dot(n, eye)), 2.);
  float noon = clamp(.51 + .5 * dot(n, light), .0, 1.);
  float lamp = pow(max(0., dot(light, reflection)), 22.);
  float band = exp(-abs(reflection.y - .23) * 9.);
  float sheen = .34 + .66 * sin(9. * reflection.y + reflection.z * 3.);
  float scan = sin(vMark.x * 5. - uTime);
  vec3 metal = mix(vec3(.18, .078, .15), gold, noon);
  metal += ivory * (.79 * lamp + .36 * band + .24 * sheen + .22 * fresnel);
  metal += vec3(.23, .24, .497) * max(0., -n.y);
  float kind = vMark.y;
  vec3 color = metal;
  #ifdef PLANET
    vec3 jewel = kind < 2.5 ? blue : kind < 3.5 ? vec3(.4, .95, 1.) :
      kind < 4.5 ? vec3(.99, .45, .31) : vec3(.71, .62, 1.);
    float w = sin(vUv.x * tau * 4. + uTime * .36);
    float gas = .53 + .21 * w + .17 * sin(vUv.y * 63. + w * 1.37);
    color = mix(jewel * .17, jewel, noon * .845) + fresnel * ivory * .48 + lamp * 1.15;
    color += jewel * gas * .38;
    float trim = abs(vUv.y - .5 + .06 * w);
    color = mix(color, metal, 1. - smoothstep(.014, .038, trim));
    color += vec3(.14, .21, .38) * pow(max(0., scan), 8.) * (.32 + fresnel);
  #else
    if (kind > .5) {
      // A chased gold edge, minute ticks and twelve pointed bezels.
      float y = abs(cos(vUv.y * tau));
      float mark = tooth(vMark.x, 120.);
      float tick = 1. - smoothstep(.05, .126, mark);
      float diamond = tooth(vMark.x, 12.) * 8. + y;
      float inlay = 1. - smoothstep(.61, .688, y);
      inlay *= smoothstep(.86, .95, diamond);
      inlay *= 1. - tick * smoothstep(.11, .43, y);
      vec3 sapphire = mix(vec3(.031, .056, .194), blue, .19 + .28 * noon + .17 * band);
      color = mix(metal, sapphire + .22 * lamp, inlay);
      color += ivory * exp(-abs(y - .67) * 21.) * .72;
      color += ivory * exp(-abs(y - .092) * 28.) * .59;
    } else {
      color += ivory * (.107 + .23 * scan);
    }
  #endif
  float flash = (kind > 1.5 ? .094 : .31) * pow(max(0., scan), 16.);
  color += gold * (flash + .52 * (1. - appear));
  gl_FragColor = vec4(color, appear);
}
