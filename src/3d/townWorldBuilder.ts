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

interface EnvPalette {
  grassColor: number;
  hillColors: [number, number, number];
  roadColor: number;
  shoulderColor: number;
  walkwayColor: number;
  rockColor: number;
  shrubColor: number;
  bloomColor: number;
  treeTints: [number, number, number];
}

function getEnvironmentPalette(env: TownEnvironmentType): EnvPalette {
  switch (env) {
    case 'forest':
      return {
        grassColor: 0x456f42,
        hillColors: [0x2d512e, 0x355b35, 0x264628],
        roadColor: 0x7b6852,
        shoulderColor: 0x566b46,
        walkwayColor: 0x6b6759,
        rockColor: 0x626b62,
        shrubColor: 0x335d36,
        bloomColor: 0xf4e38a,
        treeTints: [0x23492f, 0x2d5a3b, 0x1c3d26],
      };
    case 'lake':
      return {
        grassColor: 0x77b178,
        hillColors: [0x689f6d, 0x75ad79, 0x5c9164],
        roadColor: 0xdcc79c,
        shoulderColor: 0xc2ab7d,
        walkwayColor: 0xc9b489,
        rockColor: 0x8b867d,
        shrubColor: 0x4c9354,
        bloomColor: 0xff8da8,
        treeTints: [0x4c8e50, 0x5ca05b, 0x3d7c44],
      };
    case 'mountain':
      return {
        grassColor: 0x6d9172,
        hillColors: [0x5b6574, 0x4c5664, 0x687382],
        roadColor: 0x9aa3ae,
        shoulderColor: 0x76808c,
        walkwayColor: 0x8a939e,
        rockColor: 0x7a8490,
        shrubColor: 0x3c6958,
        bloomColor: 0x8e84e8,
        treeTints: [0x254d46, 0x2f5f56, 0x1d3f39],
      };
    case 'meadow':
    default:
      return {
        grassColor: 0x87c258,
        hillColors: [0x6fa84e, 0x7bb458, 0x649944],
        roadColor: 0xdccfb4,
        shoulderColor: 0xc8b898,
        walkwayColor: 0xd4c6aa,
        rockColor: 0x88837b,
        shrubColor: 0x4ea346,
        bloomColor: 0xf67aa4,
        treeTints: [0x5ca048, 0x6cb056, 0x4d8d3c],
      };
  }
}

/**
 * Computes whether a world point (vx, vz) belongs to the outer Lakeside basin.
 * Strictly stays outside the walkable clearing & East/West access road corridors.
 */
function getLakeBasinDepth(vx: number, vz: number): number {
  // Keep access roads & walkable town clearing dry
  if (Math.abs(vz - 2.85) < 2.6 && Math.abs(vx) > 9.0) return 0;
  if (vx > -15.4 && vx < 15.6 && vz > -12.2 && vz < 12.4) return 0;

  // North-West / South-East sparkling lake arcs wrapping the clearing
  const dSE = Math.hypot((vx - 20.5) / 16.0, (vz - 16.5) / 11.5);
  const dNE = Math.hypot((vx - 19.0) / 14.5, (vz + 16.5) / 11.0);
  const dS = Math.hypot((vx + 2.0) / 17.5, (vz - 18.5) / 9.5);
  const minD = Math.min(dSE, dNE, dS);
  if (minD >= 1.15) return 0;
  const t = Math.max(0, Math.min(1, (1.15 - minD) / 0.45));
  return t * 1.35;
}

/**
 * Creates a crisp 3-tiered conifer pine tree for Forest Haven & Mountain Village.
 */
function createPineTree(
  scale: number,
  foliageHex: number,
  snowDusted: boolean,
  crownFadeEnabled: boolean
): THREE.Group {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11 * scale, 0.18 * scale, 1.3 * scale, 7),
    materials.woodDark
  );
  trunk.position.y = 0.65 * scale;
  trunk.castShadow = true;
  tree.add(trunk);

  const foliageMat = new THREE.MeshStandardMaterial({
    color: foliageHex,
    roughness: 0.86,
    metalness: 0.02,
    transparent: crownFadeEnabled,
  });

  const tiers = [
    { r: 0.85, h: 1.15, y: 1.35 },
    { r: 0.66, h: 1.0, y: 2.05 },
    { r: 0.44, h: 0.82, y: 2.68 },
  ];
  tiers.forEach((tier, idx) => {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(tier.r * scale, tier.h * scale, 8),
      foliageMat
    );
    cone.position.y = tier.y * scale;
    cone.castShadow = true;
    cone.receiveShadow = true;
    cone.userData.isTreeCrown = true;
    tree.add(cone);

    if (snowDusted && idx >= 1) {
      const snowCap = new THREE.Mesh(
        new THREE.ConeGeometry(tier.r * scale * 0.62, tier.h * scale * 0.45, 8),
        new THREE.MeshStandardMaterial({
          color: 0xf1f6fc,
          roughness: 0.72,
          transparent: crownFadeEnabled,
        })
      );
      snowCap.position.y = (tier.y + tier.h * 0.28) * scale;
      snowCap.userData.isTreeCrown = true;
      tree.add(snowCap);
    }
  });

  return tree;
}

export function buildTownStaticLayer(options: TownStaticBuildOptions): TownStaticBuildResult {
  const { townEnvironment, terrainSegments, maxBackgroundTrees, crownFadeEnabled } = options;
  const group = new THREE.Group();
  group.name = 'town_static_layer';
  const treeCrowns: THREE.Mesh[] = [];
  const palette = getEnvironmentPalette(townEnvironment);

  // 1. CONTINUOUS COUNTRYSIDE TERRAIN
  const segs = Math.max(48, terrainSegments);
  const terrainGeo = new THREE.PlaneGeometry(240, 240, segs, segs);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;

  const isLake = townEnvironment === 'lake';
  const colorsAttr = isLake ? new Float32Array(posAttr.count * 3) : null;
  const grassColObj = new THREE.Color(palette.grassColor);
  const sandColObj = new THREE.Color(0xe6d29f);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    let vy = getGroundHeightAt(vx, vz);

    if (isLake && colorsAttr) {
      const lakeDip = getLakeBasinDepth(vx, vz);
      if (lakeDip > 0) {
        vy = Math.min(vy, 0.08) - lakeDip;
      }
      const sandBlend = lakeDip > 0 ? Math.min(1, lakeDip * 2.2) : 0;
      tmpCol.copy(grassColObj).lerp(sandColObj, sandBlend);
      colorsAttr[i * 3] = tmpCol.r;
      colorsAttr[i * 3 + 1] = tmpCol.g;
      colorsAttr[i * 3 + 2] = tmpCol.b;
    }

    posAttr.setY(i, vy);
  }
  terrainGeo.computeVertexNormals();
  if (colorsAttr) {
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colorsAttr, 3));
  }

  const terrainMat = new THREE.MeshStandardMaterial({
    color: isLake ? 0xffffff : palette.grassColor,
    vertexColors: isLake,
    roughness: 0.9,
    metalness: 0.02,
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.position.y = 0;
  terrain.receiveShadow = true;
  group.add(terrain);

  // 1B. HORIZON LANDMARKS (Distinct per Map!)
  if (townEnvironment === 'mountain') {
    // Towering Snow-Capped Alpine Mountain Peaks around the horizon
    const mountainPeaks = [
      { x: -38, z: -42, r: 16, h: 17.5, color: palette.hillColors[0] },
      { x: -12, z: -48, r: 19, h: 21.0, color: palette.hillColors[1] },
      { x: 18, z: -46, r: 18, h: 19.5, color: palette.hillColors[0] },
      { x: 42, z: -34, r: 16, h: 16.5, color: palette.hillColors[2] },
      { x: 48, z: 0, r: 17, h: 15.5, color: palette.hillColors[1] },
      { x: 40, z: 36, r: 16, h: 16.0, color: palette.hillColors[0] },
      { x: 12, z: 48, r: 18, h: 18.0, color: palette.hillColors[2] },
      { x: -20, z: 46, r: 17, h: 17.0, color: palette.hillColors[1] },
      { x: -46, z: 24, r: 16, h: 15.0, color: palette.hillColors[0] },
      { x: -48, z: -12, r: 18, h: 18.5, color: palette.hillColors[2] },
    ];
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xf2f6fc,
      roughness: 0.72,
      metalness: 0.02,
      flatShading: true,
    });
    const peakMats = new Map<number, THREE.MeshStandardMaterial>();
    mountainPeaks.forEach((pk, idx) => {
      let mat = peakMats.get(pk.color);
      if (!mat) {
        mat = new THREE.MeshStandardMaterial({
          color: pk.color,
          roughness: 0.92,
          metalness: 0.04,
          flatShading: true,
        });
        peakMats.set(pk.color, mat);
      }
      const peakGroup = new THREE.Group();
      const baseCone = new THREE.Mesh(new THREE.ConeGeometry(pk.r, pk.h, 6), mat);
      baseCone.position.y = pk.h * 0.5;
      baseCone.rotation.y = idx * 0.7;
      peakGroup.add(baseCone);

      const snowCap = new THREE.Mesh(
        new THREE.ConeGeometry(pk.r * 0.445, pk.h * 0.42, 6),
        snowMat
      );
      snowCap.position.y = pk.h * 0.805;
      snowCap.rotation.y = idx * 0.7;
      peakGroup.add(snowCap);

      peakGroup.position.set(pk.x, Math.max(0, getGroundHeightAt(pk.x, pk.z) * 0.3), pk.z);
      group.add(peakGroup);
    });
  } else {
    // Soft Continuous Distant Countryside Hills
    const distantHorizonHills = [
      { x: -34, z: -38, rx: 28, rz: 16, h: 5.5, color: palette.hillColors[0] },
      { x: 0, z: -44, rx: 32, rz: 18, h: 6.2, color: palette.hillColors[1] },
      { x: 34, z: -38, rx: 28, rz: 16, h: 5.8, color: palette.hillColors[2] },
      { x: 46, z: -8, rx: 18, rz: 26, h: 5.0, color: palette.hillColors[0] },
      { x: 44, z: 24, rx: 18, rz: 26, h: 5.2, color: palette.hillColors[2] },
      { x: 26, z: 44, rx: 28, rz: 16, h: 5.4, color: palette.hillColors[1] },
      { x: -6, z: 46, rx: 30, rz: 18, h: 5.0, color: palette.hillColors[0] },
      { x: -36, z: 36, rx: 26, rz: 16, h: 4.8, color: palette.hillColors[1] },
      { x: -46, z: 6, rx: 18, rz: 28, h: 5.0, color: palette.hillColors[2] },
      { x: -44, z: -22, rx: 18, rz: 24, h: 5.4, color: palette.hillColors[0] },
    ];
    const sharedHillGeo = new THREE.SphereGeometry(1.0, 14, 10);
    const hillMatByColor = new Map<number, THREE.MeshStandardMaterial>();
    distantHorizonHills.forEach((dh) => {
      if (isLake && getLakeBasinDepth(dh.x, dh.z) > 0.25) return;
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
  }

  // 1C. LAKESIDE RETREAT WATER PLANE, PIER, BOAT & LILY PADS
  if (isLake) {
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x35a4c8,
      roughness: 0.16,
      metalness: 0.18,
      transparent: true,
      opacity: 0.88,
    });
    const lakeWater = new THREE.Mesh(new THREE.PlaneGeometry(130, 130), waterMat);
    lakeWater.rotation.x = -Math.PI / 2;
    lakeWater.position.set(8, -0.14, 0);
    lakeWater.receiveShadow = true;
    group.add(lakeWater);

    // Wooden Pier extending over the South-East shoreline
    const pierGroup = new THREE.Group();
    pierGroup.position.set(14.6, 0.12, 11.4);
    pierGroup.rotation.y = -Math.PI * 0.22;
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x9f774d, roughness: 0.88 });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x6b4b2e, roughness: 0.9 });
    for (let p = 0; p < 8; p++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.38), deckMat);
      plank.position.set(0, 0.04, p * 0.44);
      plank.castShadow = true;
      plank.receiveShadow = true;
      pierGroup.add(plank);
    }
    [
      [-0.62, 0.4],
      [0.62, 0.4],
      [-0.62, 2.9],
      [0.62, 2.9],
    ].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.95, 7), postMat);
      post.position.set(px, -0.18, pz);
      post.castShadow = true;
      pierGroup.add(post);
    });
    group.add(pierGroup);

    // Cozy Moored Rowboat beside the pier
    const boatGroup = new THREE.Group();
    boatGroup.position.set(17.8, -0.06, 13.8);
    boatGroup.rotation.y = 0.55;
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.34, 2.15),
      new THREE.MeshStandardMaterial({ color: 0xc26e45, roughness: 0.82 })
    );
    hull.castShadow = true;
    boatGroup.add(hull);
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.28), deckMat);
    bench.position.set(0, 0.14, 0);
    boatGroup.add(bench);
    group.add(boatGroup);

    // Floating Lily Pads & Lotus Blooms
    const lilyMat = new THREE.MeshStandardMaterial({ color: 0x4ca254, roughness: 0.72 });
    const lotusMat = new THREE.MeshStandardMaterial({ color: 0xff9ec2, roughness: 0.5 });
    [
      [15.8, 15.2],
      [16.8, 16.0],
      [14.2, 16.4],
      [18.2, -13.5],
      [19.5, -14.8],
      [-2.5, 16.8],
      [-1.1, 17.4],
    ].forEach(([lx, lz], idx) => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.02, 10), lilyMat);
      pad.position.set(lx, -0.12, lz);
      group.add(pad);
      if (idx % 2 === 0) {
        const lotus = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 6), lotusMat);
        lotus.position.set(lx + 0.04, -0.06, lz);
        group.add(lotus);
      }
    });
  }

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
    if (isLake && getLakeBasinDepth(tx, tz) > 0.12) {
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
    const isConifer = townEnvironment === 'forest' || townEnvironment === 'mountain';
    const bgTrunkGeo = new THREE.CylinderGeometry(0.11, 0.16, 1.35, 6);
    const bgCrownGeo = isConifer
      ? new THREE.ConeGeometry(0.95, 2.25, 7)
      : new THREE.DodecahedronGeometry(0.92, 1);
    const bgTrunkInst = new THREE.InstancedMesh(bgTrunkGeo, materials.woodDark, bgTreeCoords.length);
    const bgCrownMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.01,
    });
    const bgCrownInst = new THREE.InstancedMesh(bgCrownGeo, bgCrownMat, bgTreeCoords.length);
    const dummy = new THREE.Object3D();
    const greenTints = palette.treeTints.map((hex) => new THREE.Color(hex));

    bgTreeCoords.forEach((bt, idx) => {
      const gy = getGroundHeightAt(bt.x, bt.z);
      dummy.position.set(bt.x, gy + 0.65 * bt.s, bt.z);
      dummy.rotation.set(0, (idx * 1.3) % Math.PI, 0);
      dummy.scale.set(bt.s, bt.s, bt.s);
      dummy.updateMatrix();
      bgTrunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(bt.x, gy + (isConifer ? 1.85 : 1.55) * bt.s, bt.z);
      dummy.scale.set(
        bt.s * (isConifer ? 1.05 : 1.15),
        bt.s * (isConifer ? 1.15 : 0.92),
        bt.s * (isConifer ? 1.05 : 1.15)
      );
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

  // 2. ACCESS ROAD & CAFÉ FRONT WALKWAY (Themed per Map!)
  const roadMat = new THREE.MeshStandardMaterial({ color: palette.roadColor, roughness: 0.88 });
  const shoulderMat = new THREE.MeshStandardMaterial({ color: palette.shoulderColor, roughness: 0.92 });
  const walkwayMat = new THREE.MeshStandardMaterial({ color: palette.walkwayColor, roughness: 0.85 });

  const roadGroup = new THREE.Group();
  roadGroup.name = 'barangay_access_road';

  const mainShoulder = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.016, 1.54), shoulderMat);
  mainShoulder.position.set(0.4, 0.008, 2.85);
  mainShoulder.receiveShadow = true;
  roadGroup.add(mainShoulder);

  const mainRoad = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.026, 1.18), roadMat);
  mainRoad.position.set(0.4, 0.013, 2.85);
  mainRoad.receiveShadow = true;
  roadGroup.add(mainRoad);

  const roadBendGeo = new THREE.BoxGeometry(9.0, 0.07, 1.16);
  const westRoadBend = new THREE.Mesh(roadBendGeo, roadMat);
  westRoadBend.position.set(-15.6, 0.025, 3.45);
  westRoadBend.rotation.y = 0.14;
  westRoadBend.receiveShadow = true;
  roadGroup.add(westRoadBend);

  const eastRoadBend = new THREE.Mesh(roadBendGeo, roadMat);
  eastRoadBend.position.set(16.4, 0.025, 3.45);
  eastRoadBend.rotation.y = -0.14;
  eastRoadBend.receiveShadow = true;
  roadGroup.add(eastRoadBend);

  group.add(roadGroup);

  const cafeWalkway = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.024, 3.55), walkwayMat);
  cafeWalkway.position.set(4.025, 0.012, 0.55);
  cafeWalkway.receiveShadow = true;
  group.add(cafeWalkway);

  const cafePatioPad = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.028, 1.28), roadMat);
  cafePatioPad.position.set(4.025, 0.014, -1.05);
  cafePatioPad.receiveShadow = true;
  group.add(cafePatioPad);

  const planterBoxGeo = new THREE.BoxGeometry(0.5, 0.2, 0.3);
  const planterBushGeo = new THREE.DodecahedronGeometry(0.2, 0);
  const planterBloomGeo = new THREE.SphereGeometry(0.06, 6, 6);
  const planterBushMat = new THREE.MeshStandardMaterial({ color: palette.shrubColor, roughness: 0.84 });
  const planterBloomMat = new THREE.MeshStandardMaterial({ color: palette.bloomColor, roughness: 0.55 });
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
    const bush = new THREE.Mesh(planterBushGeo, planterBushMat);
    bush.position.y = 0.28;
    bush.scale.set(1.15, 0.75, 0.9);
    planter.add(bush);
    const bloom = new THREE.Mesh(planterBloomGeo, planterBloomMat);
    bloom.position.set(0.08, 0.37, 0.05);
    planter.add(bloom);
    group.add(planter);
  });

  // 3. SMALL NEIGHBORHOOD SARI-SARI STORE & TWO MODEST HOUSES
  const sariSariStore = createSariSariStoreModel();
  sariSariStore.position.set(-1.15, 0.0, 4.45);
  sariSariStore.rotation.y = Math.PI;
  group.add(sariSariStore);

  const sariApron = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.024, 0.68), roadMat);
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

  const house1Walk = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.024, 0.72), roadMat);
  house1Walk.position.set(4.4, 0.012, 3.64);
  house1Walk.receiveShadow = true;
  group.add(house1Walk);

  const house2 = createProvincialHouseModel('mint_green');
  house2.position.set(-2.35, 0.0, -2.85);
  group.add(house2);

  const house2Fence = createYardFenceSegment(2.85, true);
  house2Fence.position.set(-2.35, 0.0, -1.48);
  group.add(house2Fence);

  const house2Walk = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.024, 0.56), roadMat);
  house2Walk.position.set(-2.35, 0.012, -1.52);
  house2Walk.receiveShadow = true;
  group.add(house2Walk);

  // 4. SYNCED NATURAL TREES, HILLSIDE SHRUBS & ROCK OUTCROPS (Themed per Map!)
  [...TOWN_SHADE_TREES, ...TOWN_PERIMETER_TREES].forEach((fc, idx) => {
    let treeMesh: THREE.Group;
    if (townEnvironment === 'forest') {
      treeMesh =
        fc.type === 'bamboo' && idx % 2 === 0
          ? createBambooCluster(fc.scale)
          : createPineTree(fc.scale, palette.treeTints[idx % 3], false, crownFadeEnabled);
    } else if (townEnvironment === 'mountain') {
      treeMesh = createPineTree(
        fc.scale,
        palette.treeTints[idx % 3],
        idx % 2 === 0,
        crownFadeEnabled
      );
    } else if (townEnvironment === 'lake') {
      if (fc.type === 'coconut' || idx % 3 !== 0) {
        treeMesh = createCoconutPalm(fc.scale, fc.leanAngle ?? 0.14, fc.leanDir ?? (idx % 6));
      } else {
        treeMesh = createPlumeriaTree(fc.scale);
      }
    } else {
      // meadow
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
    }

    const gy = getGroundHeightAt(fc.x, fc.z);
    treeMesh.position.set(fc.x, gy, fc.z);
    treeMesh.rotation.y = (fc.x * 13 + fc.z * 7) % (Math.PI * 2);

    if (crownFadeEnabled) {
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

  const shrubBushMat = new THREE.MeshStandardMaterial({ color: palette.shrubColor, roughness: 0.85 });
  const shrubBloomMat = new THREE.MeshStandardMaterial({ color: palette.bloomColor, roughness: 0.55 });
  TOWN_BOUNDARY_SHRUBS.forEach(({ x: hx, z: hz, radius: rad }) => {
    const shrubGroup = new THREE.Group();
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(rad * 0.95, 1), shrubBushMat);
    bush.position.y = rad * 0.72;
    bush.scale.set(1.2, 0.85, 1.2);
    shrubGroup.add(bush);
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(rad * 0.16, 6, 6), shrubBloomMat);
    bloom.position.set(rad * 0.4, rad * 1.0, rad * 0.3);
    shrubGroup.add(bloom);
    shrubGroup.position.set(hx, getGroundHeightAt(hx, hz), hz);
    group.add(shrubGroup);
  });

  const rockMat = new THREE.MeshStandardMaterial({
    color: palette.rockColor,
    roughness: 0.92,
    flatShading: townEnvironment === 'mountain',
  });
  TOWN_BOUNDARY_ROCKS.forEach(({ x: rx, z: rz, radius: rad, height: h }) => {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), rockMat);
    rock.scale.set(1.18, h / rad, 1.1);
    const rgy = getGroundHeightAt(rx, rz);
    rock.position.set(rx, rgy + h * 0.42, rz);
    rock.rotation.set((rx * 7) % 1, (rz * 11) % 1, 0);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  });

  // 5. SIGNATURE MAP-SPECIFIC AMBIENT DETAILS
  if (townEnvironment === 'meadow') {
    // Scatter colorful wildflower tufts across outer meadow slopes & edges
    const flowerGeo = new THREE.DodecahedronGeometry(0.1, 0);
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 });
    const flowerCount = 84;
    const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
    const dummy = new THREE.Object3D();
    const flowerColors = [
      new THREE.Color(0xff89b5),
      new THREE.Color(0xffdf6b),
      new THREE.Color(0xc59eff),
      new THREE.Color(0xfff5e6),
    ];
    for (let i = 0; i < flowerCount; i++) {
      const ang = (i / flowerCount) * Math.PI * 2 + (i % 5) * 0.12;
      const rad = 11.4 + (i % 4) * 1.4;
      const fx = Math.cos(ang) * rad;
      const fz = Math.sin(ang) * rad * 0.82;
      const fy = getGroundHeightAt(fx, fz);
      dummy.position.set(fx, fy + 0.08, fz);
      dummy.scale.set(1.1, 0.7, 1.1);
      dummy.updateMatrix();
      flowerInst.setMatrixAt(i, dummy.matrix);
      flowerInst.setColorAt(i, flowerColors[i % flowerColors.length]);
    }
    flowerInst.instanceMatrix.needsUpdate = true;
    if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
    group.add(flowerInst);
  } else if (townEnvironment === 'forest') {
    // Red-capped toadstool mushrooms & mossy fallen logs along the woodland border
    const capGeo = new THREE.ConeGeometry(0.14, 0.11, 7);
    const capMat = new THREE.MeshStandardMaterial({ color: 0xd94b3d, roughness: 0.6 });
    const stemGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.14, 6);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.8 });
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2 + 0.3;
      const mx = Math.cos(ang) * 12.2;
      const mz = Math.sin(ang) * 9.8;
      if (Math.abs(mz - 2.85) < 1.8) continue;
      const my = getGroundHeightAt(mx, mz);
      const mush = new THREE.Group();
      mush.position.set(mx, my, mz);
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.07;
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 0.16;
      mush.add(stem, cap);
      group.add(mush);
    }
  } else if (townEnvironment === 'mountain') {
    // Alpine blue-violet lupine flower spikes along highland slopes
    const lupineGeo = new THREE.ConeGeometry(0.09, 0.34, 6);
    const lupineMat = new THREE.MeshStandardMaterial({ color: 0x7b72e6, roughness: 0.7 });
    const lupineCount = 56;
    const lupineInst = new THREE.InstancedMesh(lupineGeo, lupineMat, lupineCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < lupineCount; i++) {
      const ang = (i / lupineCount) * Math.PI * 2;
      const rad = 11.8 + (i % 3) * 1.25;
      const lx = Math.cos(ang) * rad;
      const lz = Math.sin(ang) * rad * 0.84;
      const ly = getGroundHeightAt(lx, lz);
      dummy.position.set(lx, ly + 0.17, lz);
      dummy.updateMatrix();
      lupineInst.setMatrixAt(i, dummy.matrix);
    }
    lupineInst.instanceMatrix.needsUpdate = true;
    group.add(lupineInst);
  }

  return { group, treeCrowns };
}
