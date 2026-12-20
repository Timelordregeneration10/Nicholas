varying vec2 screen;
uniform vec2 viewport;
uniform vec2 cell;
uniform sampler2D sheet;
uniform sampler2D letters;
uniform vec2 interval;
uniform float drop;
uniform bool paper;

// Timing follows the four strokes in the same coordinate system as kila.svg.
float grade(vec2 p) {
  float x = p.x;
  float y = p.y;
  if (x < 350.) {
    if (x < 82. && y < 245. - x * .45) {
      return .01 + x * .0014 + y * .00017;
    }
    return .03 + .20 * abs(y - 184.) / 184. + .07 * (x - 80.) / 250.;
  }
  if (x < 465.) {
    return .07 + .33 * (360. - y) / 360. + .04 * (x - 365.) / 83.;
  }
  if (x < 753.) {
    return y < 282. && x < 565.
      ? .12 + .38 * y / 282.
      : .41 + .35 * (x - 481.) / 270. + .06 * (360. - y) / 77.;
  }
  if (x > 877. && x < 1030. && y > 210. && y <= 286.) {
    return .55 + .32 * (x - 877.) / 153.;
  }
  return x < 958. ? .27 + .47 * (360. - y) / 360. : .50 + .49 * y / 360.;
}

float wordmark() {
  const vec2 size = vec2(1160., 360.);
  vec2 extent = vec2(.8, .8 * viewport.x / viewport.y * size.y / size.x);
  vec2 p = (screen - vec2(.5, .5 - drop * .1)) / extent + .5;
  float at = grade(size * vec2(p.x, 1. - p.y));
  float inside = step(0., min(p.x, p.y)) * step(max(p.x, p.y), 1.);
  return inside * step(interval.x, at) * step(at, interval.y) * texture2D(letters, p).a;
}

float pattern() {
  const vec2 size = vec2(220., 124.);
  vec2 cover = viewport / size;
  vec2 p = (screen - .5) * cover / max(cover.x, cover.y) + .5;
  vec2 texel = cell + size * vec2(p.x, 1. - p.y);
  return texture2D(sheet, vec2(texel.x, 2048. - texel.y) / 2048.).a;
}

void main() {
  float logo = wordmark();
  if (paper) {
    gl_FragColor = vec4(vec3(mix(pattern(), 1., logo)), 1.);
  } else {
    gl_FragColor = vec4(1., 1., 1., logo);
  }
}
