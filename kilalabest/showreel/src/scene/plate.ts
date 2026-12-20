// The film surface is subdivided so the centre can approach the camera
// before the corners. The gesture starts and ends on the undeformed plane.
export const vertexShader = /* glsl */ `
  uniform mat3 orientation;
  uniform vec2 frame, center, viewport, anchor;
  uniform float strength, focalLength;
  varying vec2 texCoord;
  varying float curve;

  void main() {
    texCoord = uv;
    vec2 radial = (uv - anchor) * vec2(frame.x / frame.y, 1.);
    float bowl = exp(-3.2 * dot(radial, radial));
    float wave = sin(uv.x * 4.3 - 1.1) * cos(uv.y * 3.1);
    // Leave the silhouette on the original card plane. Refraction builds
    // inside the plate, avoiding a second offset edge over the glass lens.
    float inset = .5 - max(abs(position.x), abs(position.y));
    float flex = smoothstep(0., .17, inset);
    curve = strength * (bowl + wave * .13);
    vec3 surface = orientation * vec3(position.x * frame.x, -position.y * frame.y, 0.);
    surface.z += focalLength * (curve - .2 * strength) * .22 * flex;
    float depth = max(.25, 1. - surface.z / focalLength);
    vec2 clip = (surface.xy + center * depth) * vec2(2., -2.) / viewport;
    gl_Position = vec4(clip, 0., depth);
  }
`

export const fragmentShader = /* glsl */ `
  uniform sampler2D film, behind, grain;
  uniform vec2 resolution, hover;
  uniform float time, shine, focus;
  uniform vec2 anchor, crop;
  uniform float aspect, progress, strength, opacity;
  varying vec2 texCoord;
  varying float curve;

  vec3 sampleGlass(vec2 coord, vec2 split) {
    return vec3(texture2D(film, coord + split).r,
                texture2D(film, coord).g,
                texture2D(film, coord - split).b);
  }

  void main() {
    vec2 local = texCoord - .5;
    vec2 axis = vec2(aspect, 1.);
    vec2 edge = (abs(local) - .5) * axis;
    // Match the card's rounded corners and the cinema's cropped corners.
    vec2 corner = edge + .065;
    float rounded = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - .065;
    float bevel = max(max(edge.x, edge.y), (edge.x + edge.y + .06) * .7071);
    float sdf = mix(rounded, bevel, smoothstep(.15, .86, progress));
    float coverage = 1. - smoothstep(-max(.0001, fwidth(sdf)), 0., sdf);
    if (coverage < .001) {
      discard;
    }

    vec2 delta = (texCoord - anchor) * axis;
    float radius = length(delta);
    vec2 ray = delta / max(radius, .0001);
    float uneven = .6 * noise(ray * 3.) + .27 * noise(ray * 7.) + .13 * noise(ray * 16.);
    float front = progress * 1.87 - .17 + .19 * (uneven - .5) * strength;
    float reveal = smoothstep(-.24, .24, front - radius);
    float rim = 4. * reveal * (1. - reveal) * strength;

    // The advancing boundary acts as a lens. Limit the doubled image to a
    // narrow band, leaving the interior of the film readable throughout.
    vec2 bend = ray / axis * (.037 * rim + .019 * curve);
    vec2 split = (ray + vec2(.26, .08)) / axis * (.005 * rim + .0017 * strength);
    vec2 sheen = local - hover * .49;
    vec2 lens = texture2D(grain, .38 * texCoord + time * .005).rg - .5;
    float lip = 1. - smoothstep(.001, .025, abs(sdf));
    vec2 refractUV = gl_FragCoord.xy / resolution
      - (local * (.046 + lip * .078) + lens * .016);
    vec3 water = texture2D(behind, refractUV).rgb * .42;
    vec2 tap = vec2(.0023, .0016);
    water += texture2D(behind, refractUV + tap).rgb * .29;
    water += texture2D(behind, refractUV - tap).rgb * .29;
    vec2 from = .5 + (local / (1. + strength * .14 + .034 * shine) - bend) * crop;
    vec2 to = .5 + (local / (1. + strength * .08) - bend * .4) * crop;
    vec3 preview = sampleGlass(from, split + lip * local * .006);
    vec3 detail = sampleGlass(to, split * .46);
    float vignette = smoothstep(.23, .83, length(local * vec2(.89, 1.)));
    float shadow = 1. - smoothstep(.1, .68, texCoord.y);
    preview *= (.59 + .21 * focus + .045 * shine) * (1. - .43 * shadow - .22 * vignette);
    preview += vec3(.016, .026, .052) + water * (.17 + .45 * lip);
    float glare = pow(max(0., 1. - length(sheen)), 2.) * shine;
    float streak = smoothstep(.26, .64, local.y - local.x * .63 + .23 * hover.x);
    preview += vec3(.09, .13, .175) * (glare + streak * .46);
    // Reflections on the rolled glass rim are sharpest near the corners.
    float fillet = 1. - smoothstep(.0006, .0031, abs(sdf + .0035));
    float edgeLine = 1. - smoothstep(.0003, .002, abs(sdf + .0125));
    float arc = 3.3 * (local.y - local.x) + .55 * sin(.45 * time) + .82 * hover.y;
    vec3 spectrum = .64 + .34 * cos(vec3(2.1, .47, .08) + arc * 2.1);
    float reflection = .38 + .62 * pow(.5 + .5 * sin(arc * 2.4), 3.);
    preview += spectrum * reflection * (fillet * .79 + lip * .34 + edgeLine * .26);
    preview += .26 * vec3(.61, .83, 1.) * lip * glare;
    vec3 color = mix(preview, detail, reveal);
    color += (.09 * rim + .15 * strength * lip)
             * (.72 + .28 * cos(vec3(0., 2., 4.) + uneven * 8.));
    color *= 1. + rim * .22 - strength * .15 * smoothstep(.3, .72, radius);
    gl_FragColor = vec4(color, opacity * coverage);
  }
`
