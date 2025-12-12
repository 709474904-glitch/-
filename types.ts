import * as THREE from 'three';

export enum TreeMorphState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface DualPosition {
  scatter: [number, number, number];
  tree: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number; // Unique animation speed/weight
}

export interface FoliageUniforms {
  uTime: { value: number };
  uMorphFactor: { value: number };
  uColorPrimary: { value: THREE.Color };
  uColorSecondary: { value: THREE.Color };
}