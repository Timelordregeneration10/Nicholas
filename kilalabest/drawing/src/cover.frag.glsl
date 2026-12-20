uniform sampler2D drawing;
uniform float closure;
uniform highp sampler2DShadow uDepth;
varying vec4 vShadow;
varying vec2 vUv;

void main() {
  // Use the scan as a foil plate. A low-frequency sample compensates for
  // the uneven paper brightness without changing the lettering or layout.
  vec3 luma = vec3(.299, .587, .114);
  vec2 footprint = fwidth(vUv) * vec2(textureSize(drawing, 0));
  float level = log2(min(footprint.x, footprint.y)) - .38;
  float value = dot(textureLod(drawing, vUv, level).rgb, luma);
  float paper = dot(textureLod(drawing, vUv, 5.).rgb, luma);
  float density = max(.946 - value, paper - value);
  float ink = clamp((density - .007) * 5.4, 0., 1.);
  vec2 p = vUv * vec2(1., 1.46);
  float grain = fract(52.982 * fract(dot(floor(p * 1250.), vec2(.0671, .00584))));
  float pool = length(p - vec2(.32, .88));
  vec3 blue = mix(vec3(.106, .10, .21), vec3(.13, .25, .415), 1. - smoothstep(.05, .91, pool));
  float glint = exp(-pow(abs(p.x + p.y * .46 - closure * 2. + .56) * 5., 2.));
  vec3 gilt = mix(vec3(.88, .65, .39), vec3(1., .962, .79), .53 + .37 * sin(11. * p.y + 5. * p.x));
  vec3 color = mix(blue, gilt, ink) + vec3(.27, .19, .1) * glint * (.24 + ink);
  color += .032 * (grain - .5);
  // Sample the same light-space depth as the fingers and sleeves.
  vec3 point = vShadow.xyz * .5 + .5;
  point.z -= .00065;
  float light = texture(uDepth, point);
  color *= mix(vec3(.59, .58, .69), vec3(1.), light);
  gl_FragColor = vec4(color, 1.);
}
