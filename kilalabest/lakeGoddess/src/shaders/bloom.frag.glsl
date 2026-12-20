varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uView;

vec3 bright(vec2 d) {
  vec3 c = texture2D(uImage, vUv + d / uView).rgb;
  return c * smoothstep(.47, 1., dot(c, vec3(.21, .67, .12)));
}

void main() {
  vec3 glare = bright(vec2(-1., -1.)) + bright(vec2(1., -1.))
             + bright(vec2(-1., 1.)) + bright(vec2(1., 1.));
  gl_FragColor = vec4(glare * .25, 1.);
}
