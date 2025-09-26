import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { Object3DNode } from "@react-three/fiber";

// allow glb/png
declare module "*.glb";
declare module "*.png";

declare module "meshline" {
  export class MeshLineGeometry extends THREE.BufferGeometry {
    constructor();
    setPoints(points: THREE.Vector3[]): void;
  }

  export class MeshLineMaterial extends THREE.Material {
    constructor(parameters?: any);
  }
}

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: Object3DNode<MeshLineGeometry, typeof MeshLineGeometry>;
    meshLineMaterial: Object3DNode<MeshLineMaterial, typeof MeshLineMaterial>;
  }
}
