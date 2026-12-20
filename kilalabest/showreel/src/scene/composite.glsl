varying vec2 uv0;
uniform sampler2D source, glow;
uniform float sink, speed, immersion, clock, aspect, depth;

void main() {
  vec2 shift = vec2(-.35, .92) * .0016 * speed;
  // A moving meniscus separates the two cameras. The lake stays visible
  // above the crest, and the underwater light bends immediately below it.
  float cover = smoothstep(.06, .75, immersion);
  float phase = clock * .89 + immersion * 7.;
  float x = (uv0.x - .5) * aspect;
  float front = mix(-.14, 1.16, cover);
  float wave = .031 * sin(7. * x + phase) + .013 * sin(22. * x - phase);
  wave += .028 * (noise(vec2(x * 13., phase)) - .5);
  float crossing = front + wave - uv0.y;
  float rim = exp(-abs(crossing) * 52.);
  vec2 uv = uv0 + vec2(.009 * sin(x * 35. + phase), -.052) * rim;
  vec3 color = texture2D(source, uv).rgb;
  color.r = texture2D(source, uv + shift).r;
  color.b = texture2D(source, uv - shift).b;
  color += texture2D(glow, uv0).rgb * mix(.41, .32, sink);
  float left = 1. - smoothstep(.06, .26, uv0.x);
  float base = 1. - smoothstep(.03, .36, uv0.y);
  float hud = left * base + .75 * smoothstep(.67, 1., uv0.x) * base;
  hud += .68 * (1. - smoothstep(.013, .18, uv0.y));
  float edge = 1. - smoothstep(.02, .22, min(uv0.y, 1. - uv0.y));
  color *= 1. - mix(min(.64, .39 * hud), (.13 + .43 * left) * edge, sink);
  color += (hash(gl_FragCoord.xy) - .5) * mix(.029, .016, sink);
  // Backscatter wraps the chain and the silhouettes nearest the surface.
  float ceiling = exp(-max(0., 1. - uv0.y) * 13. - depth * .7);
  float sheen = .32 + .58 * noise(vec2(x * 37., phase));
  color += vec3(.33, .75, 1.) * ceiling * sheen * (1. - .64 * color);
  float topEdge = smoothstep(.826, .994, uv0.y) * smoothstep(.2, .47, abs(uv0.x - .5));
  color *= 1. - .5 * topEdge * smoothstep(.78, .99, immersion);
  if (immersion < .82) {
    float glint = caustic(vec2(x * 1.6, crossing * 5.), phase);
    float scatter = exp(-abs(crossing) * 4.1) * (1. - smoothstep(.55, .82, immersion));
    color += vec3(.043, .27, .49) * scatter;
    color += vec3(.56, .93, 1.) * (.63 + glint) * rim;
    color += vec3(.13, .49, .76) * exp(-abs(crossing) * 6.) * (.6 + glint);
    // Tiny bubbles trail the waterline at several depths.
    for (int i = 0; i < 3; i++) {
      float layer = float(i);
      vec2 grid = vec2(x, uv0.y - .12 * clock - cover * (.37 + .14 * layer));
      grid *= 10. + 9. * layer;
      float id = hash(floor(grid));
      vec2 cell = fract(grid) - .5 + .28 * sin(vec2(id * 85. + phase, id * 70.));
      float radius = length(cell);
      float ring = exp(-abs(radius - .096 * id) * 52.);
      color += vec3(.44, .86, 1.) * step(.78, id) * ring * (.36 + cell.y * 2.)
        * (1. - smoothstep(.46, .82, immersion));
    }
  }
  gl_FragColor = vec4(color, smoothstep(-.012, .016, crossing));
}
