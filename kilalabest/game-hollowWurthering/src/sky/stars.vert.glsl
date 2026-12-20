attribute float aSize;
attribute float aSeed;
uniform float uTime;
uniform float uScroll;
uniform float uPixels;
uniform vec2 uSize;
varying float vAlpha;
varying float vSeed;
varying vec3 vColor;
varying vec2 vCoord;
void main() {
  vec3 point = position;
  float near = position.z;
  float angle = uTime * (.001 + near * .003) - uScroll * (.11 + near * .07);
  point.xy = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * point.xy;
  float zoom = 1. / (1. + near * uScroll * .38);
  point.xy *= uSize * zoom;
  vCoord = point.xy / vec2(13., 18.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(point.xy, .0, 1.);
  float scale = clamp(uPixels * .007, .18, 1.85);
  gl_PointSize = max(2., aSize * scale * zoom);
  float pulse = .77 + .23 * sin(uTime * (.5 + 2. * near) + aSeed * 194.);
  float falloff = 1. - smoothstep(.55, 1.39, length(position.xy));
  vAlpha = pulse * falloff * smoothstep(0., .18, uScroll) * (1. - smoothstep(.65, 1., uScroll)) * (1. - smoothstep(.7, 1., length(vCoord)));
  vSeed = aSeed;
  vColor = mix(vec3(.45, .65, 1.), vec3(.95, .96, 1.), aSeed);
  if (aSeed > .92) {
    vColor = vec3(1., .79, .6);
  }
}
