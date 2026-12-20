uniform sampler2D uAction;
uniform float uBlur;
uniform float uWhite;
uniform float uQuiet;

void main() {
  vec2 p = (vUv - .5) * uView - uOrigin;
  float r = length(p);
  vec2 direction = p / uView;
  vec3 color = texture2D(uAction, vUv).rgb;
  if (uBlur > .01) {
    vec2 stepUv = direction * uBlur * (1. - .62 * uQuiet) * .11;
    vec3 trail = color;
    for (int i = 1; i < 10; i++) {
      trail += texture2D(uAction, vUv - stepUv * float(i)).rgb;
    }
    color = mix(color, trail * .1, smoothstep(13., 178., r) * .88);
  }
  float vignette = dot(vUv - .5, vUv - .5);
  color *= 1. - .19 * vignette;
  if (uFrame < 31.) {
    // Shoulder in the bright clouds, cool bounce in the shadows. The final
    // negative is left ungraded, preserving the stark edge of the last cut.
    float luma = dot(color, vec3(.26,.62,.12));
    float sky = gate(4., 6., 10., 13.);
    float pressure = gate(10., 14., 25., 29.);
    float balance = .42 + .54 * pressure + .42 * sky;
    vec3 film = mix(color, vec3(luma), .08 * balance);
    film += vec3(.022,.021,.015) * pressure * (1. - luma);
    film += (.021 * pressure + .038 * sky) * vec3(.42,.48,.22);
    film *= 1. - smoothstep(.68, 1., luma) * (.077 + .01 * sky);
    film += vec3(.016,.033,.052) * gate(19., 20., 20., 21.);
    film += vec3(.031, .008, .0) * gate(25., 27., 30., 31.);
    film *= 1. - gate(28., 30., 30., 31.) * .15 * (1. - luma);
    color = mix(color, film, (1. - uPrelude) * (1. - firstImpact()));
  }
  color = impacts(color, p, uQuiet);
  color += (noiseAt(vUv * uView / 128.) - .5) * .011 * (1. - ramp(30., 31.));
  gl_FragColor = vec4(mix(color, vec3(1.), uWhite), 1.);
}
