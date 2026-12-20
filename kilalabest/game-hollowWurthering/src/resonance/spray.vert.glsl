attribute vec4 aMotion;
uniform float uFrame;
uniform float uPrelude;
uniform vec2 uOrigin;
uniform vec2 uView;
varying vec2 vPoint;
varying vec4 vLight;

void main() {
  float z = aMotion.z;
  float f = uFrame;
  float t = fract((f + 18.) * (.028 + .097 * z) + aMotion.w);
  float fade = sin(t * 3.141593);
  float p = smoothstep(4., 9., f) * (1. - smoothstep(25., 30., f));
  float frequency = 2.2 * aMotion.x - 1.1;
  vec2 start = vec2(frequency * 910., t * 1250. - 477.);
  vec2 axis = normalize(vec2(-.28 * frequency, 1.));
  float scale = mix(.23, 1.78, z);
  float width = max(3.8, (1.6 + pow(aMotion.y, 8.) * 6.) * scale);
  float height = (15. + aMotion.y * aMotion.y * 161.) * z * scale;
  float intensity = p * .57;
  vec3 color = vec3(.47, .67, 1.);
  if (aMotion.y < .73) {
    float phase = aMotion.x * 6.283185 + .037 * f;
    axis = vec2(cos(phase), sin(phase));
    float d = (t * t * 690. + 69.) * scale;
    start = d * axis;
    height = (uPrelude * 16. + 133. * p) * z * z * .66 + 4.;
    width = 1.3 + pow(aMotion.z, 5.) * 17.;
    intensity = (.44 * p + .6 * uPrelude) * fade;
    color = vec3(.09,.72,1.);
  }
  vec2 across = vec2(axis.y, -axis.x);
  vec2 offset = position.x * width * across + position.y * height * axis;
  vec2 point = uOrigin + start + offset;
  gl_Position = vec4(point * 2. / uView, .0, 1.);
  vPoint = position.xy * 2.;
  vLight = vec4(color, intensity * fade * min(1., scale));
}
