varying vec2 screen;

void main() {
  screen = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
