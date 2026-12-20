varying vec2 screen;
uniform vec2 viewport;
uniform vec2 center;
uniform float span;
uniform vec2 pointer;
uniform float pull;
uniform sampler2D artwork;
uniform float turn;
uniform float time;

// Two planes of motes in the sunbeam, drifting behind the silhouette.
float motes(vec2 p, float t) {
  p += vec2(.29 * sin(t * .43 + p.y), t * .17);
  vec2 cell = floor(p);
  float seed = fract(52.982 * fract(dot(cell, vec2(.06711, .00583))));
  vec2 point = .5 + .31 * sin(seed * vec2(13., 51.) + t * .4);
  float radius = length(fract(p) - point) * 26.;
  return smoothstep(.41, .93, seed) * (.65 + .35 * sin(seed * 23. + t)) * exp(-radius * radius);
}

void main() {
  vec2 p = (screen - center) * viewport / span;
  vec2 uv = vec2(.47, .49) + p * vec2(.55, .978) + pointer * vec2(-.045, .038);
  uv.x -= .15 * turn;
  // The half-size preview already starts one mip down from the gallery image.
  float focus = max(2.25 + .5 * turn, log2(960. / span)) - 1.;
  vec2 stepUV = vec2(.00185, .0033);
  vec3 room = textureLod(artwork, uv, focus).rgb * .4;
  room += textureLod(artwork, uv + stepUV, focus).rgb * .15;
  room += textureLod(artwork, uv - stepUV, focus).rgb * .15;
  room += textureLod(artwork, uv + vec2(stepUV.x, -stepUV.y), focus).rgb * .15;
  room += textureLod(artwork, uv - vec2(stepUV.x, -stepUV.y), focus).rgb * .15;
  room *= mix(vec3(.90, .824, .987), vec3(.85, .80, .96), pull);
  room += vec3(.044, .033, .093);
  float dust = motes(uv * vec2(19., 11.), time * .48);
  dust += .55 * motes(uv * vec2(9., 5.) + .24 * pointer, time * .3);
  room += vec3(1., .79, .39) * dust * .66;
  gl_FragColor = vec4(room, 1.);
}
