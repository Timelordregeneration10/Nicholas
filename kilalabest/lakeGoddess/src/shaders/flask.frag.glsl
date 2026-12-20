varying vec2 vUv;
uniform sampler2D uFlask;
uniform float uTime;
uniform float uFrame;

void main() {
  vec4 c = texture2D(uFlask, vUv);
  vec2 p = vUv - vec2(.502, .495);
  float glow = exp(-length(p) * 14.) * (.81 + .29 * sin(uTime * 2.46));
  float shine = sin(vUv.x * 11. + vUv.y * 4.6 - .94 * uTime);
  c.rgb *= vec3(.71, .805, .985);
  c.rgb += vec3(.16, .58, .89) * glow;
  c.rgb += vec3(.156, .27, .31) * pow(max(0., shine), 6.) * max(0., c.b - c.r);
  gl_FragColor = vec4(c.rgb, smoothstep(.042, .84, c.a) * (1. - smoothstep(12., 16., uFrame)));
}
