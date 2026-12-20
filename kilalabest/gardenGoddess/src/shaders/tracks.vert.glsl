attribute vec4 band;
uniform vec2 uView;
uniform vec4 uFrom;
uniform vec4 uTo;
uniform vec4 uFace;
uniform float uProgress;
uniform float uTime;
varying vec4 vColor;
varying vec2 vUv;
varying float vGlyph;

const float tau = 6.2831853;
const vec3 gold = vec3(1., .724, .35);
const vec3 mint = vec3(.51, 1., .91);
const vec3 pearl = vec3(.727, .848, 1.);

mat2 rotate(float angle) {
  return mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
}

// The five parallel lines open out from the strings in the same gust.
// Offset perpendicular to the curve so the spacing survives the turns.
vec3 gust(float t, float aspect, float scale) {
  float u = 8.21 * t - .74 * uTime;
  float rise = smoothstep(.086, .52, t);
  float width = aspect > 1. ? .54 * aspect - uFrom.x + .11 : -.59 * aspect - uFrom.x;
  float angle = t * 6.6;
  vec2 p = vec2(width * t, .043 * sin(angle) - .417 * rise + .13 * t * t);
  p.y += .075 * sin(u) * sin(t * 2.9);
  p.x += .053 * sin(u + 1.95) * sin(t * 2.9);
  p.y *= (aspect > 1. ? 1. : .67) * scale;
  return vec3(p, .72 + .24 * cos(u));
}

// Rotating meridians of the astrolabe. The crossing on the far side
// drops behind the globe when it passes through the golden frame.
vec3 orbit(float ring, float t, float scale) {
  float angle = t * tau;
  float axis = ring * 1.25 - .74 + .19 * sin(.52 * uTime + ring);
  float radius = scale * (.103 + .011 * ring);
  float tilt = .29 + .126 * sin(.7 * uTime + ring * .76);
  vec3 v = vec3(cos(angle), sin(angle), 0.);
  v.yz = rotate(1.57 - tilt) * v.yz;
  v.xy = rotate(axis) * v.xy;
  v.xy *= radius * (1. + .061 * v.z);
  float cover = 1. - smoothstep(.061, .084, length(v.xy) / scale);
  v.z = (.72 + .28 * v.z) * (1. - cover * step(v.z, 0.));
  return v;
}

vec3 curve(bool music, float ring, float t, float aspect, float scale) {
  if (music) return gust(t, aspect, scale);
  return orbit(ring, t, scale);
}

void main() {
  float aspect = uView.x / uView.y;
  float scale = uFace.z / .12;
  bool music = uFrom.w < 1.5;
  float ring = mod(float(gl_InstanceID), music ? 5. : 3.);
  float t = uv.x;
  float time = uTime + 27. * uProgress;
  vUv = position.xy * 2.;
  vGlyph = 0.;
  #ifdef BEADS
    float speed = music ? .235 : (.111 - .019 * ring);
    t = fract(band.x + time * speed);
  #endif

  vec3 point = curve(music, ring, t, aspect, scale);
  vec2 tangent = normalize(curve(music, ring, t + .001, aspect, scale).xy - point.xy);
  vec2 normal = vec2(-tangent.y, tangent.x);
  vec2 p = uFrom.xy + point.xy;
  vec3 tint = music ? mix(mint, gold, mod(ring, 2.)) : mix(gold, pearl, .46 * ring);
  float a = smoothstep(.55, .93, uFrom.z) * (1. - smoothstep(.24, .97, uTo.z));
  float beat = .5 + .5 * sin(tau * (t * 3. - time * 1.2));
  if (music) {
    p += normal * (ring - 2.) * scale * .009 * smoothstep(.02, .22, t);
    a *= smoothstep(.0, .14, t) * (1. - smoothstep(.74, .953, t));
  }

  #ifdef BEADS
    float size = (.013 + .036 * band.w) * scale;
    if (music && gl_InstanceID < 8) {
      // Eight plucked notes drift off the staff.
      vGlyph = 1.;
      size = .064 * scale;
      vUv = rotate(.2 * sin(time + 12. * band.x)) * vUv;
      tint = vec3(1., .94, .62);
      a *= 1.76;
    } else if (!music && gl_InstanceID < 3) {
      size = .073 * scale;
      vGlyph = 2.;
    } else {
      p += (.015 * band.z - .0075) * normal;
      a *= .21 + .48 * beat;
    }
    p += position.xy * size;
  #else
    float width = max(2. / uView.y, .0039 * scale);
    p += normal * width * vUv.y;
    a *= music ? .59 + beat * .63 : .62 + beat * .35;
  #endif
  a *= smoothstep(.75, 1.1, distance(p, uFace.xy) / uFace.z);
  vColor = vec4(tint, a * point.z);
  gl_Position = vec4(2. * p / vec2(aspect, 1.), .1, 1.);
}
