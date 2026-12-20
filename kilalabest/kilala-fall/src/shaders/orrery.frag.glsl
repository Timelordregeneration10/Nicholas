uniform float uShow;
uniform float uFire;
uniform float uTime;
varying vec3 vPoint;
varying float vPart;
varying float vLevel;
varying float vShine;

void main() {
  vec3 n = normalize(cross(dFdx(vPoint), dFdy(vPoint)));
  vec3 v = normalize(-vPoint);
  vec3 ray = reflect(-v, n);
  float fresnel = pow(1. - abs(dot(n, v)), 3.);
  float d = -vPoint.z;
  float fog = smoothstep(10., 52., d);
  float sweep = sin(dot(ray, vec3(1.2, 4.7, 2.55)) + vLevel * 3.52 + uTime * .83);
  float spec = smoothstep(.55, .98, sweep) * .6 + pow(max(0., sweep), 32.) * .61;
  vec3 rose = mix(vec3(.94, .49, .193), vec3(1., .073, .42), uFire);
  vec3 ice = mix(vec3(.096, .78, 1.), vec3(.34, .29, 1.), uFire);
  vec3 neon = mix(ice, rose, smoothstep(.52, .68, .5 + .5 * sin(vLevel * 1.94)));
  float power = .41 + .59 * vShine;
  vec3 reflected = mix(vec3(.164, .37, .661), neon, .63);
  vec3 color;
  if (vPart < .5) {
    vec3 metal = mix(vec3(.038, .056, .142), vec3(.132, .048, .169), uFire);
    color = metal + reflected * (spec * .46 + .27 * fresnel + .16 * power);
  } else if (vPart < 1.5) {
    color = mix(vec3(.36, .183, .144), vec3(1., .86, .51), .32 + .47 * sweep);
    color += (.29 + .5 * reflected) * spec + reflected * .15 * power;
  } else if (vPart < 2.5) {
    color = neon * (.77 + power * .45) + vec3(.52 * pow(power, 6.));
  } else if (vPart < 3.5) {
    color = vec3(1., .86, .59) * (.91 + .46 * power);
  } else {
    color = neon * (.33 + .77 * power + .3 * sweep) + .83 * spec;
  }
  color = mix(color, mix(vec3(.106, .228, .49), vec3(.47, .094, .36), uFire), fog * .88);
  gl_FragColor = vec4(color, uShow * (1. - smoothstep(32., 60., d)));
}
