attribute vec4 tint;
uniform float time, travel, pixels, aspect, flowerScale;
uniform vec4 wake;
varying vec4 pearl;

void main() {
  float seed = tint.a * 97.353 + position.x * 4.5;
  vec3 p = position;
  float drift = cos(time * .82 + seed);
  p.x += sin(p.y * 1.1 + time * .35) * .42;
  p.z += cos(p.y + time * .37) * .42;
  p += .12 * vec3(cos(seed + time * .4), sin(seed + time), drift);
  vec4 view = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * view;
  vec2 ndc = gl_Position.xy / max(.01, gl_Position.w);
  vec2 delta = (ndc - wake.xy) * vec2(aspect, 1.);
  float pressure = wake.z * (1. - smoothstep(0., .36, length(delta))) * (.58 + .61 * wake.w);
  vec2 push = delta * (.44 + tint.a) + vec2(delta.y, -delta.x) * drift * .75;
  gl_Position.xy += push / vec2(aspect, 1.) * pressure * gl_Position.w;
  float depth = clamp(10. / max(.1, -view.z), .3, 3.);
  float flare = pow(max(0., sin(time * 1.25 + seed)), 9.);
  float pulse = .5 + .5 * sin(1.14 * view.x - .42 * view.y + time * .54 + travel * 2.4);
  float size = 1.45 + 4.8 * tint.a * tint.a + 4.1 * pow(tint.a, 22.);
  float alpha = smoothstep(1.9, 6., -view.z) * (1. - smoothstep(14., 39., -view.z));
  vec3 color = sqrt(tint.rgb) * (.42 + 1.3 * pulse * pulse) * (.55 + flare * .94);
  color += vec3(.044, .069, .18) + pressure * (.72 + tint.a) * vec3(.4, .9, 1.);
  pearl = vec4(color, alpha * (.46 + .22 * tint.a));
  gl_PointSize = max(1., size * depth * pixels * flowerScale * (.89 + .49 * pressure));
}
