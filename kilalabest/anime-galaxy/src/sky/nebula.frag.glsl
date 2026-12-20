uniform sampler2D image;
uniform float density;
uniform float zoom;
uniform float inclination;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.8;
  float r = length(p);
  vec3 dust = texture2D(image, vUv).rgb;
  vec3 glow = texture2D(image, vUv, 4.3).rgb;
  vec3 diffuse = dust * vec3(0.93, 1.09, 1.16) + glow * vec3(0.27, 0.39, 0.46);
  diffuse += vec3(0.045, 0.060, 0.135) * exp(-r * r * 2.1);
  float cool = smoothstep(0.075, 0.38, r);
  float angle = atan(p.y, p.x);
  float blue = 0.5 + 0.5 * cos(angle * 2.0 - 0.74 + 3.8 * r);
  diffuse *= mix(vec3(1.2, 0.89, 1.08), vec3(0.61, 1.29, 1.08), blue * cool);
  diffuse += vec3(0.086, 0.014, 0.025) * pow(smoothstep(0.05, 0.34, dust.r), 2.0) * cool;
  diffuse *= mix(vec3(0.48, 0.40, 0.28), vec3(1.0), cool);
  vec3 core = vec3(1.0, 0.77, 0.42) * (0.37 * exp(-r * 7.8) + 0.59 * exp(-r * 39.0));
  float falloff = 1.0 - smoothstep(1.06, 1.394, r);
  float facing = smoothstep(0.09, 0.46, inclination);
  vec3 rgb = (diffuse + core) * density * falloff * (0.56 + 0.44 * facing);
  // Subtle concentric guides are etched into the same rotating disc.
  float dr = max(0.0001, fwidth(r));
  float rings = min(min(abs(r - 0.405), abs(r - 0.694)), min(abs(r - 0.944), abs(r - 1.162)));
  float curve = 1.0 - smoothstep(0.0, 0.84 * dr, rings);
  float ripple = 0.5 + 0.5 * sin(4.0 * angle + r * 13.3);
  rgb += vec3(0.10, 0.12, 0.175) * facing * curve * (0.38 + 0.62 * ripple) / sqrt(max(1.0, zoom));
  gl_FragColor = vec4(rgb, 1.0);
}
