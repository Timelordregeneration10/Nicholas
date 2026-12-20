varying vec2 vUv;
varying vec4 vColor;
varying float vFocus;

void main() {
  vec2 p = 2. * vUv - 1.;
  float opacity = vColor.a;
  vec3 color = vColor.rgb;
  #if defined(STARS) || defined(POLLEN)
    float dist = dot(p, p);
    float spike = pow(max(0., 1. - sqrt(abs(p.x * p.y)) * 3.2), 3.);
    float radiance = exp(-6. * dist) + 1.5 * exp(-39. * dist);
    if (vFocus > .89) {
      radiance = exp(-23. * dist) + 1.17 * spike * (1. - smoothstep(.37, 1., length(p)));
    }
    opacity *= radiance;
  #elif defined(STREAKS)
    opacity *= (1. - vUv.x) * smoothstep(0., .044, vUv.x) * (1. - abs(p.y));
  #elif defined(WISP)
    float veil = exp(-5. * p.y * p.y);
    float thread = exp(-224. * p.y * p.y);
    opacity *= .27 * veil + .82 * thread;
  #else
    float blur = vFocus * vFocus;
    float notch = .219 * exp(-20. * p.x * p.x) * smoothstep(.42, .92, p.y);
    float radius = length(p) + notch;
    opacity *= 1. - smoothstep(.84 - .55 * blur, 1., radius);
    color += vec3(.36, .24, .22) * smoothstep(.53, .97, radius);
    color += vec3(.081, .165, .097) * (p.y + .24 * sin(p.x * 4.));
    color += .089 * exp(-18. * abs(p.x)) * (1. - blur);
  #endif
  gl_FragColor = vec4(color, opacity);
}
