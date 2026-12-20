#include <common>
#include <skinning_pars_vertex>

uniform vec2 uView;
uniform float uPen;
uniform mat4 uLightMatrix;
varying vec2 vUv;
varying vec3 vRest;
varying vec3 vNormal;
varying vec3 vPoint;
varying vec4 vShadow;

void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>

  vRest = position;
  vNormal = normalize(normalMatrix * objectNormal);
  vUv = uv;
  vec4 point = modelViewMatrix * vec4(transformed, 1.);
  vPoint = point.xyz;
  gl_Position = projectionMatrix * point;
  #ifdef OUTLINE
    vec2 edge = vNormal.xy / max(length(vNormal.xy), .34);
    float pixels = uPen * clamp(.0026 * uView.y / -point.z, .52, 4.);
    #if defined(FINGER)
      pixels *= .4 + .6 * smoothstep(.1, .3, 1. - uv.y);
    #elif defined(HAIR)
      pixels *= .56 + .44 * smoothstep(0., .052, uv.y);
    #endif
    gl_Position.xy += edge * pixels * 2. * gl_Position.w / uView;
    gl_Position.z += projectionMatrix[3].z * .00061 / point.z;
  #else
    vShadow = uLightMatrix * modelMatrix * vec4(transformed, 1.);
  #endif
}
