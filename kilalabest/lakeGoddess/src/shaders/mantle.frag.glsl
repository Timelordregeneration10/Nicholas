uniform float uVanish;
varying vec2 vUv;
varying vec3 vWorld;
varying float vLight;
uniform sampler2D uMantle;
uniform float uSplash;
void main() {
  if (vWorld.y < 0.) discard;
  vec4 c = texture2D(uMantle, vUv);
  if (c.a < .03) discard;
  float light = exp(-vWorld.y * 14.);
  c.rgb *= vec3(.88, .98, 1.13) * vLight;
  c.rgb += vec3(.023, .053, .094);
  c.rgb = mix(c.rgb, vec3(.65, .87, 1.), light * (.22 + .56 * uSplash));
  gl_FragColor = vec4(c.rgb, smoothstep(.02, .97, c.a));
  // A single world-space front passes through feathers, dress and reflection.
  float crest = vWorld.y + .038 * sin(42. * vWorld.x + 9. * vWorld.y);
  float edge = crest + .23 - 1.94 * uVanish;
  gl_FragColor.rgb += vec3(.36, .81, 1.) * exp(-abs(edge) * 16.) * uVanish;
  gl_FragColor.a *= smoothstep(-.09, .12, edge);
}
