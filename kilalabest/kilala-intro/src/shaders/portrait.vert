#include <common>
#include <skinning_pars_vertex>

uniform vec2 viewSize;
uniform mat4 sunProjection;
uniform float pen;
varying vec2 coord;
varying vec3 rest;
varying vec3 normalV;
varying vec3 pointV;
varying vec4 shadowCoord;

void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>

  coord = uv;
  rest = position;
  normalV = normalize(normalMatrix * objectNormal);
  vec4 p = modelViewMatrix * vec4(transformed, 1.);
  pointV = p.xyz;
  shadowCoord = sunProjection * modelMatrix * vec4(transformed, 1.);
  gl_Position = projectionMatrix * p;
  #ifdef OUTLINE
    vec2 direction = normalV.xy / max(length(normalV.xy), .25);
    float width = clamp(viewSize.y * .0026 / -p.z, .65, 5.5);
    #if defined(FINGER)
      width *= .4 + .6 * smoothstep(.1, .3, 1. - uv.y);
    #elif defined(HAIR)
      width *= .56 + .44 * smoothstep(0., .052, uv.y);
    #endif
    gl_Position.xy += pen * direction * width * 2. * gl_Position.w / viewSize;
    // Keep the ink just behind the surface in world space. A constant
    // clip-space bias would erase the strands as the camera pulls away.
    gl_Position.z += projectionMatrix[3].z * .00061 / p.z;
  #endif
}
