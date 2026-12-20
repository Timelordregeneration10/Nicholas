varying float vAlpha;
varying float vSeed;
varying vec3 vColor;
varying vec2 vCoord;
void main() {
  vec2 p = abs(gl_PointCoord.xy - .5) * 2.;
  float r = length(p);
  float falloff = .98 * exp(-r*r*17.) + .22 * exp(-r*4.5);
  float rays = exp(-min(p.x,p.y) * 76. - max(p.x,p.y) * 3.6);
  float light = falloff + rays * .68 * step(.64, vSeed);
  gl_FragColor = vec4(vColor * light, vAlpha * (1. - smoothstep(.86, 1., length(vCoord))));
}
