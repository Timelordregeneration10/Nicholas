varying vec2 vUv;
varying float vHeight;
varying vec4 vLook;
uniform sampler2D uArt;
uniform float uTime;

vec3 tint(float color) {
  if (color < .5) return vec3(.74, .884, 1.22);
  if (color < 1.5) return vec3(1.18, .57, .96);
  if (color < 2.5) return vec3(1.25, 1.01, .45);
  return vec3(.72, 1.1, .9);
}

void main() {
  if (vHeight < -.0001 || vLook.w < .01) discard;
  #ifdef RINGS
    vec2 p = vUv - .5;
    float radius = length(p);
    float a = atan(p.y, p.x);
    float wave = sin(77. * radius - uTime * 2. + vLook.z + .21 * sin(a * 7.));
    float line = pow(max(wave, 0.), 5.) * (1. - smoothstep(.18, .47, radius));
    float shadow = .52 * (1. - smoothstep(.03, .207, radius));
    line *= .135 + .104 * sin(a * 4. + uTime);
    vec3 color = mix(vec3(.008, .018, .062), vec3(.42, .69, 1.), line / (shadow + line + .001));
    gl_FragColor = vec4(color, vLook.w * (shadow + line));
  #else
    vec4 texel = texture2D(uArt, vUv, vLook.y * 2.29 - .69);
    if (texel.a < .02) discard;
    #ifdef BLOOMS
      float pulse = .5 + .5 * sin(vLook.z + uTime * 1.6);
      texel.rgb *= vec3(.94, .88, 1.04) * (.89 + .16 * pulse);
      texel.rgb += vec3(.008, .038, .127);
      texel.rgb *= .74 + .26 * smoothstep(.0, .006, vHeight);
    #else
      texel.rgb = (texel.rgb * 1.14 + .016) * tint(vLook.x);
      texel.a = smoothstep(.03, .83, texel.a);
    #endif
    gl_FragColor = vec4(texel.rgb, texel.a * vLook.w);
  #endif
}
