varying vec3 nWorld, point, surface, localNormal;
uniform float time;
uniform sampler2D grit, rock;

// Reconstruct a height gradient in the tangent plane. The casting has no
// UV seams and the crust remains fixed to each link as the chain sways.
vec3 corrode(vec3 n, float height) {
  vec3 dx = dFdx(point), dy = dFdy(point);
  vec3 u = cross(dy, n), v = cross(n, dx);
  float area = dot(dx, u);
  vec3 slope = u * dFdx(height) + v * dFdy(height);
  return normalize(n - sign(area) * slope / max(abs(area), 4. * length(slope) + .0000001));
}

void main() {
  vec3 n = normalize(nWorld);
  vec3 eye = normalize(cameraPosition - point);
  vec3 lamp = normalize(vec3(.37, .85, .39));
  vec3 ice = vec3(.48, .81, .94);
  float depth = smoothstep(0., 23., surface.y);

  vec3 weight = pow(abs(localNormal), vec3(4.));
  weight /= dot(weight, vec3(1.));
  vec3 p = surface * .24;
  vec3 relief = texture2D(rock, p.yz).rgb * weight.x
    + texture2D(rock, p.zx).rgb * weight.y + texture2D(rock, p.xy).rgb * weight.z;
  vec2 uv = surface.xy + surface.z * vec2(.66, -.55);
  vec3 pits = texture2D(grit, uv * .67).rgb;
  float scale = relief.r;
  float crust = texture2D(rock, uv.yx * .13 + vec2(.42, .27)).g;
  float hammer = noise(uv * 2.45 + scale * .38);
  float grain = noise(uv * 13. + pits.rg * .27);
  float oxide = smoothstep(.41, .56, .47 * crust + .37 * scale + .24 * hammer + .1 * grain);
  float flakes = smoothstep(.23, .8, grain + .28 * (pits.g - .5));
  float scar = smoothstep(.55, .77, scale + .25 * flakes);
  float height = .009 * scale + .008 * oxide + .006 * hammer - .008 * scar;
  n = corrode(n, height);
  n = normalize(n + vec3(pits.rg - .5, .2 * (grain - .5)) * .45);

  // Grey iron, old red oxide and a thin layer of silt on upward faces.
  vec3 bare = mix(vec3(.066, .093, .105), vec3(.224, .298, .31), scale + .3 * flakes);
  vec3 rust = mix(vec3(.135, .083, .051), vec3(.532, .286, .128), .23 * grain + .88 * crust);
  vec3 albedo = mix(bare, rust, oxide);
  float deposit = smoothstep(.23, .88, n.y + .67 * (crust - .33)) * (1. - .62 * depth);
  albedo = mix(albedo, vec3(.22, .26, .193), .66 * deposit);
  #ifdef ENCRUSTED
    albedo = mix(albedo, vec3(.38, .39, .318), .66);
  #endif

  vec3 ray = reflect(-eye, n);
  float facing = max(0., dot(n, lamp));
  float scatter = max(0., dot(n, vec3(-.65, -.31, .48)));
  float rim = pow(1. - clamp(dot(n, eye), 0., 1.), 3.);
  float sky = smoothstep(-.34, .92, ray.y);
  float sun = pow(max(0., dot(ray, lamp)), 14.);
  float rough = (.78 + .22 * flakes) * (1. - .72 * oxide) * (1. - .42 * scar);
  float bevel = pow(max(0., dot(ray, normalize(vec3(-.35, .48, -.77)))), 6.);
  float wash = caustic(point.xy * .44 + point.z * .27, time * .37);
  float pool = caustic(point.xz * .47 + point.y * .17, time * .34);
  vec3 metal = albedo * (.83 + .53 * scale - .23 * scar) * (.42 + .99 * facing + .16 * scatter);
  metal += ice * (.052 * sky + .168 * sky * sky * sky + .29 * sun + .21 * bevel) * rough;
  metal += ice * (.12 + .23 * depth) * rim * (.52 + .48 * sky);
  metal += vec3(.28, .63, .76) * (.19 + .81 * facing) * (.5 * wash + .41 * pool);
  metal *= mix(vec3(.81, .94, .99), vec3(.95, 1.11, 1.17), depth);
  metal += vec3(.064, .27, .38) * pow(depth, 3.) * (.36 + .64 * sky);
  metal *= .52 + .48 * smoothstep(.03, 1.06, surface.y);
  float veil = smoothstep(5., 24., distance(point, cameraPosition));
  gl_FragColor = vec4(mix(metal, vec3(.019, .09, .129), veil * .52), 1.);
}
