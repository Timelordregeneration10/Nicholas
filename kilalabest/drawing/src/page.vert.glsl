uniform float angle;
uniform float bend;
uniform float layer;
uniform float arch;
varying vec2 vPaper;
varying float vAngle;

void main() {
  vPaper = uv;
  float u = uv.x;
  // Integrate a circular arc along each row. The lag at the top corner
  // twists the sheet, while its length from the binding stays constant.
  float start = angle + bend * (.78 + .42 * (uv.y - .5));
  float halfArc = -.84 * bend * u;
  float radius = .214 * u;
  float arc = abs(halfArc) < .001 ? 1. : sin(halfArc) / halfArc;
  float theta = start + halfArc;
  vec2 p = radius * arc * vec2(cos(theta), sin(theta));
  float gutter = 1. - exp(-18. * u);
  float bow = .0033 * gutter + .0027 * sin(u * 3.141593);
  float offset = layer * (.34 + .66 * gutter) + arch * bow;
  vAngle = theta + halfArc;
  p += offset * vec2(-sin(vAngle), cos(vAngle));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, position.y, p.y, 1.);
}
