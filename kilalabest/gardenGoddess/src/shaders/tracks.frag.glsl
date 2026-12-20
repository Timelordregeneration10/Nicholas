varying vec4 vColor;
varying vec2 vUv;
varying float vGlyph;

#ifdef BEADS
float note(vec2 p) {
  vec2 d = p + vec2(.17, .32);
  float head = length(vec2(d.x - d.y * .51, d.y * 1.35));
  float stem = max(abs(p.x - .042), abs(p.y - .154) - .468);
  float y = p.y - .266;
  float flag = max(abs(p.x - .29 + 1.9 * y * y), abs(y - .14) - .19);
  float distance = min(head - .21, min(stem, flag) - .038);
  return 1. - smoothstep(-.039, .04, distance);
}
#endif

void main() {
  #ifdef BEADS
    float radius = length(vUv);
    float halo = .73 * exp(-radius * 3.81);
    vec2 q = abs(vUv);
    float flare = exp(-34. * q.x - 3.7 * q.y) + exp(-4.1 * q.x - 34. * q.y);
    float light = halo + .75 * flare + exp(-radius * 16.) * 1.6;
    if (vGlyph > 1.5) {
      light += 1. - smoothstep(.097, .16, radius);
    } else if (vGlyph > .5) {
      light = halo + note(vUv) * 1.24;
    }
  #else
    float light = .26 * exp(-abs(vUv.y) * 2.71) + .9 * exp(-abs(vUv.y) * 6.9);
  #endif
  gl_FragColor = vec4(vColor.rgb, vColor.a * light);
}
