uniform float time, flight, powered, diameter;
uniform sampler2D grain, rock, relic;
uniform vec2 pointer;
varying vec4 block;
varying vec3 localPoint, axis, viewNormal, eye;
varying float lift;

void main() {
  vec2 plane = block.xy;
  vec2 uv = .5 + plane / diameter;
  float radius = length(uv - .5);
  float front = smoothstep(.64, .99, axis.z);
  float carved = (1. - smoothstep(.477, .509, radius)) * front;
  float age = block.z;
  vec3 source = vec3(plane, localPoint.z) * 1.86 + vec3(age, .3 - age, age * .82) * .47;
  vec3 axes = pow(abs(axis), vec3(5.));
  axes /= max(.001, axes.x + axes.y + axes.z);
  vec3 tuff = texture2D(rock, source.xy).rgb * axes.z
    + texture2D(rock, source.yz).rgb * axes.x
    + texture2D(rock, source.xz).rgb * axes.y;
  vec3 pattern = texture2D(relic, uv).rgb;
  vec3 chips = texture2D(grain, source.xy * .9).rgb * axes.z
    + texture2D(grain, source.yz).rgb * axes.x
    + texture2D(grain, source.xz).rgb * axes.y - .5;
  vec3 stone = mix(tuff, pattern, carved);
  float value = dot(stone, vec3(.31, .61, .08));
  float damp = smoothstep(.27, .83, noise(plane * 6. + age));
  float wear = smoothstep(.23, .7, tuff.g + .13 * chips.x);
  float stepUp = smoothstep(.015, .33, lift);
  float slope = texture2D(relic, uv + vec2(.001, -.001)).g - pattern.g;
  vec3 eyeDir = normalize(eye);
  vec3 N = normalize(normalize(viewNormal) + vec3(chips.xy * .44 + slope * carved * vec2(.49, -.72), 0.));
  vec3 sun = normalize(vec3(-.47, .65, .62));
  float incidence = max(0., dot(N, sun));
  float grazing = 1. - abs(dot(N, eyeDir));
  float lamp = exp(-10. * dot(plane - pointer, plane - pointer));
  float direct = max(0., dot(N, normalize(vec3(pointer - plane, .53))));
  float caustics = caustic(plane * 2.9 + chips.xy * .034, time * .19);
  float glint = pow(max(0., dot(N, normalize(eyeDir + sun))), 24.) * value;
  float sunken = smoothstep(.001, .017, block.w);
  float bright = (.31 + .41 * incidence + .23 * lamp * direct + .081 * age + .24 * caustics);
  bright *= (.76 + .24 * wear) * (.62 + .38 * sunken) * (.68 + .32 * front);
  bright *= .72 + .28 * (1. - smoothstep(.41, .87, radius));
  vec3 surface = mix(stone, vec3(value), .28) * vec3(.81, .9, 1.04);
  surface *= mix(vec3(1.), vec3(.72, .84, .66), damp * (1. - wear));
  surface *= bright;
  surface += vec3(.066, .11, .13) * (glint + .17 * grazing + .09);
  surface += vec3(.22, .16, .08) * carved * slope;
  surface *= 1. - .27 * (1. - smoothstep(.02, .18, value));

  // Golden light wells up out of the cavities. Recessed walls catch more
  // of it than the water-worn upper faces. Mineral buildup occludes it.
  float depth = smoothstep(.006, .057, -localPoint.z);
  float pulse = .73 + .17 * sin(time * 1.26 + 7. * plane.y) + .11 * sin(18. * plane.x - time * .43);
  float crevice = noise(plane * 11.3 + .076 * time) * .76 + .24 * noise(plane * 53.);
  float amber = smoothstep(.12, .77, crevice) * pulse * (.7 + .46 * wear);
  // The central stone receives the gem first. Conduct its light along the
  // carving, across the actual concentric courses and into their seams.
  vec2 slot = abs(uv - .5) / vec2(.028, .046);
  float cut = slot.x + slot.y * .69 + .32 * slot.y * slot.y;
  float bevel = exp(-17. * abs(cut - 1.13));
  surface *= 1. - .76 * (1. - smoothstep(.91, 1.1, cut));
  surface += vec3(.33, .79, .96) * bevel * (.72 + .19 * sin(time * 2.8));
  float radiusOfLight = .012 + powered * .56;
  float wavefront = exp(-abs(radius - radiusOfLight) * 48.) * smoothstep(0., .06, powered);
  float charged = (1. - smoothstep(radiusOfLight - .038, radiusOfLight, radius)) * smoothstep(0., .08, powered);
  float turn = atan(plane.y, plane.x);
  float course = min(abs(radius - .122), min(abs(radius - .296), min(abs(radius - .403), abs(radius - .493))));
  float filigree = smoothstep(.075, .24, abs(slope)) + .15 * smoothstep(.31, .56, value);
  float channel = exp(-course * 368.) + exp(-block.w * 253.) * .68;
  float runes = pow(abs(cos(turn * 12. - radius * 14.)), 24.) * exp(-course * 73.);
  vec3 energy = mix(vec3(.085, .56, 1.), vec3(1., .62, .13), powered * .95);
  float afterglow = 1. - .77 * smoothstep(.217, .44, flight);
  surface += afterglow * (energy * (charged * (.61 * channel + .36 * filigree + .78 * runes) + .45 * wavefront)
    + vec3(.47, .78, 1.) * wavefront * channel) * (1. - .86 * stepUp);
  float charge = .24 + charged * 1.28;
  vec3 fire = mix(vec3(.97, .32, .077), vec3(1., .79, .38), crevice);
  float bounce = (.35 + .65 * depth) * (1. - front) + .33 * exp(-116. * block.w);
  surface += fire * charge * amber * bounce * (1. - .87 * stepUp);
  surface += vec3(.49, .36, .24) * value * stepUp * (.42 + .47 * incidence);
  gl_FragColor = vec4(surface, 1.);
}
