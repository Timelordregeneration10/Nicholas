varying vec2 screen;
uniform sampler2D imprint;
uniform vec2 viewport;

void main() {
  // Resample the low resolution alpha field at a soft mip level. Thresholding
  // after filtering joins the small bars without rounding the final white logo.
  vec2 sum = vec2(0.0);
  for (int row = 0; row < 5; row++) {
    for (int col = 0; col < 5; col++) {
      vec2 tap = vec2(float(col), float(row)) * 4.0 - 10.0;
      float w = exp(-dot(tap, tap) / 50.0);
      sum += w * vec2(textureLod(imprint, screen + tap / viewport, 1.5).r, 1.0);
    }
  }
  float field = sum.x / sum.y;
  float aa = max(0.0001, length(vec2(dFdx(field), dFdy(field))) * 0.7071);
  gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.4 - aa, 0.4 + aa, field));
}
