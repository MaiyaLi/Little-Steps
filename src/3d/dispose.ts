/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';

const TEXTURE_KEYS = [
  'map',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'alphaMap',
  'aoMap',
  'bumpMap',
  'emissiveMap',
  'lightMap',
  'envMap',
] as const;

export function collectMaterialSet(materialRecord: Record<string, THREE.Material>): Set<THREE.Material> {
  return new Set(Object.values(materialRecord));
}

function disposeSingleMaterial(
  mat: THREE.Material,
  protectedMaterials?: Set<THREE.Material>
): void {
  if (protectedMaterials && protectedMaterials.has(mat)) {
    return;
  }

  const anyMat = mat as unknown as Record<string, unknown>;
  for (const key of TEXTURE_KEYS) {
    const tex = anyMat[key];
    if (tex && typeof (tex as THREE.Texture).dispose === 'function') {
      (tex as THREE.Texture).dispose();
    }
  }
  mat.dispose();
}

export function disposeObject3D(
  root: THREE.Object3D | null | undefined,
  protectedMaterials?: Set<THREE.Material>
): void {
  if (!root) return;

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && typeof mesh.geometry.dispose === 'function') {
      mesh.geometry.dispose();
    }
    const mat = (mesh as unknown as { material?: THREE.Material | THREE.Material[] }).material;
    if (Array.isArray(mat)) {
      for (let i = 0; i < mat.length; i++) {
        if (mat[i]) disposeSingleMaterial(mat[i], protectedMaterials);
      }
    } else if (mat && typeof mat.dispose === 'function') {
      disposeSingleMaterial(mat, protectedMaterials);
    }
  });
}
