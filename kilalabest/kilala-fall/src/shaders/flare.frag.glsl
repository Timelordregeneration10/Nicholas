varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uView;

vec4 bright(vec2 d) {
  vec4 c = texture2D(uImage, vUv + d / uView);
  float energy = smoothstep(.47, 1., dot(c.rgb, vec3(.21, .67, .12)));
  return vec4(c.rgb * energy, 1. - c.a);
}

void main() {
  // Downsample the character matte with the highlights. Its soft boundary
  // separates the inked outline from fast moving metal behind it.
  vec4 glare = bright(vec2(-1., -1.)) + bright(vec2(1., -1.))
             + bright(vec2(-1., 1.)) + bright(vec2(1., 1.));
  gl_FragColor = glare * .25;
}
