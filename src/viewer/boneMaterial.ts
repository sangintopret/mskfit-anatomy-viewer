import * as THREE from 'three';

export const BONE_COLOR = '#B7A17E';

// Procedural 3D material, not a scan or copied texture. The original OBJ/GLB
// positions are in millimetres, so the grain follows each mesh in every view.
// No UV unwrap, new assets, network fetches or geometry changes are required.
const noiseSource = `
varying vec3 mskBonePosition;
float mskHash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float mskNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(mskHash(i), mskHash(i + vec3(1,0,0)), f.x),
                 mix(mskHash(i + vec3(0,1,0)), mskHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(mskHash(i + vec3(0,0,1)), mskHash(i + vec3(1,0,1)), f.x),
                 mix(mskHash(i + vec3(0,1,1)), mskHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;

export function createBoneMaterial(): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({color:BONE_COLOR, roughness:0.88, metalness:0, side:THREE.DoubleSide});
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 mskBonePosition;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nmskBonePosition = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\n' + noiseSource)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float mskMottle = mskNoise(mskBonePosition * 0.085);
        float mskGrain = mskNoise(mskBonePosition * 0.95);
        // Fade fine detail when projected smaller than a pixel to limit shimmer.
        float mskFootprint = max(length(dFdx(mskBonePosition)), length(dFdy(mskBonePosition)));
        float mskDetail = 1.0 - smoothstep(0.65, 2.5, mskFootprint);
        float mskPores = smoothstep(0.68, 0.92, mskGrain) * mskDetail;
        float mskTone = mix(0.67, 1.09, mskMottle) * (1.0 - 0.32 * mskPores);
        diffuseColor.rgb *= mskTone * mix(1.0, mix(0.89,1.1,mskGrain),mskDetail);
        float mskHeight = (mskMottle - 0.5) * 0.00032 + (mskGrain - 0.5) * 0.00010 * mskDetail;
      `)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        // Small virtual surface relief in view-space metres, not geometry.
        vec3 mskDx = dFdx(-vViewPosition);
        vec3 mskDy = dFdy(-vViewPosition);
        vec3 mskR1 = cross(mskDy, normal);
        vec3 mskR2 = cross(normal, mskDx);
        float mskDet = dot(mskDx, mskR1) * faceDirection;
        vec2 mskHeightGradient = vec2(dFdx(mskHeight), dFdy(mskHeight));
        if (abs(mskDet) > 1e-14) {
          vec3 mskGrad = sign(mskDet) * (mskHeightGradient.x * mskR1 + mskHeightGradient.y * mskR2);
          normal = normalize(abs(mskDet) * normal - mskGrad);
        }
      `);
  };
  material.customProgramCacheKey = () => 'msk-bone-procedural-v1';
  return material;
}
