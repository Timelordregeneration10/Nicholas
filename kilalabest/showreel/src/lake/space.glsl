varying vec2 ground;
uniform vec2 viewport;
uniform sampler2D galaxy;
uniform float aspect, time, flight, washEnd;
uniform vec2 pointer;

void main() {
  vec2 uv0 = gl_FragCoord.xy / viewport;
  vec2 p = (uv0 - .5) * vec2(aspect, 1.);
  float depth = smoothstep(.24, 1., flight);
  vec2 uv = .5 + (uv0 - .5) * mix(.76, 1., depth);
  vec3 sky = texture2D(galaxy, uv).rgb;
  float flicker = .36 + .76 * noise(ground * 12. + time * .16);
  vec3 light = vec3(1., .66, .25) * flicker * (.98 + .46 * smoothstep(.01, .23, flight));
  float release = smoothstep(washEnd, .395 + .29 * length(p), flight);
  gl_FragColor = vec4(mix(light, sky, release), 1.);
}
