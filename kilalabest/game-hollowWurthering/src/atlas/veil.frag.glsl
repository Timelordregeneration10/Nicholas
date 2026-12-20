varying vec2 vUv;
uniform float uOpen;
uniform float uAspect;
uniform vec2 uOrigin;
void main() {
  vec2 p = (vUv - .5) * vec2(uAspect, 1.);
  float radius = length(p - uOrigin);
  float veil = smoothstep(.0, .68, uOpen);
  vec3 night = vec3(.008, .019, .047);
  vec3 ink = night + vec3(.035, .082, .14) * exp(-dot(p, p) * 4.);
  float light = exp(-17. * radius) * sin(uOpen * 3.141593);
  float ring = abs(radius - uOpen * .82);
  ink += vec3(.38, .62, .84) * (light + exp(-80. * ring) * sin(uOpen * 3.141593) * .42);
  gl_FragColor = vec4(ink, min(1., veil * (.76 + .18 * smoothstep(.15,.84,radius)) + light));
}
