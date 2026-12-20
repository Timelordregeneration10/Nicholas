varying vec2 vUv;
uniform sampler2D uCover;
uniform float uAspect;
uniform vec2 uSize;
uniform float uZoom;

void main() {
  vec2 point = (vUv - .5) * vec2(uAspect, 1.);
  vec2 halfSize = uSize * .5;
  vec2 delta = max(abs(point) - halfSize, vec2(0.));
  float distance = length(delta);
  float pulse = smoothstep(0., .48, uZoom) * (1. - smoothstep(.72, 1., uZoom));

  // Continue light from the live render outward through the fading frame.
  vec2 local = point / halfSize;
  vec2 edge = local / max(1., max(abs(local.x), abs(local.y)));
  vec3 color = vec3(0.);
  for (int i = 0; i < 7; i++) {
    float r = float(i) / 7.;
    color += texture2D(uCover, .5 + edge * (.49 - .33 * r)).rgb;
  }
  color *= 1. / 7.;
  float a = atan(edge.y, edge.x);
  float rays = sin(23. * a + 6. * uZoom) * sin(32. * a - uZoom) * sin(7. * a + 2. * uZoom);
  float light = exp(-distance * 5.8) * (.57 + rays * .21);
  float rim = exp(-distance * 114.) * (.27 + .22 * sin(a * 4. + uZoom * 7.));
  rim *= 1. - smoothstep(.18, .44, uZoom);
  vec3 glow = color * vec3(.83, 1.05, 1.32) * light + vec3(.51,.83,1.) * rim;
  gl_FragColor = vec4(glow, pulse);
}
