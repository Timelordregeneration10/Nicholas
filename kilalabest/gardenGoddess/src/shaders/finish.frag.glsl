varying vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uGlow;
uniform vec2 uView;
uniform vec4 uShade;
uniform float uLake;

vec3 blur(float lod) {
  vec2 d = vec2(1.55 * exp2(lod)) / uView;
  return (textureLod(uGlow, vUv + d, lod).rgb
    + textureLod(uGlow, vUv - d, lod).rgb
    + textureLod(uGlow, vUv + vec2(d.x, -d.y), lod).rgb
    + textureLod(uGlow, vUv + vec2(-d.x, d.y), lod).rgb) * .25;
}

void main() {
  vec3 color = texture2D(uImage, vUv).rgb;
  vec3 glow = blur(.5) * .22 + blur(2.1) * .36 + blur(3.65) * .32;
  vec2 p = vUv - .5;
  float edge = smoothstep(.08, .49, dot(p, p));
  vec3 tint = mix(vec3(.93, .8, .65), vec3(.74, .91, 1.), uLake);
  float glare = smoothstep(.89, 1., dot(color, vec3(.23, .67, .1)));
  color += glow * (1. - color * .87) * tint * mix(.47, .86, uLake);
  color = mix(color, mix(color, vec3(.989, .96, 1.), .09), glare);
  color *= 1. - edge * mix(.48, .34, uLake);

  // A cool pool of shade under the lettering. It moves to the opposite
  // bank as the traveller turns to face the musician.
  vec2 screen = vec2(vUv.x, 1. - vUv.y);
  vec2 radius = mix(vec2(.7, .139), vec2(.265, .35), uShade.w);
  vec2 q = (screen - uShade.xy) / radius;
  float shade = exp(-dot(q, q) * .82) * uShade.z;
  color = mix(color, vec3(.032, .027, .136), shade);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  color += (grain - .5) / 206.;
  gl_FragColor = vec4(color, 1.);
}
