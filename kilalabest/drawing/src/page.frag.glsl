uniform sampler2D recto;
uniform sampler2D verso;
uniform float shade;
uniform float sweep;
uniform float close;
varying vec2 vPaper;
varying float vAngle;

void main() {
  float x = vPaper.x;
  vec2 coord = vec2(gl_FrontFacing ? x : 1. - x, vPaper.y);
  vec3 color = gl_FrontFacing ? texture2D(recto, coord).rgb : texture2D(verso, coord).rgb;
  float fold = .32 * exp(-35. * x) + .072 * exp(-9. * x);
  float edge = smoothstep(.92, 1., x) * .022;
  float curl = sin(vAngle) * (gl_FrontFacing ? .17 : -.06);
  float penumbra = .07 + .19 * x;
  float shadowEdge = sweep + (vPaper.y - .5) * .19;
  float occlusion = shade * (1. - smoothstep(shadowEdge - penumbra, shadowEdge + penumbra, x));
  float grain = fract(52.982 * fract(dot(floor(coord * vec2(1350., 1890.)), vec2(.0671, .00584))));
  color *= 1. - vec3(1., 1.04, 1.09) * (fold + curl + edge + occlusion + close * .18);
  color += .014 * (grain - .5) + .024 * exp(-pow(abs(x - .123) * 19., 2.));
  gl_FragColor = vec4(color, 1.);
}
