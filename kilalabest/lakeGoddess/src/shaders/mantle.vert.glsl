varying vec2 vUv;
varying vec3 vWorld;
varying float vLight;
uniform float uTime;
uniform float uFrame;
uniform float uTrain;
uniform float uAmbient;
uniform float uReach;

void main() {
  vUv = uv;
  float s = 2. * uv.x - 1.;
  float w = abs(s);
  float down = .83 - uv.y;
  float weight = smoothstep(.035, .98, w);
  float flutter = uTime * 2.36 + uFrame * .145 - w * 6.3 - down * 3.9;
  float fold = sin(19. * s + down * 4. + uTime * 1.2);
  // The panels rotate out of the slipstream, around the waist seam.
  float spread = mix(.468 + down * .112, .66, uTrain);
  float x = s * spread + .012 * weight * uAmbient * sin(flutter);
  x *= mix(1., max(.81, uReach), weight);
  float closed = .627 - down * .73 - pow(w, 1.65) * (.37 - .30 * down);
  float y = mix(closed, .63 - down * .53 - .022 * w, uTrain);
  y += weight * (.018 + .014 * uTrain) * sin(flutter + s) * uAmbient;
  y += .013 * fold * down * uAmbient;
  float z = -.038 - .18 * w - down * .054 + w * .075 * sin(flutter - 1.5);
  z += .036 * fold * down;
  vLight = .84 + .1 * cos(flutter) + .13 * fold * down;
  vec4 world = modelMatrix * vec4(x, y, z, 1.);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
