varying vec2 vUv;
uniform sampler2D uCloud;
uniform float uTime;
uniform float uScroll;
uniform float uTilt;
uniform vec2 uDisk;
uniform float uGlow;

float star(vec2 p, float width) {
  vec2 d = abs(p);
  float streak = exp(-width * min(d.x, d.y) * 85. - width * max(d.x, d.y) * 4.);
  return streak + exp(-length(p) * width * 13.);
}

void main() {
  // The same ellipse belongs to the mask at every scale, including the first pixel.
  vec2 coord = (vUv - .5) * 2.24;
  float edge = length(coord) + .009 * coord.y * coord.x + .012 * coord.y;
  float aa = max(.0002, fwidth(edge) * .65);
  float inside = 1. - smoothstep(1. - aa, 1. + aa, edge);
  float rim = exp(-abs(edge - 1.) * 47.);
  vec3 color = vec3(.007, .01, .022) + pow(edge, 2.) * vec3(.014, .021, .041);
  color += vec3(.052, .067, .115) * rim * max(.05, coord.y);
  if (uGlow > .001 && inside > .0) {
    vec2 p = coord * vec2(13.0, 18.0) / uDisk;
    float a = -.17 * uScroll - uTilt;
    vec2 uv = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;
    float d = length(uv);
    float mask = 1. - smoothstep(.28, .50, d);
    vec3 disk = texture2D(uCloud, uv + .5).rgb;
    float fall = smoothstep(.03, .38, d);
    float brightness = dot(disk, vec3(.27, .58, .15));
    vec3 pearl = mix(vec3(.92, .93, 1.23), vec3(.57, .95, 1.54), fall);
    vec3 stars = mix(disk * pearl, brightness * pearl, .18 * fall);
    vec2 orbit = mat2(.926, -.378, .378, .926) * uv;
    float haze = length(orbit * vec2(1., 1.6));
    vec3 glow = vec3(.016, .07, .195) * exp(-haze * 3.7);
    glow += vec3(.12, .155, .31) * exp(-haze * 9.3);
    glow += vec3(.87, .69, .43) * exp(-haze * 40.);
    float spark = star(p + vec2(.002, -.009), 2.8) * (.42 + .2 * sin(uTime));
    float pull = smoothstep(.0, .25, uScroll);
    float boundary = 1. - smoothstep(.45, .5, max(abs(uv.x), abs(uv.y)));
    color = mix(mix(color, disk, boundary), color + (stars * mask + glow + spark) * uGlow, pull);
    color += vec3(.3, .57, 1.) * exp(-length(coord) * 7.) * uScroll * uGlow * .31;
    color += vec3(.54, .82, 1.) * star(coord, 1.45) * uGlow * pow(uScroll, 6.);
  }
  gl_FragColor = vec4(color, inside);
}
