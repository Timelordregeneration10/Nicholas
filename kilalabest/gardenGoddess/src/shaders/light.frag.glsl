varying vec2 vUv;
varying vec4 vColor;
varying float vPoint;

void main() {
  float r = length(vUv);
  float blur = .22 * (1. - smoothstep(.18, .91, r));
  float glow = exp(-r * 4.7) + .69 * exp(-r * 1.89) * (1. - smoothstep(.4, 1., r));
  vec2 d = abs(vUv);
  float flare = exp(-34. * d.x - 3.7 * d.y) + exp(-4.1 * d.x - 34. * d.y);
  float pin = exp(-r * 19.) * 2.;
  float intensity = mix(blur, pin + .69 * flare + .473 * glow, vPoint);
  vec3 color = vColor.rgb + vec3(.31) * pin;
  gl_FragColor = vec4(color, intensity * vColor.a);
}
