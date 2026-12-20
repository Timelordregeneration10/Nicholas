varying vec2 uv0;
uniform sampler2D water, film, grit;
uniform vec2 origin, pointer;
uniform float phase, time, aspect;

void main() {
  if (phase == 0.) {
    gl_FragColor = texture2D(water, uv0);
    return;
  }

  // Refract and draw the world in towards the point of contact. The same
  // curved wavefront passes back through the glass when the user leaves.
  vec2 focus = mix(origin, vec2(.5), phase);
  vec2 delta = uv0 - focus;
  vec2 p = delta * vec2(aspect, 1.);
  float pulse = sin(3.14159 * phase);
  float n = noise(3. * p - phase * 2.);
  float dist = length(p) / max(1., aspect) - 1.43 * phase + .15 + (n - .5) * pulse * .22;
  float reveal = 1. - smoothstep(-.16, .09, dist);
  float ridge = exp(-abs(dist) * 15.) * pulse;
  float zoom = 1. + phase * 1.43 + .46 * ridge + pulse * n * .37;
  vec2 uv = focus + delta / zoom;
  vec3 base = texture2D(water, uv).rgb;
  if (pulse > .001) {
    vec2 stepUV = delta * (.041 * pulse + .03 * ridge);
    vec3 sum = vec3(0.);
    for (int j = 1; j <= 5; j++) {
      sum += texture2D(water, uv - stepUV * float(j)).rgb;
    }
    base = mix(base, sum * .2, .76 * pulse);
    base.rb += vec2(.17, .41) * ridge;
  }

  // Dim reflected light off the sides of a deep, brushed viewing chamber.
  vec2 ray = (uv0 - .5) * 2. - pointer * .047;
  float nearWall = max(abs(ray.x), abs(ray.y));
  vec2 normal = texture2D(grit, p * .52 + .05 * pointer).xy - .5;
  vec2 reflected = .5 - ray * (.62 - .17 * nearWall) + normal * .094;
  vec3 bounce = texture2D(film, reflected).rgb;
  vec3 room = vec3(.016, .024, .046) + vec3(.045, .057, .085) * (normal.x + .36);
  room += bounce * (.23 + .37 * pulse) * (1. - .78 * smoothstep(.56, 1.35, nearWall));
  room += texture2D(water, uv0).rgb * .12;
  room *= .69 + .31 * smoothstep(0., .07, abs(abs(ray.x) - abs(ray.y)));
  room += .012 * sin(time * .59 + dot(p, vec2(3., 2.)));
  gl_FragColor = vec4(mix(base, room, reveal), 1.);
}
