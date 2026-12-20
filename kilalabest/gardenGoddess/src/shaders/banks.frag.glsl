uniform sampler2D uArt;
uniform float uTravel;
uniform vec4 uFace;
uniform float uRegion;
uniform vec2 uGates;
varying vec2 vUv;
varying float vDepth;
varying float vLight;

void main() {
  float far = 1. - smoothstep(5., 8., vDepth);
  float near = smoothstep(.57, 1.43, vDepth);
  float closeness = 1. - smoothstep(1.5, 3., vDepth);
  float opacity = near * far;
  #ifdef WISTERIA
    opacity *= smoothstep(.0, .05, vUv.x) * (1. - smoothstep(3.6, 4.82, vDepth));
  #else
    float edges = min(vUv.x, 1. - vUv.x);
    float fringe = sin(vUv.x * 78.) * .026 + cos(vUv.x * 159.) * .017;
    opacity *= smoothstep(.0, .119, edges + fringe * .44);
    opacity *= smoothstep(.01, .31, vUv.y + fringe);
    if (uRegion > .5) {
      float start = uRegion < 1.5 ? uGates.x : uGates.y;
      opacity *= smoothstep(start - 2., start + .8, uTravel);
    }
  #endif
  if (opacity < .013) discard;
  vec4 color = texture2D(uArt, vUv, closeness * 1.86 - .13);
  float alpha = smoothstep(.025, .94, color.a) * opacity;
  if (alpha < .037) discard;
  vec3 lighting = vec3(1., .965, 1.04) * vLight;
  #ifdef WISTERIA
    lighting *= mix(vec3(.74, .72, 1.), vec3(.48, .61, .95), smoothstep(23., 31., uTravel));
  #else
    float night = smoothstep(1., 2., uRegion);
    lighting *= mix(vec3(1.), vec3(.69, .8, 1.15), night);
    lighting *= .58 + .42 * smoothstep(.03, .69, vUv.y);
  #endif
  color.rgb *= lighting * (1. - closeness * .28);
  color.rgb += vec3(.035, .024, .09) * closeness;
  if (uRegion == 0.) {
    float shade = dot(color.rgb, vec3(.27, .63, .1));
    color.rgb = mix(color.rgb, vec3(.93, .86, 1.1) * shade, .37 * uFace.w);
  }
  gl_FragColor = vec4(color.rgb, alpha);
}
