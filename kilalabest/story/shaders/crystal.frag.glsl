varying vec3 face, point, eye;
uniform float uTime, uLight;
uniform vec3 uTint;

void main() {
  vec3 e = normalize(eye);
  vec3 n = normalize(face) * (gl_FrontFacing ? 1. : -1.);
  vec3 r = reflect(-e, n);
  float grazing = clamp(1. - abs(dot(e, n)), 0., 1.);
  float edge = grazing * grazing;
  float strip = pow(max(0., 1. - abs(r.x + .62 - .15 * r.y)), 22.);
  strip += .7 * pow(max(0., 1. - abs(r.x - .76 + .05 * r.y)), 28.);
  float glint = pow(max(0., dot(r, normalize(vec3(-.5, .72, .5)))), 18.);
  float gleam = .5 + .5 * sin(dot(r, vec3(2.9, 6.7, -2.)) + .53 * uTime);
  vec3 white = vec3(.98, 1., 1.);
  vec3 color;
  float alpha = 1.;
  #ifdef GLASS
    float wall = smoothstep(.055, .065, length(point.xz));
    float pool = 1. - smoothstep(.04, .05, point.y);
    float star = exp(-length(vec2(point.x, point.y - .086)) * 29.);
    float caustic = pow(.5 + .5 * sin(77. * r.y + 12. * r.x + uTime), 5.);
    vec3 sky = mix(vec3(.055, .101, .36), vec3(.37, .65, .98), gleam);
    color = mix(sky, vec3(.042, .093, .355), .78 * wall);
    color += uTint * (edge + star * .46 + pool * (.56 + caustic * .4));
    color += white * (1.65 * glint + strip * .8 + edge * .68);
    alpha = min(1., .34 + .55 * edge + .23 * pool + strip * .59 + glint);
  #elif defined(SAPPHIRE)
    // The reflected and internally refracted rays sample two different
    // bands of sky, so adjacent cuts flash at different viewing angles.
    vec3 b = refract(-e, n, .57);
    float flash = pow(.5 + .5 * cos(dot(b, vec3(19., 8., 4.)) + .7 * uTime), 3.);
    color = mix(vec3(.035, .05, .255), uTint, .21 + .7 * gleam);
    color += vec3(.26, .05, .52) * (1. - gleam);
    color += white * (flash * .63 + .67 * edge + .85 * strip + glint);
    color += uTint * uLight * .32;
  #elif defined(LIGHT)
    color = white;
  #else
    #ifdef SILVER
      vec3 shade = vec3(.135, .265, .68);
      vec3 highlight = vec3(.74, .92, 1.);
    #else
      vec3 shade = vec3(.56, .184, .05);
      vec3 highlight = vec3(1., .825, .464);
    #endif
    color = mix(shade, highlight, .33 + .64 * gleam);
    color += (strip + glint + edge) * .76;
  #endif
  gl_FragColor = vec4(color, alpha);
}
