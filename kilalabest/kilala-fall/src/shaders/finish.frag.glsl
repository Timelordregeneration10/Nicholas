varying vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uGlow;
uniform vec2 uView;
uniform vec4 uStage;
uniform vec2 uAxis;
uniform vec2 uGuide;
uniform float uWide;

vec4 bloom(float level) {
  vec2 d = 1.37 * exp2(level) / uView;
  return .25 * (textureLod(uGlow, vUv + d, level) + textureLod(uGlow, vUv - d, level)
    + textureLod(uGlow, vUv + vec2(d.x, -d.y), level)
    + textureLod(uGlow, vUv + vec2(-d.x, d.y), level));
}

void main() {
  float rush = uStage.z;
  float tunnel = uStage.w;
  vec2 centered = vUv - .5;
  vec2 p = centered - uAxis;
  float radius = length(p);
  vec4 source = texture2D(uImage, vUv);
  vec3 base = source.rgb;
  float speed = source.a * rush * smoothstep(.129, .578, radius);
  if (speed > .015) {
    // Expose outwards from the vanishing point; the face at the centre
    // stays sharp even on the widest lens.
    vec3 sampleSum = vec3(0.);
    float jitter = fract(dot(gl_FragCoord.xy, vec2(.75488, .56984)));
    vec2 stride = p * speed * (.004 + .006 * tunnel);
    for (int i = 0; i < 7; i++) {
      sampleSum += texture2D(uImage, vUv - stride * (float(i) + jitter - 1.)).rgb;
    }
    base = mix(base, sampleSum / 7., speed * .83);
    base.r = mix(base.r, texture2D(uImage, vUv + .39 * stride).r, .54 * speed);
    base.b = mix(base.b, texture2D(uImage, vUv - .39 * stride).b, .54 * speed);
  }

  vec4 glow = bloom(.37) * .21 + bloom(1.93) * .34 + bloom(3.75) * .32;
  float strength = mix(.137, .41 + .84 * tunnel + .12 * rush, source.a);
  vec3 color = base + glow.rgb * strength * (1. - base);
  float shadeBehind = smoothstep(.012, .37, glow.a) * source.a;
  color = mix(color, vec3(.047, .041, .139), shadeBehind * (.14 + .47 * tunnel));
  color *= 1. - (.338 + .11 * tunnel) * smoothstep(.05, .5, dot(centered, centered));
  vec2 title = mix(vec2(.5, .766), vec2(.244, .524), uWide);
  vec2 offset = (vUv - title) / mix(vec2(.56, .175), vec2(.273, .33), uWide);
  vec2 toGuide = (vec2(vUv.x, 1. - vUv.y) - uGuide) * vec2(uView.x / uView.y, 1.);
  float mask = smoothstep(.047, .162, length(toGuide)) * source.a;
  float shade = (uStage.x * .27 + uStage.y * .73) * exp(-dot(offset, offset) * .89) * mask;
  color = mix(color, vec3(.027, .029, .145), shade);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  color += (grain - .5) * .006;
  gl_FragColor = vec4(color, 1.);
}
