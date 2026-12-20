varying vec2 vUv;
varying float vDepth;
uniform sampler2D uArt;
uniform float uOpacity;
uniform float uTime;

float thread(float dist, float width) {
  float aa = max(.00045, fwidth(dist));
  return 1. - smoothstep(width - .41 * aa, width + .92 * aa, abs(dist));
}

// The arch painting ends at the foot of each column. Below those feet
// a pair of curved gold rails carries the motion of the orrery onwards.
vec4 plinth(vec2 uv) {
  float x = abs(uv.x - .5) * .951;
  float y = uv.y - .01;
  float base = y + .047 - .446 * x * x;
  float outer = y + .073 - .69 * x * x;
  float reach = 1. - smoothstep(.344, .41, x);
  float trim = thread(base, .0033) + .67 * thread(outer, .0012);
  float glint = .75 + .25 * cos(x * 29. + uTime * 2.19);
  float light = exp(-45. * abs(base)) + .5 * exp(-60. * abs(outer));
  float inset = smoothstep(-.01, .019, outer) * (1. - smoothstep(-.01, .006, base));
  float tinsel = pow(max(0., cos(x * 70.)), 12.) * thread(mix(base, outer, .5), .0039);

  vec2 p = vec2(x - .302, y);
  float anchor = length(p * vec2(.65, 3.));
  float support = step(0., y) * (1. - smoothstep(.007, .064, anchor));
  float chain = thread(p.x, .0012) * smoothstep(-.124, -.09, y) * (1. - smoothstep(.0, .018, y));
  float cable = abs(p.x) + .49 * abs(y + .103);
  float ruby = 1. - smoothstep(.011, .014, cable);
  float prism = thread(cable - .022, .0011);
  float glow = exp(-anchor * 16.) + .66 * exp(-48. * cable);

  vec3 tint = mix(vec3(.54, .49, 1.), vec3(1., .64, .3), clamp(trim + glint * light, 0., 1.));
  float alpha = (trim + light * .52 + inset * .79 + tinsel + support) * reach;
  alpha += ruby + prism + glow + chain;
  tint += vec3(.54, .414, .32) * ((light + trim + tinsel) * glint + glow + prism + chain);
  tint += vec3(.1, .47, .56) * ruby;
  return vec4(tint, clamp(alpha, 0., 1.));
}

void main() {
  vec4 c = texture2D(uArt, vUv);
  float light = smoothstep(.08, .27, c.r - c.b);
  float band = .5 + .5 * sin(vUv.y * 21. - uTime * 3.);
  c.rgb *= vec3(.713, .695, .994);
  c.rgb += vec3(.6, .38, .16) * light * (.52 + .48 * band);
  c.rgb += vec3(.29, .38, .6) * smoothstep(7., 24., vDepth);
  if (vUv.y < .126) {
    vec4 base = plinth(vUv);
    c.a *= smoothstep(.001, .016, vUv.y);
    c.rgb = mix(base.rgb, c.rgb, c.a);
    c.a = c.a + (1. - c.a) * base.a;
  }
  gl_FragColor = vec4(c.rgb, c.a * uOpacity);
}
