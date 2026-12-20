varying vec2 screen;
uniform float intensity;
uniform float pull;
uniform vec2 center;
uniform vec2 viewport;
uniform float span;
uniform bool stacked;

void main() {
  vec2 p = (screen - center) * viewport / span;
  // Light falls off into the top rail and behind the three lines of type.
  float top = smoothstep(.70, .985, screen.y);
  float hero = 1. - smoothstep(.12, .48, pull);
  bool rightCopy = viewport.y <= 720. || viewport.x >= 1.9 * viewport.y;
  vec2 cornerPos = stacked ? vec2(.74, .89) : vec2(rightCopy ? .85 : .16, .856);
  vec2 extent = stacked ? vec2(.54, 1.65) : vec2(1.43, .96);
  float corner = 1. - smoothstep(.06, .34, length((screen - cornerPos) * extent));
  float bottom = 1. - smoothstep(.0, stacked ? .39 : .64, screen.y);
  float type = 1. - smoothstep(.14, .38, length((screen - vec2(.57, .34)) * vec2(1., 1.19)));
  float edge = smoothstep(.28, .68, length(p));
  float shade = .49 * top + .32 * corner + .54 * bottom + (stacked ? .0 : .16 * type);
  shade = min(.8, shade * hero + .16 * edge);
  vec3 c = vec3(.079, .049, .153);
  float haze = .18 * (1. - smoothstep(.04, .45, distance(p, vec2(.387, .15))));
  c = mix(c, vec3(1., .58, .38), haze / max(.001, shade + haze));
  shade += haze;
  float flash = .49 * intensity;
  vec3 tint = vec3(.916, .815, 1.);
  float alpha = mix(shade, 1., flash);
  vec3 ink = mix(c, tint, flash / max(.001, alpha));
  gl_FragColor = vec4(ink, alpha);
}
