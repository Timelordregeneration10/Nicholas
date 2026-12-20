uniform sampler2D uImage;
uniform float uAspect;
uniform float uTravel;
uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 uv = vUv - .5;
  vec2 crop = min(vec2(1.), vec2(uAspect * .5625, 1.778 / uAspect));
  vec2 point = uv * crop * (.78 + uTravel * .21) + vec2(.51, .492);
  vec3 cave = texture2D(uImage, point).rgb;
  float r = length(uv * vec2(1.02, .84) - vec2(-.012, -.12));
  float vignette = 1. - smoothstep(.12, .84, r);
  float beam = uv.x - uv.y * .63 + .025 * sin(uTime * .13);
  float rays = exp(-3. * abs(beam)) * (.45 + .15 * cos(39. * beam) + .055 * cos(101. * beam));
  vec3 color = cave * vec3(.69, .64, .72) * (.27 + vignette * .6);
  color += vec3(.14, .22, .27) * rays * vignette;
  color += vec3(.08, .137, .134) * exp(-20. * r * r) + vec3(.01, .013, .058);
  gl_FragColor = vec4(color, 1.);
}
