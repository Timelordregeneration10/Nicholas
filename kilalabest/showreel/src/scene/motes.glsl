uniform float time, travel, pixels, aspect, sink;
uniform vec4 wake;
uniform vec2 pointer;
varying vec4 pearl;

void main() {
  float z = position.z;
  float r = fract(position.y * 45.793);
  float seed = r * 115.12;
  vec2 p = position.xy;
  p.y += (time * .005 + travel * .14 + sink * .23) * (.25 + z);
  p += vec2(.041 * cos(time * .25 + seed), .02 * sin(time * .52 + seed));
  p -= pointer * vec2(.028 / aspect, .028) * z;
  p = (fract(p) - .5) * 2.1;
  vec2 delta = (p - wake.xy) * vec2(aspect, 1.);
  float nearTip = (1. - smoothstep(.015, .35, length(delta))) * wake.z;
  p += (delta + vec2(delta.y, -delta.x) * wake.w) * nearTip * .74 / vec2(aspect, 1.);
  float twinkle = .54 + .46 * sin(time * (1.17 + r) + seed);
  float size = 1.12 + 2.6 * z * z * r + 13. * pow(r, 17.) * z;
  vec3 tint = mix(vec3(.24, .75, 1.), vec3(.9, .71, 1.), r * r);
  pearl = vec4(tint, (.1 + .5 * twinkle * twinkle + .45 * nearTip) * (1. - .86 * smoothstep(4., 9., size)));
  pearl.a *= 1. - smoothstep(.34, 1., sink);
  gl_Position = vec4(p, 0., 1.);
  gl_PointSize = max(1., size * pixels * (1. + nearTip));
}
