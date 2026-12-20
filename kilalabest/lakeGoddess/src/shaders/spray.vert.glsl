uniform vec2 uOrigin;
uniform float uSide;
uniform float uTime;
uniform float uFrame;
uniform float uSplash;
varying vec2 vFlow;
varying float vCrest;

void main() {
  float a = 3.141593 * uv.x;
  float s = uv.y;
  float t = uTime * 2.5 + uFrame * .23;
  float spread = smoothstep(4., 23., uFrame);
  float tooth = .5 + .5 * sin(19. * a + t) * sin(28. * a - .6 * t);
  float peak = .021 + .062 * tooth + .063 * pow(tooth, 5.);
  float height = peak * (2. * s - s * s) * uSplash;
  float radius = .08 + .3 * spread + s * (.016 + .073 * s) + .046 * tooth;
  vec3 p = vec3(cos(a) * radius, height, uSide * radius * sin(a) - uOrigin.y);
  vFlow = vec2(uv.x, s);
  vCrest = tooth;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}
