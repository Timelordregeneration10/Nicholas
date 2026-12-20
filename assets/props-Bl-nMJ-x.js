import"./three-renderer-DZ3uzyXu.js";import{G as p}from"./index-CkSDpXKD.js";import{e as f,cx as m,an as s,ak as v,D as h,av as u,bs as x}from"./three-core--PMpluNW.js";const y=`varying vec3 face, point, eye;
uniform float uTime, uLight;
uniform vec3 uTint;

void main() {
  vec3 e = normalize(eye);
  vec3 n = normalize(face) * (gl_FrontFacing ? 1. : -1.);
  vec3 r = reflect(-e, n);
  float grazing = clamp(1. - abs(dot(e, n)), 0., 1.);
  float edge = grazing * grazing;
  float strip = pow(max(0., 1. - abs(r.x + .62 - .15 * r.y)), 22.);
  strip += .7 * pow(max(0., 1. - abs(r.x - .76 + .05 * r.y)), 28.);
  float glint = pow(max(0., dot(r, normalize(vec3(-.5, .72, .5)))), 18.);
  float gleam = .5 + .5 * sin(dot(r, vec3(2.9, 6.7, -2.)) + .53 * uTime);
  vec3 white = vec3(.98, 1., 1.);
  vec3 color;
  float alpha = 1.;
  #ifdef GLASS
    float wall = smoothstep(.055, .065, length(point.xz));
    float pool = 1. - smoothstep(.04, .05, point.y);
    float star = exp(-length(vec2(point.x, point.y - .086)) * 29.);
    float caustic = pow(.5 + .5 * sin(77. * r.y + 12. * r.x + uTime), 5.);
    vec3 sky = mix(vec3(.055, .101, .36), vec3(.37, .65, .98), gleam);
    color = mix(sky, vec3(.042, .093, .355), .78 * wall);
    color += uTint * (edge + star * .46 + pool * (.56 + caustic * .4));
    color += white * (1.65 * glint + strip * .8 + edge * .68);
    alpha = min(1., .34 + .55 * edge + .23 * pool + strip * .59 + glint);
  #elif defined(SAPPHIRE)
    // The reflected and internally refracted rays sample two different
    // bands of sky, so adjacent cuts flash at different viewing angles.
    vec3 b = refract(-e, n, .57);
    float flash = pow(.5 + .5 * cos(dot(b, vec3(19., 8., 4.)) + .7 * uTime), 3.);
    color = mix(vec3(.035, .05, .255), uTint, .21 + .7 * gleam);
    color += vec3(.26, .05, .52) * (1. - gleam);
    color += white * (flash * .63 + .67 * edge + .85 * strip + glint);
    color += uTint * uLight * .32;
  #elif defined(LIGHT)
    color = white;
  #else
    #ifdef SILVER
      vec3 shade = vec3(.135, .265, .68);
      vec3 highlight = vec3(.74, .92, 1.);
    #else
      vec3 shade = vec3(.56, .184, .05);
      vec3 highlight = vec3(1., .825, .464);
    #endif
    color = mix(shade, highlight, .33 + .64 * gleam);
    color += (strip + glint + edge) * .76;
  #endif
  gl_FragColor = vec4(color, alpha);
}
`,w=`varying vec2 vUv;
uniform float uTime, uLight;
uniform vec3 uTint;

void main() {
  vec2 p = (vUv - .5) * 2.;
  float d = length(p);
  float f = .9 + .1 * sin(3.1 * uTime);
  float crosslight = exp(-abs(p.x) * 130. - abs(p.y) * 7.);
  crosslight += exp(-abs(p.y) * 155. - abs(p.x) * 9.);
  float mist = exp(-d * 4.9) + .11 * exp(-d * 2.5);
  vec3 c = uTint * mist + vec3(.8, .94, 1.) * crosslight;
  gl_FragColor = vec4(c * f * uLight, 1. - smoothstep(.7, .99, d));
}
`,T=`
  varying vec3 face, point, eye;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    point = position;
    face = normalMatrix * normal;
    eye = -p.xyz;
    gl_Position = projectionMatrix * p;
  }
`;async function z(g){const{scene:n}=await new p().loadAsync(g),o={value:0},i={value:new f(.19,.63,1)},r={value:0},l=new m,c={uTime:r,uLight:o,uTint:i};n.traverse(e=>{if(!(e instanceof s))return;const a=e.name==="Glass",d=e.name==="Sapphire";e.material=new v({defines:{[e.name.toUpperCase()]:1},uniforms:c,vertexShader:T,fragmentShader:y,side:h,depthWrite:!a,transparent:a}),e.material.forceSinglePass=!0,e.renderOrder=a?7:d?3:4});const t=new s(new u(1,1),new v({uniforms:c,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 centre = modelViewMatrix[3];
        centre.xy += position.xy * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * centre;
      }
    `,fragmentShader:w,blending:x,transparent:!0,depthWrite:!1}));return t.renderOrder=8,l.add(n,t),{group:l,model:n,halo:t,light:o,hue:i.value,clock:r}}export{z as l};
