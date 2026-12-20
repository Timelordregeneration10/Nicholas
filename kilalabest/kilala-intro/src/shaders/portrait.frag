varying vec2 coord;
varying vec3 rest;
varying vec3 normalV;
varying vec3 pointV;
varying vec4 shadowCoord;
uniform vec3 paint;
uniform vec3 lamp;
uniform sampler2D face;
uniform sampler2D lids;
uniform sampler2D iris;
uniform sampler2D depthMap;
uniform vec2 gaze;
uniform vec2 eyeCenter;
uniform float blink;
uniform float phase;

#ifdef FACE
vec3 weights(float f) {
  vec2 side = .5 + vec2(-f, f);
  return vec3(.5 * side.x * side.x, .75 - f * f, .5 * side.y * side.y);
}

float filteredShadow(vec2 pixel, float z) {
  // Only the face fills the screen. A quadratic filter softens staircase
  // edges from the moving bangs without blurring the eyelid drawing.
  ivec2 base = ivec2(floor(pixel + .5));
  vec2 f = pixel - vec2(base);
  vec3 wx = weights(f.x);
  vec3 wy = weights(f.y);
  float fill = 0.;
  for (int i = 0; i < 3; ++i) {
    for (int j = 0; j < 3; ++j) {
      float depth = texelFetch(depthMap, base + ivec2(i - 1, j - 1), 0).r;
      fill += wx[i] * wy[j] * smoothstep(.0, .0026, z - depth);
    }
  }
  return fill;
}
#else
float filteredShadow(vec2 pixel, float z) {
  ivec2 base = ivec2(floor(pixel));
  vec2 f = fract(pixel);
  vec4 depths = vec4(
    texelFetch(depthMap, base, 0).r,
    texelFetch(depthMap, base + ivec2(1, 0), 0).r,
    texelFetch(depthMap, base + ivec2(0, 1), 0).r,
    texelFetch(depthMap, base + ivec2(1, 1), 0).r
  );
  vec4 shade = smoothstep(.0, .0026, z - depths);
  return mix(mix(shade.x, shade.y, f.x), mix(shade.z, shade.w, f.x), f.y);
}
#endif

float castShadow(float lightAngle) {
  vec3 p = shadowCoord.xyz * .5 + .5;
  if (max(abs(p.x - .5), abs(p.y - .5)) > .495 || lightAngle < .01) {
    return 0.;
  }
  // Interpolate the visibility of each sample. Increase the depth offset
  // on cloth at grazing angles to suppress self-shadowing.
  vec2 pixel = p.xy * vec2(textureSize(depthMap, 0)) - .5;
  float bias = .00086 + .00072 / max(.08, lightAngle);
  return filteredShadow(pixel, p.z - bias) * smoothstep(.04, .24, lightAngle);
}

#ifdef FACE
vec3 features(out float clear) {
  vec2 px = coord * 256.;
  vec2 eye = vec2(abs(px.x - 128.), px.y) - eyeCenter;
  vec3 skin = texture2D(face, coord).rgb;
  // Sample before blending. Divergent texture derivatives at the eye
  // boundaries would otherwise select the coarsest mip at the nose.
  float mask = 1. - smoothstep(41., 46., max(abs(eye.x), abs(eye.y)));
  vec2 cell = vec2(mod(blink, 3.), floor(blink / 3.));
  vec4 lid = texture2D(lids, (cell + .5 + eye / 96.) / 3.);
  vec2 track = vec2((eye.x + 1.1) * sign(px.x - 128.), eye.y) - gaze;
  vec3 color = texture2D(iris, .5 + track / 64.).rgb;
  // The lash throws a cool shadow across the upper half of each eye.
  float shade = 1. - smoothstep(-10., -9., eye.y - .016 * eye.x * eye.x - blink * 3.);
  color *= 1. - vec3(.23, .21, .075) * shade;
  float flicker = 1. - smoothstep(.5, 3., length(track - vec2(10.6, 9.)));
  color += flicker * vec3(.31, .26, .16) * (.5 + .5 * sin(phase * 2.));
  clear = (1. - lid.a) * mask;
  return mix(skin, mix(color, lid.rgb, lid.a), mask);
}
#endif

void main() {
  #ifdef OUTLINE
    #if defined(HAIR)
      gl_FragColor = vec4(.365, .135, .161, 1.);
    #elif defined(FACE) || defined(SKIN) || defined(FINGER)
      gl_FragColor = vec4(.37, .113, .161, 1.);
    #else
      gl_FragColor = vec4(.13, .068, .145, 1.);
    #endif
    return;
  #endif
  vec3 n = normalize(normalV) * (gl_FrontFacing ? 1. : -1.);
  vec3 world = n * mat3(viewMatrix);
  vec3 view = normalize(-pointV);
  float front = clamp(dot(view, n), 0., 1.);
  float key = dot(world, lamp);
  float lit = smoothstep(-.1, -.055, key);
  float shadow = castShadow(key);
  float direct = lit * (1. - shadow);
  float rim = pow(1. - front, 2.45);
  float windowLight = dot(world, normalize(vec3(1., .52, -.34)));
  float edge = smoothstep(.60, .66, windowLight);
  float specular = max(0., dot(n, normalize(view + mat3(viewMatrix) * lamp)));
  vec3 c = paint;
  vec3 beam = vec3(1., .66, .34);
  vec3 tint = mix(vec3(.58, .52, .76), vec3(.97, .94, 1.), direct);
  float shine = 0.;

  #ifdef FACE
    float eye;
    c = features(eye);
    float chin = smoothstep(1.396, 1.432, rest.y);
    float cheek = smoothstep(.063, .104, abs(rest.x));
    float faceLight = mix(.78, 1., smoothstep(-.35, .61, key));
    vec3 blush = vec3(.875, .638, .685);
    tint = mix(blush, vec3(1., .99, .99), faceLight);
    tint *= 1. - (.11 * cheek + .07 * (1. - chin)) * vec3(.26, 1., .84);
    float fringe = smoothstep(1.476, 1.506, rest.y);
    tint *= 1. - vec3(.055, .169, .135) * shadow * fringe;
    tint = mix(tint, vec3(1.), .90 * eye);
    rim *= .09;
    edge *= .11;
  #elif defined(SKIN) || defined(BONE) || defined(FINGER) || defined(NAIL) || defined(CREASE)
    float bounce = smoothstep(-.4, .7, key);
    #ifdef SKIN
      // A soft cast from the chin on the neck. Keep the bouncing prop's
      // shadow off the very small opening above the first shirt button.
      float neck = smoothstep(1.266, 1.32, rest.y) * (1. - smoothstep(.064, .095, abs(rest.x)));
      float underChin = smoothstep(1.345, 1.35, rest.y - 9. * rest.x * rest.x + .25 * rest.x);
      direct = mix(direct, .94 - .89 * underChin, neck);
    #endif
    tint = mix(vec3(.945, .692, .692), vec3(1., .986, .965), direct * .74 + .26 * bounce);
    tint *= .96 + .04 * bounce;
    #ifdef FINGER
      float tip = smoothstep(.48, .86, 1. - coord.y);
      tint *= 1. - vec3(.008, .067, .042) * tip;
    #endif
    #ifdef NAIL
      shine = .11 * smoothstep(.74, .8, specular);
    #endif
    rim *= .17;
    edge *= .16;
  #elif defined(HAIR)
    vec3 mm = rest * 1000.;
    float x = mm.x;
    float y = mm.y;
    // The contour loft uses the same angle round each cross-section.
    // These coordinates let the cel shapes follow a moving, curved lock.
    float u = .5 + .5 * sin(6.2831853 * coord.x);
    float v = 1. - coord.y;
    float cel = 0.;
    #if defined(TUFT)
      cel = smoothstep(.583, .599, u - .33 * (1. - v));
    #elif defined(LOCK)
      float wedge = v - .49 - .435 * u;
      cel = smoothstep(.0, .012, wedge);
    #elif defined(FRINGE)
      float wedge = v - .462 - .565 * u;
      float point = v - .523 - 1.52 * abs(u - .278);
      float sliver = v - .616 - 1.84 * abs(u - .46);
      cel = smoothstep(-.004, .004, max(wedge, max(point, sliver)));
    #elif defined(HONEY)
      cel = .8;
    #else
      cel = .64 * (1. - smoothstep(1450., 1520., y)) * smoothstep(.48, .53, 1. - u);
    #endif
    float litSide = smoothstep(-.58, .71, key);
    float underside = 1. - smoothstep(1416., 1580., y);
    float fold = (1. - smoothstep(-.37, -.21, key)) * (1. - front * .55);
    float shade = max(cel, max(fold * .8, .6 * shadow * smoothstep(-.08, .58, key)));
    vec3 lightHair = paint * mix(vec3(.986, .866, .871), vec3(1., 1., 1.), litSide);
    vec3 shadedHair = mix(vec3(.952, .656, .536), vec3(.806, .36, .32), underside * .67);
    c = mix(lightHair, shadedHair, shade);
    c *= 1. - vec3(.01, .096, .082) * underside;
    // A continuous arc crosses the bangs. A few broken strokes and pin
    // lights avoid the plastic stripe of a specular reflection.
    float arch = y - .003 * x * x + .046 * x - 1575.;
    float fibre = sin(x * .83 + .14 * y) * sin(.51 * x - .05 * y);
    float arc = 1. - smoothstep(6.7, 7.6, abs(arch + .86 * fibre));
    float ribbon = arc * smoothstep(-124., -91., x) * (1. - smoothstep(10., 41., x));
    vec2 glint = vec2(x, y) - vec2(72., 1585.);
    float fleck = 1. - smoothstep(4.4, 5.2, length(glint * vec2(.89, 1.08)));
    fleck += 1. - smoothstep(1.2, 2., length(glint - vec2(7., 6.)));
    float band = smoothstep(51., 100., mm.z) * (ribbon + fleck);
    c = mix(c, vec3(1., .986, .904), .61 * band);
    shine = .038 * exp(-.00091 * arch * arch) * (1. - shade) + .003 * fibre;
    tint = vec3(1.);
    rim *= .55;
    edge *= .38;
  #elif defined(ROAST)
    float crackle = sin(coord.y * 73. + sin(29. * coord.x) * 1.6);
    float skin = .5 + .5 * sin(coord.x * 138. + 8. * coord.y + crackle);
    tint = mix(vec3(.53, .287, .42), vec3(1., .90, .84), direct);
    tint *= .75 + .35 * smoothstep(-.6, .85, key) + .038 * skin;
    vec2 tiles = vec2(36., 19.) * coord;
    float seed = fract(52.982 * fract(dot(floor(tiles), vec2(.069, .27))));
    float freckles = 1. - smoothstep(.08, .16, length(fract(tiles) - .5));
    float grill = smoothstep(.82, .96, sin(coord.y * 24. + 9. * sin(6.28 * coord.x)));
    grill *= 1. - smoothstep(.54, .82, abs(coord.y - .61) * 2.);
    tint *= 1. - vec3(.19, .34, .31) * (grill * (.5 + .5 * skin) + freckles * seed);
    shine = .13 * smoothstep(.93, .95, specular - .045 * skin) + .14 * pow(specular, 36.);
    shine += freckles * smoothstep(.72, .75, seed) * .23;
    rim *= .61;
  #elif defined(BLOUSE) || defined(LINEN) || defined(THREAD)
    float wrap = smoothstep(-.42, .85, key);
    float below = 1. - smoothstep(-.72, -.29, world.y);
    float undercut = 1. - smoothstep(-.72, -.678, world.y);
    float fall = 1. - smoothstep(-.18, .01, key);
    float fold = max(.52 * below + .44 * undercut, fall * .69);
    vec3 linen = mix(vec3(.933, .901, .966), vec3(1., .995, .998), wrap);
    tint = mix(linen, vec3(.867, .806, .88), fold);
    tint *= 1. - vec3(.096, .128, .106) * shadow;
    #ifdef LINEN
      tint *= vec3(.98, .943, .965);
    #endif
    rim *= .17;
    edge *= .17;
  #elif defined(INK) || defined(LAPEL)
    float wrap = smoothstep(-.66, .94, key);
    float seam = smoothstep(-.47, -.39, world.y);
    float bright = smoothstep(.08, .175, key) * seam;
    tint = mix(vec3(.709, .666, .817), vec3(1.08, 1.06, 1.11), wrap);
    tint *= .78 + .22 * bright;
    tint *= 1. - .24 * shadow;
    shine = .036 * pow(specular, 5.);
    edge *= .61;
    rim *= .34;
  #elif defined(GOLD)
    tint = mix(vec3(.892, .739, .73), vec3(1., 1.043, 1.16), direct);
    shine = .18 * smoothstep(.42, .47, key) + .35 * pow(specular, 13.);
    edge *= .51;
  #elif defined(GLAZE)
    shine = .28 * smoothstep(.38, .4, key) + .52 * pow(specular, 9.);
    tint += .17;
  #else
    shine = .07 * pow(specular, 14.);
    tint *= .946 + .083 * smoothstep(-.72, .93, key);
    rim *= .58;
  #endif

  c *= tint;
  c += shine * vec3(1., 1., .77);
  c += vec3(.28, .44, .69) * rim * max(0., -world.x);
  c += beam * (.49 * edge + rim * .68 * max(0., windowLight));
  c += vec3(.031, .009, .065) * (1. - direct);
  gl_FragColor = vec4(c, 1.);
}
