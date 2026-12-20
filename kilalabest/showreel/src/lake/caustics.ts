import {
  AdditiveBlending, Camera, DoubleSide, Mesh, MirroredRepeatWrapping, PlaneGeometry, ShaderMaterial, Vector2,
  WebGLRenderTarget, type WebGLRenderer,
} from 'three'

// Trace a regular bundle of rays through a wavy interface. Light concentrates
// where the refracted triangles shrink, and overlapping folds add their energy.
export function createCaustics() {
  const target = new WebGLRenderTarget(1, 1, { depthBuffer: false })
  target.texture.wrapS = target.texture.wrapT = MirroredRepeatWrapping
  const camera = new Camera()
  const uniforms = {
    time: { value: 0 },
    aspect: { value: 1 },
    resolution: { value: new Vector2() },
  }
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    blending: AdditiveBlending,
    side: DoubleSide,
    depthTest: false,
    depthWrite: false,
    forceSinglePass: true,
    vertexShader: `
      varying vec2 incident;
      uniform float time, aspect;
      uniform vec2 resolution;
      vec2 deflect(vec2 p, vec2 wave, float speed, float amplitude) {
        float phase = dot(wave, p) + speed * time;
        return wave * sin(phase) * amplitude / dot(wave, wave);
      }
      void main() {
        vec2 ratio = vec2(aspect, 1.);
        vec2 p = position.xy * (ratio + .32);
        incident = p / ratio * resolution;
        vec2 offset = deflect(p, vec2(14., 8.), .42, .74)
          + deflect(p, vec2(8., -21.), .66, .77)
          + deflect(p, vec2(35., 15.), -.64, .54)
          + deflect(p, vec2(21., 36.), .81, .48)
          + deflect(p, vec2(-38., 33.), -.76, .35)
          + deflect(p, vec2(64., -24.), 1.12, .29)
          + deflect(p, vec2(37., 77.), -.93, .26);
        gl_Position = vec4((p + offset) / ratio * 2., 0., 1.);
      }
    `,
    fragmentShader: `
      varying vec2 incident;
      void main() {
        vec2 dx = dFdx(incident);
        vec2 dy = dFdy(incident);
        float energy = abs(dx.x * dy.y - dx.y * dy.x);
        gl_FragColor = vec4(vec3(min(.66, energy * .119)), 1.);
      }
    `,
  })
  const mesh = new Mesh(new PlaneGeometry(1, 1, 192, 144), material)
  mesh.frustumCulled = false
  function draw(renderer: WebGLRenderer, time: number, aspect: number) {
    const height = Math.round(Math.min(570, 900 / aspect))
    const width = Math.round(height * aspect)
    target.setSize(width, height)
    uniforms.resolution.value.set(width, height)
    uniforms.aspect.value = aspect
    uniforms.time.value = time
    renderer.setRenderTarget(target)
    renderer.render(mesh, camera)
  }
  return { draw, map: target.texture }
}
