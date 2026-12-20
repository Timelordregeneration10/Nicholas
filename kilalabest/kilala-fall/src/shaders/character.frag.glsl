uniform vec3 uColor;
uniform vec3 uLight;
uniform sampler2D uPrint;
uniform vec3 uEdge;
uniform float uNight;
uniform vec2 uView;
uniform vec2 uGuide;
uniform float uGlow;
uniform float uUpdraft;
uniform highp sampler2DShadow uDepth;

varying vec2 vUv;
varying vec3 vRest;
varying vec3 vNormal;
varying vec3 vPoint;
varying vec4 vShadow;

float castShadow(float key) {
  vec3 p = vShadow.xyz * .5 + .5;
  if (max(abs(p.x - .5), abs(p.y - .5)) > .495 || key < .01) {
    return 0.;
  }
  // Bias sloping surfaces more than front-facing cloth. Each lookup
  // interpolates the four depth comparisons around the projected point.
  p.z -= .00058 + .00061 / max(.08, key);
  #ifdef FACE
    vec3 d = vec3(.56 / vec2(textureSize(uDepth, 0)), 0.);
    float lit = .25 * (texture(uDepth, p - d) + texture(uDepth, p + d)
      + texture(uDepth, p + vec3(d.x, -d.y, 0.)) + texture(uDepth, p + vec3(-d.x, d.y, 0.)));
  #else
    float lit = texture(uDepth, p);
  #endif
  return (1. - lit) * smoothstep(.04, .24, key);
}

#ifdef FACE
uniform sampler2D uIris;
uniform vec4 uGaze;
uniform vec2 uIrisSize;
uniform float uTime;

vec3 features(out float eye) {
  vec4 face = texture2D(uPrint, vUv);
  vec2 px = vUv * 256.;
  float center = px.x < 128. ? uGaze.x : uGaze.y;
  vec2 offset = px - vec2(center, uGaze.z);
  vec3 iris = texture2D(uIris, .5 + offset / uIrisSize).rgb;
  float shade = 1. - smoothstep(-10., -9., px.y - uGaze.w - .009 * offset.x * offset.x);
  iris *= 1. - vec3(.23, .21, .075) * shade;
  float fleck = 1. - smoothstep(.5, 3., length(offset - vec2(10.6, 9.)));
  iris += vec3(.31, .26, .16) * fleck * (.5 + .5 * sin(uTime * 2.));
  eye = 1. - face.a;
  return face.rgb + eye * iris;
}
#endif

void main() {
  #ifdef OUTLINE
    #if defined(HAIR)
      gl_FragColor = vec4(.365, .135, .161, 0.);
    #elif defined(FACE) || defined(SKIN) || defined(FINGER)
      gl_FragColor = vec4(.37, .113, .161, 0.);
    #else
      gl_FragColor = vec4(.13, .068, .145, 0.);
    #endif
    return;
  #endif

  vec3 normal = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
  vec3 view = normalize(-vPoint);
  float front = clamp(dot(normal, view), 0., 1.);
  float key = dot(normal, uLight);
  float shadow = castShadow(key);
  float direct = smoothstep(-.1, -.035, key) * (1. - shadow);
  float rim = pow(1. - front, 2.45);
  float skylight = dot(normal, normalize(vec3(1., .52, -.34)));
  float edge = smoothstep(.6, .67, skylight);
  float specular = max(0., dot(normal, normalize(view + uLight)));
  vec3 c = uColor;
  vec3 dusk = mix(vec3(.68, .62, .86), vec3(.54, .56, .84), uNight);
  vec3 tint = mix(dusk, vec3(.985, .954, 1.), .62 * direct + .38 * smoothstep(-.65, .56, key));
  float shine = 0.;

  #ifdef FACE
    float eye;
    c = features(eye);
    float chin = 1. - smoothstep(1.396, 1.432, vRest.y);
    float cheek = smoothstep(.063, .104, abs(vRest.x));
    float faceLight = mix(.78, 1., smoothstep(-.35, .61, key));
    tint = mix(vec3(.875, .638, .685), vec3(1., .99, .99), faceLight);
    tint *= 1. - (.11 * cheek + .07 * chin) * vec3(.26, 1., .84);
    float fringe = smoothstep(1.476, 1.506, vRest.y);
    tint *= 1. - vec3(.055, .169, .135) * shadow * fringe;
    tint = mix(tint, vec3(1.), .9 * eye);
    rim *= .09;
    edge *= .11;
  #elif defined(SKIN) || defined(FINGER) || defined(NAIL) || defined(CREASE)
    float bounce = smoothstep(-.4, .7, key);
    #ifdef SKIN
      float neck = smoothstep(1.266, 1.32, vRest.y) * (1. - smoothstep(.064, .095, abs(vRest.x)));
      float underChin = smoothstep(1.344, 1.358, vRest.y - 9. * vRest.x * vRest.x);
      direct = mix(direct, .94 - .89 * underChin, neck);
    #endif
    tint = mix(vec3(.945, .692, .692), vec3(1., .986, .965), direct * .74 + .26 * bounce);
    tint *= .96 + .04 * bounce;
    #ifdef SKIN
      float hem = smoothstep(.63, .793, vRest.y) * (1. - smoothstep(.84, .94, vRest.y));
      hem *= 1. - smoothstep(.15, .174, abs(vRest.x));
      float knee = .37 * (1. - smoothstep(.0, .06, abs(vRest.y - .461))) * smoothstep(0., .04, vRest.z);
      tint *= 1. - max(hem, knee) * vec3(.028, .106, .093);
    #elif defined(FINGER)
      tint *= 1. - vec3(.008, .067, .042) * smoothstep(.48, .86, 1. - vUv.y);
    #elif defined(NAIL)
      shine = .11 * smoothstep(.74, .8, specular);
    #endif
    rim *= .17;
    edge *= .16;
  #elif defined(HAIR)
    vec3 mm = vRest * 1000.;
    float x = mm.x;
    float y = mm.y;
    // The contour loft uses the same angle round each cross-section.
    // These coordinates let the cel shapes follow a moving, curved lock.
    float u = .5 + .5 * sin(6.2831853 * vUv.x);
    float v = 1. - vUv.y;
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
      // The cap wraps across the centre back. Its colour must agree on
      // both sides of the UV seam as the head turns away from the lens.
      float rear = 1. - smoothstep(-71., -15., mm.z);
      float hairline = 1510. - .006 * x * x;
      float underlayer = 1. - smoothstep(hairline - 3., hairline + 3., y);
      float tip = (1. - smoothstep(1450., 1520., y)) * smoothstep(.48, .53, 1. - u);
      cel = mix(.64 * tip, .76 * underlayer, rear);
    #endif
    float litSide = smoothstep(-.58, .71, key);
    float underside = 1. - smoothstep(1416., 1580., y);
    float fold = (1. - smoothstep(-.37, -.21, key)) * (1. - front * .55);
    float shade = max(cel, max(fold * .8, .6 * shadow * smoothstep(-.08, .58, key)));
    vec3 lightHair = uColor * mix(vec3(.986, .866, .871), vec3(1., 1., 1.), litSide);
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
  #elif defined(GOLD)
    tint = mix(vec3(.892, .739, .73), vec3(1., 1.043, 1.16), direct);
    shine = .18 * smoothstep(.42, .47, key) + .35 * pow(specular, 13.);
    edge *= .51;
  #elif defined(PLAID)
    c = texture2D(uPrint, vUv).rgb;
    if (!gl_FrontFacing) {
      c = mix(c, vec3(.071, .102, .211), .83);
      rim *= .15;
      edge *= .15;
    }
    float seam = 1. - smoothstep(.001, .004, abs(vUv.y - .963));
    float valley = .5 - .5 * cos(18. * 6.2831853 * vUv.x);
    tint *= .9 + .13 * smoothstep(.04, .61, vUv.y) - .21 * pow(valley, 3.) * vUv.y;
    c += .064 * seam;
  #elif defined(SHOE) || defined(SOLE)
    tint = mix(vec3(.69, .45, .63), vec3(1., .94, .96), direct);
    #ifdef SHOE
      shine = .092 * smoothstep(.935, .97, specular) + .12 * pow(specular, 36.);
    #endif
    edge *= .46;
    rim *= .38;
  #elif defined(STOCKING)
    tint = mix(vec3(.825, .755, .92), vec3(1., .975, .968), direct);
    tint *= .95 + .05 * smoothstep(-.65, .56, key);
    edge *= .21;
    rim *= .2;
  #elif defined(BLOUSE) || defined(LINEN) || defined(THREAD)
    float wrap = smoothstep(-.42, .85, key);
    float below = 1. - smoothstep(-.72, -.29, normal.y);
    float undercut = 1. - smoothstep(-.72, -.678, normal.y);
    float fold = max(.52 * below + .44 * undercut, .69 * (1. - smoothstep(-.18, .01, key)));
    vec3 linen = mix(vec3(.933, .901, .966), vec3(1., .995, .998), wrap);
    tint = mix(linen, vec3(.867, .806, .88), fold);
    tint *= 1. - vec3(.096, .128, .106) * shadow;
    rim *= .17;
    edge *= .17;
  #elif defined(INK) || defined(LAPEL) || defined(SEAM)
    float wrap = smoothstep(-.66, .94, key);
    float bright = smoothstep(.08, .175, key) * smoothstep(-.47, -.39, normal.y);
    tint = mix(vec3(.709, .666, .817), vec3(1.08, 1.06, 1.11), wrap);
    tint *= (.78 + .22 * bright) * (1. - .24 * shadow);
    shine = .036 * pow(specular, 5.);
    edge *= .61;
    rim *= .34;
  #else
    shine = .07 * pow(specular, 12.);
    rim *= .58;
  #endif

  vec3 base = c * tint + shine * vec3(1., 1., .81);
  base += vec3(.24, .41, .65) * max(0., -normal.x) * rim;
  base += uEdge * (.33 * edge + rim * (.4 + .37 * max(0., skylight)));
  base += vec3(.023, .012, .052) * (.52 + .48 * uNight) * (1. - direct);
  vec2 wing = (vec2(uGuide.x, 1. - uGuide.y) * uView - gl_FragCoord.xy) / uView.y;
  vec3 fromWing = normalize(vec3(wing, .054));
  float amber = exp(-14. * length(wing)) * (.45 + max(0., dot(normal, fromWing))) * uGlow;
  base += vec3(.65, .37, .095) * amber;
  // Rose-gold light from the moving petals catches the shoes and hem.
  float bounceLight = uUpdraft * (1. - smoothstep(.21, 1.18, vRest.y));
  base += vec3(.36, .19, .09) * bounceLight * (max(0., -normal.y) + .63 * rim);
  // Opaque pass: reserve the alpha channel as a holdout for post effects.
  gl_FragColor = vec4(base, 0.);
}
