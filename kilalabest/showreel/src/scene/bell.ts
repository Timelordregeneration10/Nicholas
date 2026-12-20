// The source bell occupies y = 0.67..1.026. Its rim is the pivot for the
// breathing motion. A delayed wave continues down the individual filaments.
export const jellyVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform vec3 uPointer;
  varying float vWake;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vec3 p = position;
    float beat = 2.58 * uTime + uPhase;
    float pulse = sin(beat) + 0.18 * sin(2.0 * beat);
    float depth = max(0.0, 0.67 - p.y);
    float mantle = smoothstep(0.56, 0.72, p.y);
    float radius = length(p.xz);
    float skirt = smoothstep(0.11, 0.42, radius);
    float ripple = sin(p.x * 10.0 + p.z * 7.0 + beat);
    float squeeze = 1.0 - 0.13 * pulse * skirt * mantle;
    p.xz *= squeeze;
    p.y = p.y - 0.848 + 0.092 * pulse * mantle * (0.43 - skirt);
    p.y += 0.026 * ripple * skirt * mantle;

    float trail = depth * 0.57;
    float lag = beat * 0.69 - 2.4 * trail;
    float strand = position.x * 14.0 + position.z * 12.0;
    p.y -= 0.52 * depth;
    p.x += trail * (0.16 * sin(lag) + 0.046 * cos(strand + lag * 1.3));
    p.z += trail * (0.10 * cos(lag) + 0.055 * sin(strand - lag * 1.2));

    vec3 n = normal;
    n.xz /= squeeze;
    n.y /= 1.0 + 0.52 * (1.0 - mantle);
    n.xz += 0.17 * pulse * skirt * mantle * n.y * position.xz;
    vNormal = normalMatrix * n;
    vLocal = position;
    vUv = vec2(uv.x, 1.0 - uv.y);
    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);

    // Compare against the pointer ray at each fish's actual depth. The bell
    // moves as a unit, while only nearby portions of a filament ripple.
    vec2 ray = uPointer.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
    vec3 center = modelViewMatrix[3].xyz;
    vec2 away = center.xy + center.z * ray;
    float avoid = uPointer.z * exp(-1.94 * dot(away, away));
    viewPosition.xy += vec2(0.34, 0.22) * away * avoid * (1.0 - 0.64 * trail);
    vec2 delta = viewPosition.xy + viewPosition.z * ray;
    vWake = uPointer.z * exp(-4.9 * dot(delta, delta));
    viewPosition.x += trail * vWake * (0.07 * sin(lag * 2.7 + strand) + delta.x * 0.18);
    vEye = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`

export const jellyFragment = /* glsl */ `
  uniform sampler2D uMatcap;
  uniform sampler2D uNormalMap;
  uniform vec3 uTint;
  uniform float uTime;
  uniform float uPhase;
  uniform float uOpacity;
  varying float vWake;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vec3 eye = normalize(vEye);
    vec2 bumps = texture2D(uNormalMap, vUv).xy * 2.0 - 1.0;
    vec3 normalView = normalize(normalize(vNormal) + vec3(bumps * 0.18, 0.0));
    float grazing = 1.0 - clamp(dot(normalView, eye), 0.0, 1.0);
    float fresnel = pow(grazing, 3.4);
    float beat = uTime * 2.58 + uPhase;

    // Rotate the reflected caustics about the view direction.
    vec3 right = normalize(vec3(eye.z, 0.0, -eye.x));
    vec3 up = cross(eye, right);
    vec2 projected = vec2(dot(right, normalView), dot(up, normalView));
    float turn = 0.36 * sin(beat * 0.53) + uPhase;
    float c = cos(turn), s = sin(turn);
    vec2 coord = mat2(c, s, -s, c) * projected * 0.49 + 0.5;
    vec3 reflection = texture2D(uMatcap, coord).rgb;
    float shine = dot(reflection, vec3(0.21, 0.72, 0.07));
    vec3 spectral = mix(vec3(shine), reflection, 0.33) * uTint;
    float light = 0.68 + 0.36 * sin(beat * 0.63 + 0.13);

    float rim = (0.10 * grazing + fresnel) * light;
    vec3 cap = vec3(0.026, 0.041, 0.077)
      + uTint * (0.074 + 0.31 * grazing * grazing)
      + rim * (0.46 + spectral * 1.98)
      + vWake * uTint * (0.034 + 0.24 * grazing * grazing + 0.26 * fresnel);

    // The crinkled underside reflects much more sharply than the bell.
    float lip = 1.0 - smoothstep(0.014, 0.072, abs(vLocal.y - 0.719));
    float underneath = smoothstep(0.15, 0.93, -normalView.y);
    cap += lip * light * (0.14 + underneath * 0.67) * spectral * (0.15 + 1.05 * shine);

    float filament = vLocal.x * 83.0 + vLocal.z * 51.0;
    float fleck = pow(max(0.0, cos(98.0 * vLocal.y + beat + filament)), 14.0);
    float pulse = 0.5 + 0.5 * sin(9.0 * vLocal.y + 1.8 * beat + filament);
    vec3 trail = uTint * (0.11 + 0.25 * pulse) + spectral * (0.4 + 1.3 * fleck);
    trail += vWake * uTint * (0.1 + 0.27 * pulse);
    float fade = smoothstep(-1.14, -0.68, vLocal.y);
    float strength = fade * (0.28 + 0.32 * pulse + fleck * 0.59);
    float bell = smoothstep(0.61, 0.705, vLocal.y);
    float opacity = mix(strength, 0.82 + 0.18 * grazing, bell);
    gl_FragColor = vec4(mix(trail, cap, bell), uOpacity * opacity);
  }
`
