import {
  Mesh, OrthographicCamera, PlaneGeometry, ShaderMaterial, Vector2, WebGLRenderTarget,
  type Camera, type Scene, type WebGLRenderer,
} from 'three'

// While the focus moves past the book, composite the out-of-focus figure
// behind it. Once sharp, both meshes share depth so the fingers can overlap.
export function createFocus(renderer: WebGLRenderer, view: Vector2) {
  const target = new WebGLRenderTarget(1, 1, { samples: 2 })
  const overlay = new OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const uniforms = {
    source: { value: target.texture }, view: { value: view }, focus: { value: 0 },
  }
  const plane = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false,
    vertexShader: `
      varying vec2 screen;
      void main() {
        screen = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D source;
      uniform float focus;
      uniform vec2 view;
      varying vec2 screen;
      void main() {
        vec2 scale = .028 * (1. - focus) * view.y / view;
        vec4 color = texture2D(source, screen);
        for (int i = 1; i <= 24; ++i) {
          float a = float(i) * 2.399963;
          vec2 disk = vec2(cos(a), sin(a)) * sqrt(float(i) / 24.);
          color += texture2D(source, screen + disk * scale);
        }
        color /= 25.;
        color.rgb += vec3(.31, .17, .04) * color.a * (1. - focus);
        gl_FragColor = color * focus;
      }
    `,
  }))

  function prepareBlur(scene: Scene, camera: Camera) {
    const initial = renderer.getRenderTarget()
    renderer.setRenderTarget(target)
    try {
      return renderer.compileAsync(scene, camera)
    } finally {
      renderer.setRenderTarget(initial)
    }
  }

  async function prepare(scene: Scene, camera: Camera) {
    // The blurred reveal uses a linear render target. Compile this variant
    // as well as the sharp pass before the first page starts to turn.
    await Promise.all([prepareBlur(scene, camera), renderer.compileAsync(plane, overlay)])
    await renderer.compileAsync(scene, camera)
  }

  function render(scene: Scene, camera: Camera, focus: number) {
    if (focus === 1) {
      renderer.render(scene, camera)
      return
    }
    target.setSize(view.x, view.y)
    renderer.setRenderTarget(target)
    renderer.clear()
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    uniforms.focus.value = focus
    renderer.render(plane, overlay)
  }
  return { render, prepare }
}
