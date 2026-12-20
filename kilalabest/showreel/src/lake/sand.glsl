varying vec2 uv0;
varying vec3 view;
uniform sampler2D sand, mass, grain, rays, shadows;
uniform float time, aspect, wash, packedHeight;
uniform vec2 tip, texel;
uniform float presence, foot;

float heightAt(vec2 p) {
  return texture2D(mass, p).r * packedHeight;
}

void main() {
  float distanceToEye = length(view);
  if (distanceToEye > 29.) {
    discard;
  }
  vec2 ratio = vec2(aspect, 1.);
  vec2 p = (uv0 - .5) * ratio;
  vec2 ray = (uv0 - tip) * ratio;
  float torch = exp(-dot(ray, ray) * 12.) * presence;
  vec2 cover = vec2(min(aspect / 1.6, 1.), min(1.6 / aspect, 1.));
  vec2 grit = texture2D(grain, p * .91).rg - .5;
  vec2 flow = vec2(sin(p.y * 8. + time * .53), cos(p.x * 6. - time * .45));
  vec2 path = uv0 + (.012 * grit + .003 * (noise(p * 95.) - .5)) / ratio;
  float outside = smoothstep(.497, .518, max(abs(uv0.x - .5), abs(uv0.y - .5)));
  float h = mix(heightAt(path), 1., outside);
  vec2 slope = vec2(
    heightAt(path - vec2(texel.x, 0.)) - heightAt(path + vec2(texel.x, 0.)),
    heightAt(path - vec2(0., texel.y)) - heightAt(path + vec2(0., texel.y))
  );
  float hollow = 1. - smoothstep(.15, .94, h);
  float mound = smoothstep(1., 2.95, h);
  float radius = length(p) * 2. / length(ratio);
  float spray = noise(p * 13. + .51 * flow);
  float retreat = wash * 1.52 - .21 - radius + .105 * (spray - .5) + .034 * grit.x;
  float veil = 1. - smoothstep(-.084, .17, retreat);
  float lift = 4. * veil * (1. - veil);
  float boundary = h + grit.y * .39 + grit.x * .18 - lift * .25;
  float coverage = smoothstep(.12, .38, boundary) * veil;

  // The loose edges cast a short dark contact shadow onto the newly exposed stone.
  float shadow = smoothstep(.14, 1., heightAt(path + vec2(-1., 1.24) * texel * 1.8));
  shadow *= (1. - coverage) * veil;
  float opacity = coverage + shadow * .62 + lift * .135;
  if (opacity < .001) {
    discard;
  }
  vec3 normal = normalize(vec3(slope * 1.79 + grit * .55, 1.));
  float diffuse = max(0., dot(normal, vec3(-.62, .61, .49)));
  vec2 sandUV = .5 + .89 * cover * (uv0 - .5 + slope * .01 + flow * lift * .029)
    + .021 * vec2(noise(p * 1.8), noise(p * 3.1));
  vec3 grains = texture2D(sand, sandUV).rgb;
  vec2 repeats = abs(fract(sandUV) - .5);
  float seam = smoothstep(.36, .495, max(repeats.x, repeats.y));
  vec2 alternate = mat2(.76, -.65, .65, .76) * sandUV + .27;
  grains = mix(grains, texture2D(sand, alternate).rgb, seam * .95);
  float speck = hash(floor(gl_FragCoord.xy));
  float caustics = texture2D(rays, uv0 + (.003 * grit + .009 * slope) / ratio).r;
  float beam = .5 + .5 * cos(dot(p, vec2(6.2, -3.1)) + .29 * time);
  float pool = exp(-3.9 * dot(p + vec2(.08, -.03), p + vec2(.08, -.03)));
  vec3 tint = mix(vec3(.073, .156, .208), vec3(.68, .65, .58), .07 + .32 * pool + .29 * torch + .16 * mound);
  vec3 bed = grains * tint * (.42 + .52 * diffuse + .087 * beam + .07 * mound);
  bed *= (1. - .53 * hollow);
  bed += vec3(.48, .81, 1.) * caustics * (.045 + .079 * pool + .044 * torch);
  bed += vec3(.035, .041, .058) * hollow * hollow;
  bed += vec3(.82, .93, 1.) * .19 * step(.995, speck) * (caustics + diffuse);
  bed += .036 * (speck - .5) + vec3(.007, .019, .037);
  bed += vec3(.11, .22, .25) * lift * spray;
  vec2 base = (p - vec2(0., foot)) * vec2(.8, 1.);
  float contact = exp(-dot(base, base) * 7.2);
  float occlusion = texture2D(shadows, vec2(.5 + p.x / 6., p.y / 4.)).r;
  float poolLight = noise(1.9 * p + .024 * time);
  bed *= (.77 + .48 * poolLight) * (1. - .81 * contact) * (1. - .83 * occlusion);
  bed *= .72 + .28 * smoothstep(.02, .31, uv0.y);
  bed = min(bed, vec3(.45)) + .26 * max(bed - .45, 0.);
  bed = mix(bed, vec3(.009, .038, .065), smoothstep(8., 24., distanceToEye));
  vec3 color = (bed * coverage + vec3(.009, .021, .029) * shadow
                + vec3(.094, .114, .14) * lift) / max(.001, opacity);
  gl_FragColor = vec4(color, min(opacity, 1.) * (1. - smoothstep(15., 29., distanceToEye)));
}
