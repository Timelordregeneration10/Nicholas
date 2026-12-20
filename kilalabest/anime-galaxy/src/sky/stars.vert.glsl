attribute vec3 tint;
attribute vec4 info;
attribute float enabled;
uniform float pixelRatio;
uniform float zoom;
uniform float time;
uniform float spread;
uniform float hoverId;
uniform float selectedId;
varying vec3 vTint;
varying vec4 vParams;
varying vec4 vFlags;

void main() {
  float index = float(gl_VertexID);
  float picked = float(index == selectedId);
  float hot = max(float(index == hoverId), picked);
  float intensity = info.x;
  // Interference between two independent rhythms avoids a uniform pulse.
  float a = fract(info.z * 83.17);
  float b = fract(info.z * 149.43);
  float pulse = 0.66 * sin(time * (1.85 + 2.6 * a) + info.z * 31.0)
              + 0.34 * sin(time * (5.2 + 3.3 * b) + info.z * 71.0);
  // A brief glint occurs once per 5–11 seconds, offset per media ID.
  float cycle = fract(time * (0.09 + 0.11 * b) + info.z * 37.0) - 0.5;
  float glint = exp(-cycle * cycle * 990.0) * (0.21 + 0.79 * smoothstep(0.46, 0.68, intensity));
  glint *= mix(0.50, 1.0, smoothstep(0.22, 1.0, spread));
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float depth = clamp(5.2 / -mv.z, 0.74, 1.32);
  float scale = info.y * depth * pow(zoom, 0.35) * mix(0.64, 1.0, spread);
  float halo = 10.0 + 25.0 * intensity * intensity + 2.0 * pulse + 16.0 * hot + 16.0 * glint;
  float extent = max(halo, info.w * 14.0) * scale;
  extent *= 1.0 + 0.72 * step(0.99, intensity) + 0.45 * picked;
  vTint = tint;
  vParams = vec4(extent, intensity, pulse, scale);
  vFlags = vec4(hot, info.w, picked, glint);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = 2.0 * extent * pixelRatio;
  if (enabled < 0.5) {
    gl_Position = vec4(3.0, 0.0, 0.0, 1.0);
    gl_PointSize = 1.0;
  }
}
