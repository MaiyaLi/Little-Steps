/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';
import { TownEnvironmentType } from '../types/game';
import {
  createCoconutPalm,
  createTropicalShadeTree,
  createPlumeriaTree,
  createBambooCluster,
  createProvincialHouseModel,
  createSariSariStoreModel,
  createYardFenceSegment,
  materials,
} from './proceduralModels';
import {
  getGroundHeightAt,
  TOWN_SHADE_TREES,
  TOWN_PERIMETER_TREES,
  TOWN_BOUNDARY_ROCKS,
  TOWN_BOUNDARY_SHRUBS,
} from './collisionSystem';

export interface TownStaticBuildOptions {
  townEnvironment: TownEnvironmentType;
  terrainSegments: number;
  maxBackgroundTrees: number;
  crownFadeEnabled: boolean;
}

export interface TownStaticBuildResult {
  group: THREE.Group;
  treeCrowns: THREE.Mesh[];
}

export function buildTownStaticLayer(options: TownStaticBuildOptions): TownStaticBuildResult {
  const { townEnvironment, terrainSegments, maxBackgroundTrees, crownFadeEnabled } = options;
  const group = new THREE.Group();
  group.name = 'town_static_layer';
  const treeCrowns: THREE.Mesh[] = [];

  // 1. CONTINUOUS COUNTRYSIDE TERRAIN & NATURAL HORIZON HILLS
  const segs = Math.max(48, terrainSegments);
  const terrainGeo = new THREE.PlaneGeometry(240, 240, segs, segs);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    posAttr.setY(i, getGroundHeightAt(vx, vz));
  }
  terrainGeo.computeVertexNormals();

  const envGrassColor =
    townEnvironment === 'forest'
      ? 0x6e9c60
      : townEnvironment === 'lake'
      ? 0x76a978
      : townEnvironment === 'mountain'
      ? 0x7c9f75
      : 0x7eb063;
  const terrainMat = new THREE.MeshStandardMaterial({
    color: envGrassColor,
    roughness: 0.9,
    metalness: 0.02,
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.position.y = 0;
  terrain.receiveShadow = true;
  group.add(terrain);

  // Soft Continuous Distant Countryside Hills (shared unit SphereGeometry)
  const distantHorizonHills = [
    { x: -34, z: -38, rx: 28, rz: 16, h: 5.5, color: 0x629057 },
    { x: 0, z: -44, rx: 32, rz: 18, h: 6.2, color: 0x6b985f },
    { x: 34, z: -38, rx: 28, rz: 16, h: 5.8, color: 0x6e9c64 },
    { x: 46, z: -8, rx: 18, rz: 26, h: 5.0, color: 0x68945d },
    { x: 44, z: 24, rx: 18, rz: 26, h: 5.2, color: 0x739f68 },
    { x: 26, z: 44, rx: 28, rz: 16, h: 5.4, color: 0x6e9c64 },
    { x: -6, z: 46, rx: 30, rz: 18, h: 5.0, color: 0x629057 },
    { x: -36, z: 36, rx: 26, rz: 16, h: 4.8, color: 0x68945d },
    { x: -46, z: 6, rx: 18, rz: 28, h: 5.0, color: 0x739f68 },
    { x: -44, z: -22, rx: 18, rz: 24, h: 5.4, color: 0x68945d },
  ];
  const sharedHillGeo = new THREE.SphereGeometry(1.0, 14, 10);
  const hillMatByColor = new Map<number, THREE.MeshStandardMaterial>();
  distantHorizonHills.forEach((dh) => {
    let mat = hillMatByColor.get(dh.color);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color: dh.color,
        roughness: 0.96,
        metalness: 0.01,
      });
      hillMatByColor.set(dh.color, mat);
    }
    const dHill = new THREE.Mesh(sharedHillGeo, mat);
    dHill.scale.set(dh.rx, dh.h, dh.rz);
    dHill.position.set(
      dh.x,
      Math.max(0.5, getGroundHeightAt(dh.x, dh.z) * 0.35 + dh.h * 0.22),
      dh.z
    );
    group.add(dHill);
  });

  // Distant Irregular Tree Line (InstancedMesh groves wrapping expanded outer hills)
  const treeCount = Math.max(24, maxBackgroundTrees);
  const bgTreeCoords: Array<{ x: number; z: number; s: number; shade: number }> = [];
  for (let idx = 0; idx < treeCount; idx++) {
    const ang = (idx / treeCount) * Math.PI * 2 + Math.sin(idx * 2.7) * 0.05;
    const ringBand = 1.15 + (idx % 3) * 0.16 + Math.abs(Math.sin(idx * 1.9)) * 0.14;
    const rx = 13.4 * ringBand * (1.0 + 0.04 * Math.cos(ang * 2.0));
    const rz = 10.6 * ringBand * (1.0 + 0.04 * Math.sin(ang * 3.0));
    const tx = 0.4 + Math.cos(ang) * rx;
    const tz = 0.35 + Math.sin(ang) * rz;
    if (Math.abs(tz - 3.3) < 1.25 && Math.abs(tx) > 10.5 && Math.abs(tx) < 20.0) {
      continue;
    }
    bgTreeCoords.push({
      x: tx,
      z: tz,
      s: 0.85 + ((idx * 37) % 10) * 0.055,
      shade: idx % 3,
    });
  }

  if (bgTreeCoords.length > 0) {
    const bgTrunkGeo = new THREE.CylinderGeometry(0.11, 0.16, 1.35, 6);
    const bgCrownGeo = new THREE.DodecahedronGeometry(0.92, 1);
    const bgTrunkInst = new THREE.InstancedMesh(bgTrunkGeo, materials.woodDark, bgTreeCoords.length);
    const bgCrownMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.01,
    });
    const bgCrownInst = new THREE.InstancedMesh(bgCrownGeo, bgCrownMat, bgTreeCoords.length);
    const dummy = new THREE.Object3D();
    const greenTints = [
      new THREE.Color(0x55844a),
      new THREE.Color(0x639456),
      new THREE.Color(0x4d7944),
    ];

    bgTreeCoords.forEach((bt, idx) => {
      const gy = getGroundHeightAt(bt.x, bt.z);
      dummy.position.set(bt.x, gy + 0.65 * bt.s, bt.z);
      dummy.rotation.set(0, (idx * 1.3) % Math.PI, 0);
      dummy.scale.set(bt.s, bt.s, bt.s);
      dummy.updateMatrix();
      bgTrunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(bt.x, gy + 1.55 * bt.s, bt.z);
      dummy.scale.set(bt.s * 1.15, bt.s * 0.92, bt.s * 1.15);
      dummy.updateMatrix();
      bgCrownInst.setMatrixAt(idx, dummy.matrix);
      bgCrownInst.setColorAt(idx, greenTints[bt.shade]);
    });
    bgTrunkInst.instanceMatrix.needsUpdate = true;
    bgCrownInst.instanceMatrix.needsUpdate = true;
    if (bgCrownInst.instanceColor) bgCrownInst.instanceColor.needsUpdate = true;
    bgTrunkInst.computeBoundingSphere();
    bgCrownInst.computeBoundingSphere();
    group.add(bgTrunkInst, bgCrownInst);
  }

  // 2. SIMPLE NARROW ACCESS ROAD & CAFÉ FRONT WALKWAY
  const roadGroup = new THREE.Group();
  roadGroup.name = 'barangay_access_road';

  const mainShoulder = new THREE.Mesh(
    new THREE.BoxGeometry(24.4, 0.016, 1.54),
    materials.roadShoulder
  );
  mainShoulder.position.set(0.4, 0.008, 2.85);
  mainShoulder.receiveShadow = true;
  roadGroup.add(mainShoulder);

  const mainRoad = new THREE.Mesh(
    new THREE.BoxGeometry(24.4, 0.026, 1.18),
    materials.roadConcrete
  );
  mainRoad.position.set(0.4, 0.013, 2.85);
  mainRoad.receiveShadow = true;
  roadGroup.add(mainRoad);

  const roadBendGeo = new THREE.BoxGeometry(9.0, 0.07, 1.16);
  const westRoadBend = new THREE.Mesh(roadBendGeo, materials.roadConcrete);
  westRoadBend.position.set(-15.6, 0.025, 3.45);
  westRoadBend.rotation.y = 0.14;
  westRoadBend.receiveShadow = true;
  roadGroup.add(westRoadBend);

  const eastRoadBend = new THREE.Mesh(roadBendGeo, materials.roadConcrete);
  eastRoadBend.position.set(16.4, 0.025, 3.45);
  eastRoadBend.rotation.y = -0.14;
  eastRoadBend.receiveShadow = true;
  roadGroup.add(eastRoadBend);

  group.add(roadGroup);

  const cafeWalkway = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.024, 3.55),
    materials.stonePath
  );
  cafeWalkway.position.set(4.025, 0.012, 0.55);
  cafeWalkway.receiveShadow = true;
  group.add(cafeWalkway);

  const cafePatioPad = new THREE.Mesh(
    new THREE.BoxGeometry(3.3, 0.028, 1.28),
    materials.roadConcrete
  );
  cafePatioPad.position.set(4.025, 0.014, -1.05);
  cafePatioPad.receiveShadow = true;
  group.add(cafePatioPad);

  const planterBoxGeo = new THREE.BoxGeometry(0.5, 0.2, 0.3);
  const planterBushGeo = new THREE.DodecahedronGeometry(0.2, 0);
  const planterBloomGeo = new THREE.SphereGeometry(0.06, 6, 6);
  [
    [2.32, -0.58],
    [5.72, -0.58],
  ].forEach(([px, pz]) => {
    const planter = new THREE.Group();
    planter.position.set(px, 0, pz);
    const box = new THREE.Mesh(planterBoxGeo, materials.terracotta);
    box.position.y = 0.1;
    box.castShadow = true;
    planter.add(box);
    const bush = new THREE.Mesh(planterBushGeo, materials.tropicalCanopy);
    bush.position.y = 0.28;
    bush.scale.set(1.15, 0.75, 0.9);
    planter.add(bush);
    const bloom = new THREE.Mesh(planterBloomGeo, materials.flowerPink);
    bloom.position.set(0.08, 0.37, 0.05);
    planter.add(bloom);
    group.add(planter);
  });

  // 3. SMALL NEIGHBORHOOD SARI-SARI STORE & TWO MODEST HOUSES
  const sariSariStore = createSariSariStoreModel();
  sariSariStore.position.set(-1.15, 0.0, 4.45);
  sariSariStore.rotation.y = Math.PI;
  group.add(sariSariStore);

  const sariApron = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.024, 0.68),
    materials.roadConcrete
  );
  sariApron.position.set(-1.15, 0.012, 3.6);
  sariApron.receiveShadow = true;
  group.add(sariApron);

  const house1 = createProvincialHouseModel('cream_terracotta');
  house1.position.set(4.4, 0.0, 4.85);
  house1.rotation.y = Math.PI;
  group.add(house1);

  const house1Fence = createYardFenceSegment(2.85, true);
  house1Fence.position.set(4.4, 0.0, 3.5);
  group.add(house1Fence);

  const house1Walk = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.024, 0.72),
    materials.roadConcrete
  );
  house1Walk.position.set(4.4, 0.012, 3.64);
  house1Walk.receiveShadow = true;
  group.add(house1Walk);

  const house2 = createProvincialHouseModel('mint_green');
  house2.position.set(-2.35, 0.0, -2.85);
  group.add(house2);

  const house2Fence = createYardFenceSegment(2.85, true);
  house2Fence.position.set(-2.35, 0.0, -1.48);
  group.add(house2Fence);

  const house2Walk = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.024, 0.56),
    materials.roadConcrete
  );
  house2Walk.position.set(-2.35, 0.012, -1.52);
  house2Walk.receiveShadow = true;
  group.add(house2Walk);

  // 4. SYNCED NATURAL TREES, HILLSIDE SHRUBS & ROCK OUTCROPS
  [...TOWN_SHADE_TREES, ...TOWN_PERIMETER_TREES].forEach((fc) => {
    let treeMesh: THREE.Group;
    if (fc.type === 'coconut') {
      treeMesh = createCoconutPalm(fc.scale, fc.leanAngle ?? 0.1, fc.leanDir ?? 0);
    } else if (fc.type === 'mango') {
      treeMesh = createTropicalShadeTree(fc.scale, 'mango');
    } else if (fc.type === 'acacia') {
      treeMesh = createTropicalShadeTree(fc.scale, 'acacia');
    } else if (fc.type === 'plumeria') {
      treeMesh = createPlumeriaTree(fc.scale);
    } else {
      treeMesh = createBambooCluster(fc.scale);
    }
    const gy = getGroundHeightAt(fc.x, fc.z);
    treeMesh.position.set(fc.x, gy, fc.z);
    treeMesh.rotation.y = (fc.x * 13 + fc.z * 7) % (Math.PI * 2);

    if (crownFadeEnabled) {
      // Clone materials per-tree so fading a blocking tree never mutates shared materials
      const treeClonedMats = new Map<THREE.Material, THREE.Material>();
      treeMesh.traverse((node) => {
        if (node.userData?.isTreeCrown && (node as THREE.Mesh).isMesh) {
          const mesh = node as THREE.Mesh;
          if (!Array.isArray(mesh.material) && mesh.material) {
            let cloned = treeClonedMats.get(mesh.material);
            if (!cloned) {
              cloned = mesh.material.clone();
              treeClonedMats.set(mesh.material, cloned);
            }
            mesh.material = cloned;
            treeCrowns.push(mesh);
          }
        }
      });
    }

    group.add(treeMesh);
  });

  TOWN_BOUNDARY_SHRUBS.forEach(({ x: hx, z: hz, radius: rad }) => {
    const shrubGroup = new THREE.Group();
    const bush = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rad * 0.95, 1),
      materials.tropicalCanopy
    );
    bush.position.y = rad * 0.72;
    bush.scale.set(1.2, 0.85, 1.2);
    shrubGroup.add(bush);
    const bloom = new THREE.Mesh(
      new THREE.SphereGeometry(rad * 0.16, 6, 6),
      materials.hibiscusRed
    );
    bloom.position.set(rad * 0.4, rad * 1.0, rad * 0.3);
    shrubGroup.add(bloom);
    shrubGroup.position.set(hx, getGroundHeightAt(hx, hz), hz);
    group.add(shrubGroup);
  });

  TOWN_BOUNDARY_ROCKS.forEach(({ x: rx, z: rz, radius: rad, height: h }) => {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), materials.stoneDark);
    rock.scale.set(1.18, h / rad, 1.1);
    const rgy = getGroundHeightAt(rx, rz);
    rock.position.set(rx, rgy + h * 0.42, rz);
    rock.rotation.set((rx * 7) % 1, (rz * 11) % 1, 0);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  });

  return { group, treeCrowns };
}
