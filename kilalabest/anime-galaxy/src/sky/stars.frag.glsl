varying vec3 vTint;
varying vec4 vParams;
varying vec4 vFlags;
uniform float selectedId;

void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0 * vParams.x / vParams.w;
  float r2 = dot(p, p);
  float r = sqrt(r2);
  float l = vParams.y;
  float hot = vFlags.x;
  float pulse = vParams.z;
  float glint = vFlags.w;
  float flash = 0.95 + 0.53 * pulse + 0.83 * glint;
  float bright = smoothstep(0.51, 0.93, l);
  float radius = (0.55 + l * 1.54 + hot * 0.68) * (1.0 + 0.16 * pulse + 0.22 * glint);
  float body = 1.0 - smoothstep(radius * 0.47, radius * 1.27 + 0.32, r);
  float corona = exp(-r * 1.33 / radius) * 1.75;
  float reach = (13.0 + 136.0 * l * l + 105.0 * hot) * (1.0 + 0.24 * pulse + 0.55 * glint);
  float aura = exp(-r2 / reach) *
               (0.15 + 0.35 * bright + 0.19 * hot);
  vec3 tint = pow(vTint, vec3(1.52));
  vec3 color = (aura + corona) * tint * l * flash;
  color += body * mix(tint, vec3(1.0), 0.68) * (0.22 + 1.12 * l) * (1.0 + 0.31 * pulse + 0.38 * glint);
  if (bright + hot > 0.0) {
    vec2 line = abs(p);
    float beam = exp(-min(line.x, line.y) * 2.3 - r / (3.0 + 6.0 * bright + 11.0 * glint));
    float crossRay = exp(-abs(line.x - line.y) * 2.1 - r / (3.6 + 3.4 * glint));
    color += (1.04 * beam + crossRay * 0.55) * (tint + 0.36) *
             (bright * bright + hot * 0.74 + glint * 1.24) * flash;
  }
  if (l > 0.99 || vFlags.z > 0.5) {
    vec3 haloTint = mix(tint, vec3(1.0), 0.18);
    float streak = exp(-abs(p.y) * 1.75 - abs(p.x) * 0.035);
    float lens = exp(-r2 * 0.0011) * 0.12 + exp(-r2 * 0.012) * 0.30;
    color += haloTint * (streak * 0.83 + lens) * flash;
  }
  if (vFlags.y > 0.5) {
    vec2 axis = mat2(0.89, 0.456, -0.456, 0.89) * p;
    float ring = abs(length(axis * vec2(1.0, 2.06)) - 9.25);
    color += (1.0 - smoothstep(0.0, 1.15, ring)) * tint * 0.42;
  }
  color *= 1.0 - smoothstep(0.72, 1.0, length(gl_PointCoord - 0.5) * 2.0);
  if (selectedId >= 0.0 && vFlags.z < 0.5) {
    color *= 0.47;
  }
  gl_FragColor = vec4(color, 1.0);
}
