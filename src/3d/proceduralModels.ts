/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';
import { Customer, PetData, PetBreedVariant, PetHomeCustomization, CharacterCustomization, CafeAppearanceSettings } from '../types/game';
import { PET_BREEDS } from '../data/petsData';
import {
  CAFE_THEMES,
  CafeServingModel,
  WALL_COLOR_OPTIONS,
  FLOOR_MATERIAL_OPTIONS,
  LIGHTING_AMBIANCE_OPTIONS,
  FURNITURE_VARIANTS,
} from '../data/cafeMenuData';

// Cute Pastel & Cozy Color Palette
export const materials = {
  grass: new THREE.MeshStandardMaterial({ color: 0x7eb063, roughness: 0.8, metalness: 0.05 }),
  grassDark: new THREE.MeshStandardMaterial({ color: 0x5a8f47, roughness: 0.85, metalness: 0.05 }),
  dirt: new THREE.MeshStandardMaterial({ color: 0xb58c5c, roughness: 0.9, metalness: 0.0 }),
  stonePath: new THREE.MeshStandardMaterial({ color: 0xafb7be, roughness: 0.7, metalness: 0.05 }),
  stoneDark: new THREE.MeshStandardMaterial({ color: 0x6e767e, roughness: 0.75, metalness: 0.05 }),
  woodOak: new THREE.MeshStandardMaterial({ color: 0xa87144, roughness: 0.65, metalness: 0.05 }),
  woodCedar: new THREE.MeshStandardMaterial({ color: 0x854e2b, roughness: 0.7, metalness: 0.05 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x4d301c, roughness: 0.75, metalness: 0.05 }),
  woodLight: new THREE.MeshStandardMaterial({ color: 0xe0c8a6, roughness: 0.6, metalness: 0.05 }),
  creamPlaster: new THREE.MeshStandardMaterial({ color: 0xfcf6e8, roughness: 0.85, metalness: 0.0 }),
  terracotta: new THREE.MeshStandardMaterial({ color: 0xc46445, roughness: 0.75, metalness: 0.05 }),
  roofGreen: new THREE.MeshStandardMaterial({ color: 0x48754e, roughness: 0.6, metalness: 0.05 }),
  roofBurgundy: new THREE.MeshStandardMaterial({ color: 0x9e3b43, roughness: 0.6, metalness: 0.05 }),
  leaves: new THREE.MeshStandardMaterial({ color: 0x548c48, roughness: 0.7, metalness: 0.05 }),
  leavesLight: new THREE.MeshStandardMaterial({ color: 0x7dbf69, roughness: 0.7, metalness: 0.05 }),
  flowerPink: new THREE.MeshStandardMaterial({ color: 0xf0809b, roughness: 0.5, metalness: 0.05 }),
  flowerYellow: new THREE.MeshStandardMaterial({ color: 0xfcd047, roughness: 0.5, metalness: 0.05 }),
  flowerWhite: new THREE.MeshStandardMaterial({ color: 0xfffdfa, roughness: 0.5, metalness: 0.05 }),
  water: new THREE.MeshStandardMaterial({ color: 0x58b4db, roughness: 0.15, metalness: 0.35, transparent: true, opacity: 0.88 }),
  ironBlack: new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.45, metalness: 0.75 }),
  brassGold: new THREE.MeshStandardMaterial({ color: 0xdeb447, roughness: 0.35, metalness: 0.85 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xd9d9d9, roughness: 0.15, metalness: 0.95 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xd8efff, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.55 }),
  warmGlow: new THREE.MeshStandardMaterial({ color: 0xffe699, emissive: 0xffcb52, emissiveIntensity: 1.3, roughness: 0.2 }),
  cushionSage: new THREE.MeshStandardMaterial({ color: 0x7fa382, roughness: 0.85, metalness: 0.0 }),
  cushionRose: new THREE.MeshStandardMaterial({ color: 0xcf7c87, roughness: 0.85, metalness: 0.0 }),
  fabricCream: new THREE.MeshStandardMaterial({ color: 0xf5f0e1, roughness: 0.9, metalness: 0.0 }),
  blushPink: new THREE.MeshBasicMaterial({ color: 0xff99a8, transparent: true, opacity: 0.8 }),
  eyeBlack: new THREE.MeshBasicMaterial({ color: 0x1f1a17 }),
  eyeShine: new THREE.MeshBasicMaterial({ color: 0xffffff }),
  sakuraPink: new THREE.MeshStandardMaterial({ color: 0xf7b2c9, roughness: 0.65, metalness: 0.05 }),
  mushroomRed: new THREE.MeshStandardMaterial({ color: 0xcc2936, roughness: 0.45, metalness: 0.05 }),
  sunflowerGold: new THREE.MeshStandardMaterial({ color: 0xf5a623, roughness: 0.55, metalness: 0.05 }),
  coffeeDark: new THREE.MeshStandardMaterial({ color: 0x3d2314, roughness: 0.3, metalness: 0.05 }),
  coffeeLatte: new THREE.MeshStandardMaterial({ color: 0xc49a74, roughness: 0.4, metalness: 0.05 }),
  teaGreen: new THREE.MeshStandardMaterial({ color: 0x5a8747, roughness: 0.35, metalness: 0.05 }),
  teaAmber: new THREE.MeshStandardMaterial({ color: 0xb5652b, roughness: 0.3, metalness: 0.05 }),
  smoothieBerry: new THREE.MeshStandardMaterial({ color: 0xd9577f, roughness: 0.45, metalness: 0.0 }),
  toastGolden: new THREE.MeshStandardMaterial({ color: 0xdfa052, roughness: 0.85, metalness: 0.0 }),
  breadCrust: new THREE.MeshStandardMaterial({ color: 0x8d512a, roughness: 0.8, metalness: 0.0 }),
  butterYellow: new THREE.MeshStandardMaterial({ color: 0xffe680, roughness: 0.4, metalness: 0.05 }),
  jamBerry: new THREE.MeshStandardMaterial({ color: 0xb8263e, roughness: 0.25, metalness: 0.05 }),
  pastaPenne: new THREE.MeshStandardMaterial({ color: 0xf5dfb3, roughness: 0.7, metalness: 0.0 }),
  sauceTomato: new THREE.MeshStandardMaterial({ color: 0xd63e2a, roughness: 0.4, metalness: 0.05 }),
  riceWhite: new THREE.MeshStandardMaterial({ color: 0xfaf9f5, roughness: 0.85, metalness: 0.0 }),
  friesGolden: new THREE.MeshStandardMaterial({ color: 0xf4bb44, roughness: 0.75, metalness: 0.0 }),
  chocolateBrown: new THREE.MeshStandardMaterial({ color: 0x462b1b, roughness: 0.65, metalness: 0.05 }),
  cheesecakeCream: new THREE.MeshStandardMaterial({ color: 0xfff0d4, roughness: 0.55, metalness: 0.0 }),
  puddingCaramel: new THREE.MeshStandardMaterial({ color: 0x8a390e, roughness: 0.25, metalness: 0.1 }),
  stainlessSteel: new THREE.MeshStandardMaterial({ color: 0xcfd6dc, roughness: 0.25, metalness: 0.85 }),
  ceramicWhite: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.05 }),
  porcelainAqua: new THREE.MeshStandardMaterial({ color: 0x89c4c0, roughness: 0.25, metalness: 0.05 }),
  darkCharcoal: new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.35, metalness: 0.2 }),
  palmTrunk: new THREE.MeshStandardMaterial({ color: 0x6e5238, roughness: 0.85, metalness: 0.05 }),
  palmFrond: new THREE.MeshStandardMaterial({ color: 0x3d7b37, roughness: 0.65, metalness: 0.05 }),
  palmFrondLight: new THREE.MeshStandardMaterial({ color: 0x5da84c, roughness: 0.65, metalness: 0.05 }),
  coconut: new THREE.MeshStandardMaterial({ color: 0x4f6b36, roughness: 0.6, metalness: 0.05 }),
  bamboo: new THREE.MeshStandardMaterial({ color: 0x9fb052, roughness: 0.55, metalness: 0.05 }),
  bambooLeaf: new THREE.MeshStandardMaterial({ color: 0x6ca34e, roughness: 0.6, metalness: 0.05 }),
  tropicalCanopy: new THREE.MeshStandardMaterial({ color: 0x3b7736, roughness: 0.75, metalness: 0.05 }),
  tropicalCanopyLight: new THREE.MeshStandardMaterial({ color: 0x589849, roughness: 0.75, metalness: 0.05 }),
  plumeriaCream: new THREE.MeshStandardMaterial({ color: 0xfffcf0, roughness: 0.45, metalness: 0.05 }),
  plumeriaCenter: new THREE.MeshStandardMaterial({ color: 0xfcd047, roughness: 0.45, metalness: 0.05 }),
  hibiscusRed: new THREE.MeshStandardMaterial({ color: 0xd92d3a, roughness: 0.5, metalness: 0.05 }),
  farmlandGreen: new THREE.MeshStandardMaterial({ color: 0x639254, roughness: 0.95, metalness: 0.0 }),
  farmlandGolden: new THREE.MeshStandardMaterial({ color: 0xb29d58, roughness: 0.95, metalness: 0.0 }),
  warmDirtPath: new THREE.MeshStandardMaterial({ color: 0xc49b6b, roughness: 0.9, metalness: 0.0 }),
  roadConcrete: new THREE.MeshStandardMaterial({
    color: 0xcfd3d1,
    roughness: 0.92,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  }),
  roadSeam: new THREE.MeshStandardMaterial({ color: 0x9ea5a3, roughness: 0.95, metalness: 0.0 }),
  roadShoulder: new THREE.MeshStandardMaterial({
    color: 0xc2b090,
    roughness: 0.95,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  }),
  houseStuccoCream: new THREE.MeshStandardMaterial({ color: 0xf7efe0, roughness: 0.88, metalness: 0.0 }),
  houseStuccoMint: new THREE.MeshStandardMaterial({ color: 0xd4e4d1, roughness: 0.88, metalness: 0.0 }),
  houseStuccoSand: new THREE.MeshStandardMaterial({ color: 0xeed9b7, roughness: 0.88, metalness: 0.0 }),
  houseTrimTeal: new THREE.MeshStandardMaterial({ color: 0x568285, roughness: 0.78, metalness: 0.05 }),
  houseTrimTerracotta: new THREE.MeshStandardMaterial({ color: 0xb9684e, roughness: 0.80, metalness: 0.05 }),
  roofGableRed: new THREE.MeshStandardMaterial({ color: 0xb35243, roughness: 0.45, metalness: 0.30 }),
  roofGableGreen: new THREE.MeshStandardMaterial({ color: 0x45704d, roughness: 0.45, metalness: 0.30 }),
  roofGableBlue: new THREE.MeshStandardMaterial({ color: 0x4b6e87, roughness: 0.45, metalness: 0.30 }),
  sariAwningBlue: new THREE.MeshStandardMaterial({ color: 0x3b739c, roughness: 0.78, metalness: 0.04 }),
  hollowBlockWall: new THREE.MeshStandardMaterial({ color: 0xe8e2d5, roughness: 0.90, metalness: 0.02 }),
  utilityConcrete: new THREE.MeshStandardMaterial({ color: 0xb7bbbb, roughness: 0.88, metalness: 0.04 }),
  wireBlack: new THREE.MeshStandardMaterial({ color: 0x26292c, roughness: 0.55, metalness: 0.35 }),
  paddyWater: new THREE.MeshStandardMaterial({ color: 0x6da99e, roughness: 0.16, metalness: 0.22 }),
  paddyBund: new THREE.MeshStandardMaterial({ color: 0x7c6a4a, roughness: 0.95, metalness: 0.0 }),
};

export const SHARED_MODEL_MATERIALS: Set<THREE.Material> = new Set(Object.values(materials));

// Smooth, organic chibi geometry helpers (no boxy/faceted primitives)
function createSmoothTorsoGeo(
  rTop: number,
  rWaist: number,
  rBottom: number,
  height: number,
  phiStart: number = 0,
  phiLength: number = Math.PI * 2
): THREE.LatheGeometry {
  const half = height / 2;
  const pts = [
    new THREE.Vector2(0.001, -half),
    new THREE.Vector2(rBottom * 0.82, -half),
    new THREE.Vector2(rBottom, -half + height * 0.14),
    new THREE.Vector2(rWaist, 0),
    new THREE.Vector2(rTop, half - height * 0.22),
    new THREE.Vector2(rTop * 0.72, half - height * 0.04),
    new THREE.Vector2(0.001, half),
  ];
  const curve = new THREE.SplineCurve(pts);
  return new THREE.LatheGeometry(curve.getPoints(20), 28, phiStart, phiLength);
}

function createSmoothSkirtGeo(rTop: number, rBottom: number, height: number): THREE.LatheGeometry {
  const half = height / 2;
  const outerPts = new THREE.SplineCurve([
    new THREE.Vector2(0.001, half),
    new THREE.Vector2(rTop, half - height * 0.08),
    new THREE.Vector2((rTop + rBottom) * 0.52, 0),
    new THREE.Vector2(rBottom, -half + height * 0.08),
    new THREE.Vector2(rBottom * 0.96, -half),
    new THREE.Vector2(Math.max(0.01, rBottom - 0.025), -half + 0.01),
    new THREE.Vector2(Math.max(0.01, rTop - 0.025), half - height * 0.1),
    new THREE.Vector2(0.001, half - 0.02),
  ]);
  return new THREE.LatheGeometry(outerPts.getPoints(20), 28);
}

function createSmoothCapsuleMesh(radius: number, length: number, mat: THREE.Material): THREE.Mesh {
  const bodyLen = Math.max(0.01, length - radius * 2);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, bodyLen, 8, 20), mat);
  mesh.castShadow = true;
  return mesh;
}

function addCuteChibiEars(headPivot: THREE.Group, skinMat: THREE.Material, offsetX: number = 0.238): void {
  const earGeo = new THREE.SphereGeometry(0.046, 16, 14);
  const earL = new THREE.Mesh(earGeo, skinMat);
  earL.position.set(-offsetX, -0.01, -0.01);
  earL.scale.set(0.65, 1.0, 0.8);
  headPivot.add(earL);

  const earR = new THREE.Mesh(earGeo, skinMat);
  earR.position.set(offsetX, -0.01, -0.01);
  earR.scale.set(0.65, 1.0, 0.8);
  headPivot.add(earR);
}

function addSparkleEye(
  headPivot: THREE.Group,
  x: number,
  y: number,
  z: number,
  radius: number,
  eyeMat: THREE.Material
): void {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 14), eyeMat);
  eye.position.set(x, y, z);
  eye.scale.set(0.95, 1.08, 0.72);
  headPivot.add(eye);

  const shineMain = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.36, 10, 10), materials.eyeShine);
  shineMain.position.set(x + (x < 0 ? 0.008 : 0.008), y + radius * 0.38, z + radius * 0.58);
  headPivot.add(shineMain);

  const shineTiny = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.18, 8, 8), materials.eyeShine);
  shineTiny.position.set(x - 0.009, y - radius * 0.28, z + radius * 0.62);
  headPivot.add(shineTiny);
}

function addRoundedBootOrShoe(
  parent: THREE.Group,
  shoeMat: THREE.Material,
  soleMat: THREE.Material,
  yCenter: number
): void {
  const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.065, 8, 16), soleMat);
  sole.rotation.x = Math.PI / 2;
  sole.position.set(0, yCenter - 0.022, 0.02);
  sole.scale.set(1.05, 1.0, 0.45);
  sole.castShadow = true;
  parent.add(sole);

  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.06, 8, 18), shoeMat);
  upper.rotation.x = Math.PI / 2;
  upper.position.set(0, yCenter + 0.005, 0.02);
  upper.scale.set(1.0, 1.0, 0.85);
  upper.castShadow = true;
  parent.add(upper);
}

/**
 * Creates cute, friendly chibi human characters
 */
export function createCustomerCharacter(customer: Customer, isSitting: boolean = false): THREE.Group {
  const group = new THREE.Group();
  group.name = `customer_${customer.id}`;

  const skinMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(customer.avatarColor || '#F5D3B3'),
    roughness: 0.55,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(customer.hairColor || '#4A3326'),
    roughness: 0.72,
  });

  const shirtMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(customer.shirtColor || '#4A7C99'),
    roughness: 0.68,
  });

  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x3d4b54,
    roughness: 0.78,
  });

  // 1. Smooth Chibi Torso / Cozy Sweater
  const bodyGeo = createSmoothTorsoGeo(0.185, 0.195, 0.175, 0.36);
  const body = new THREE.Mesh(bodyGeo, shirtMat);
  body.position.y = isSitting ? 0.38 : 0.46;
  body.castShadow = true;
  group.add(body);

  // Soft Neck
  const neck = createSmoothCapsuleMesh(0.055, 0.10, skinMat);
  neck.position.set(0, isSitting ? 0.58 : 0.66, 0);
  group.add(neck);

  // Sweater Collar
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 12, 24), materials.fabricCream);
  collar.position.set(0, isSitting ? 0.56 : 0.64, 0);
  collar.rotation.x = Math.PI / 2;
  group.add(collar);

  // 2. Chibi Rounded Head Pivot Group
  const headPivot = new THREE.Group();
  headPivot.name = 'char_head';
  headPivot.position.set(0, isSitting ? 0.76 : 0.84, 0);

  const headGeo = new THREE.SphereGeometry(0.24, 32, 24);
  const head = new THREE.Mesh(headGeo, skinMat);
  head.scale.set(1.03, 0.96, 0.98);
  head.castShadow = true;
  headPivot.add(head);

  addCuteChibiEars(headPivot, skinMat, 0.24);

  // Cute Big Eyes with Double Shiny Highlights
  addSparkleEye(headPivot, -0.08, 0.02, 0.22, 0.034, materials.eyeBlack);
  addSparkleEye(headPivot, 0.08, 0.02, 0.22, 0.034, materials.eyeBlack);

  // Soft Pink Cheeks (Blush)
  const blushL = new THREE.Mesh(new THREE.CircleGeometry(0.038, 18), materials.blushPink);
  blushL.position.set(-0.132, -0.032, 0.208);
  blushL.rotation.y = -0.32;
  headPivot.add(blushL);

  const blushR = new THREE.Mesh(new THREE.CircleGeometry(0.038, 18), materials.blushPink);
  blushR.position.set(0.132, -0.032, 0.208);
  blushR.rotation.y = 0.32;
  headPivot.add(blushR);

  // Cute Little Smile
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 8, 16, Math.PI), materials.woodDark);
  smile.position.set(0, -0.042, 0.228);
  smile.rotation.z = Math.PI;
  headPivot.add(smile);

  // Hairstyles (high-segment smooth cap + sculpted strands)
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.256, 28, 22), hairMat);
  hairCap.position.set(0, 0.055, -0.02);
  hairCap.scale.set(1.06, 0.95, 1.07);
  headPivot.add(hairCap);

  // Smooth sculpted bangs
  const bang1 = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), hairMat);
  bang1.position.set(-0.085, 0.165, 0.165);
  bang1.scale.set(1.1, 0.8, 0.9);
  headPivot.add(bang1);

  const bang2 = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 14), hairMat);
  bang2.position.set(0.06, 0.17, 0.17);
  bang2.scale.set(1.15, 0.82, 0.9);
  headPivot.add(bang2);

  // Hairstyles tailored to customer character
  const isNora = customer.id.includes('nora');
  const isAria = customer.id.includes('aria');
  const isSam = customer.id.includes('sam');
  const isKai = customer.id.includes('kai');
  const isLeo = customer.id.includes('leo');
  const isYuki = customer.id.includes('yuki');
  const isJune = customer.id.includes('june');
  const isLila = customer.id.includes('lila');

  if (isAria) {
    // Smooth flowing wavy hair
    const hairBack = new THREE.Mesh(createSmoothSkirtGeo(0.18, 0.25, 0.40), hairMat);
    hairBack.position.set(0, -0.08, -0.10);
    hairBack.rotation.x = 0.16;
    headPivot.add(hairBack);
  } else if (isNora) {
    // Smooth braided pigtails
    const braidL = createSmoothCapsuleMesh(0.042, 0.28, hairMat);
    braidL.position.set(-0.20, -0.06, 0.04);
    braidL.rotation.z = 0.22;
    headPivot.add(braidL);
    const braidR = createSmoothCapsuleMesh(0.042, 0.28, hairMat);
    braidR.position.set(0.20, -0.06, 0.04);
    braidR.rotation.z = -0.22;
    headPivot.add(braidR);
  } else if (isYuki) {
    // High tidy topknot bun
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 16), hairMat);
    bun.position.set(0, 0.28, -0.04);
    headPivot.add(bun);
  } else if (isLila) {
    // Smooth rounded side hair sweep
    const sweep = createSmoothCapsuleMesh(0.068, 0.28, hairMat);
    sweep.position.set(0.16, 0.0, -0.06);
    sweep.rotation.z = -0.18;
    headPivot.add(sweep);
  }

  // Accessories on Head
  if (customer.accessory === 'hat') {
    if (isSam) {
      const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), materials.woodDark);
      capDome.position.set(0, 0.12, -0.02);
      headPivot.add(capDome);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 24, 1, false, 0, Math.PI), materials.woodDark);
      brim.position.set(0, 0.12, 0.08);
      headPivot.add(brim);
    } else {
      const hatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.038, 28), materials.woodLight);
      hatBase.position.set(0, 0.22, -0.02);
      headPivot.add(hatBase);

      const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.16, 24), materials.woodLight);
      hatTop.position.set(0, 0.30, -0.02);
      headPivot.add(hatTop);

      const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.02, 10, 24), materials.roofGreen);
      ribbon.position.set(0, 0.24, -0.02);
      ribbon.rotation.x = Math.PI / 2;
      headPivot.add(ribbon);
    }
  } else if (customer.accessory === 'glasses' || isLeo) {
    const frameL = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.009, 10, 20), materials.brassGold);
    frameL.position.set(-0.08, 0.02, 0.23);
    headPivot.add(frameL);

    const frameR = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.009, 10, 20), materials.brassGold);
    frameR.position.set(0.08, 0.02, 0.23);
    headPivot.add(frameR);

    const bridge = createSmoothCapsuleMesh(0.007, 0.06, materials.brassGold);
    bridge.position.set(0, 0.02, 0.24);
    bridge.rotation.z = Math.PI / 2;
    headPivot.add(bridge);
  } else if (isJune) {
    const beretMat = new THREE.MeshStandardMaterial({ color: 0x9e3b43, roughness: 0.7 });
    const beret = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 16), beretMat);
    beret.position.set(0.05, 0.22, -0.02);
    beret.scale.set(1.05, 0.32, 1.05);
    beret.rotation.z = -0.25;
    headPivot.add(beret);
  } else if (customer.accessory === 'flower' || isAria) {
    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 14), materials.flowerPink);
    flower.position.set(0.18, 0.12, 0.15);
    headPivot.add(flower);
  }

  group.add(headPivot);

  // Scarf around collar
  if (customer.accessory === 'scarf' || isYuki) {
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.048, 12, 24), isYuki ? materials.terracotta : materials.roofGreen);
    scarf.position.set(0, isSitting ? 0.58 : 0.66, 0.02);
    scarf.rotation.x = Math.PI / 2;
    group.add(scarf);
  }

  // Barista apron for Kai
  if (isKai) {
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.185, 0.28, 24, 1, false, -0.7, 1.4), materials.roofGreen);
    apron.position.set(0, isSitting ? 0.38 : 0.44, 0.01);
    group.add(apron);
  }

  // 3. Left Arm Pivot Group (smooth capsule + shoulder cap)
  const armLPivot = new THREE.Group();
  armLPivot.name = 'char_arm_l';
  armLPivot.position.set(-0.195, isSitting ? 0.51 : 0.60, 0.02);
  armLPivot.rotation.z = -0.06;
  const npcShoulderL = new THREE.Mesh(new THREE.SphereGeometry(0.050, 14, 12), shirtMat);
  armLPivot.add(npcShoulderL);
  const armLMesh = createSmoothCapsuleMesh(0.044, 0.24, shirtMat);
  armLMesh.position.set(0, -0.105, 0);
  armLPivot.add(armLMesh);
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 14), skinMat);
  handL.position.set(0, -0.23, 0);
  armLPivot.add(handL);
  group.add(armLPivot);

  // 4. Right Arm Pivot Group (smooth capsule + shoulder cap)
  const armRPivot = new THREE.Group();
  armRPivot.name = 'char_arm_r';
  armRPivot.position.set(0.195, isSitting ? 0.51 : 0.60, 0.02);
  armRPivot.rotation.z = 0.06;
  const npcShoulderR = new THREE.Mesh(new THREE.SphereGeometry(0.050, 14, 12), shirtMat);
  armRPivot.add(npcShoulderR);
  const armRMesh = createSmoothCapsuleMesh(0.044, 0.24, shirtMat);
  armRMesh.position.set(0, -0.105, 0);
  armRPivot.add(armRMesh);
  const handR = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 14), skinMat);
  handR.position.set(0, -0.23, 0);
  armRPivot.add(handR);

  if (customer.accessory === 'mug') {
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.08, 18), materials.creamPlaster);
    mug.position.set(0, -0.23, 0.06);
    armRPivot.add(mug);
  }
  group.add(armRPivot);

  // 5. Legs & Rounded Boots Pivot Groups
  if (isSitting) {
    const legL = createSmoothCapsuleMesh(0.056, 0.23, pantsMat);
    legL.position.set(-0.08, 0.26, 0.12);
    legL.rotation.x = Math.PI / 2;
    group.add(legL);

    const legR = createSmoothCapsuleMesh(0.056, 0.23, pantsMat);
    legR.position.set(0.08, 0.26, 0.12);
    legR.rotation.x = Math.PI / 2;
    group.add(legR);
  } else {
    const legLPivot = new THREE.Group();
    legLPivot.name = 'char_leg_l';
    legLPivot.position.set(-0.08, 0.30, 0);

    const legL = createSmoothCapsuleMesh(0.055, 0.24, pantsMat);
    legL.position.set(0, -0.11, 0);
    legLPivot.add(legL);
    addRoundedBootOrShoe(legLPivot, materials.woodCedar, materials.woodDark, -0.24);
    group.add(legLPivot);

    const legRPivot = new THREE.Group();
    legRPivot.name = 'char_leg_r';
    legRPivot.position.set(0.08, 0.30, 0);

    const legR = createSmoothCapsuleMesh(0.055, 0.24, pantsMat);
    legR.position.set(0, -0.11, 0);
    legRPivot.add(legR);
    addRoundedBootOrShoe(legRPivot, materials.woodCedar, materials.woodDark, -0.24);
    group.add(legRPivot);
  }

  group.userData = { customerId: customer.id, isSitting };
  return group;
}

export const AVATAR_SKIN_COLORS: Record<string, string> = {
  fair: '#FDEDE2',
  peach: '#FCE0CD',
  warm_beige: '#E8C8A6',
  honey_tan: '#D2A078',
  olive: '#A87C52',
  deep_bronze: '#764E33',
};

export const AVATAR_HAIR_COLORS: Record<string, string> = {
  espresso: '#2B1D16',
  soft_brown: '#5C3826',
  golden_blonde: '#DFB164',
  auburn_red: '#963B2B',
  pastel_pink: '#EFA3B8',
  lavender: '#BFA4DE',
  mint_green: '#87C79F',
  silver_ash: '#ADB6C2',
};

export const AVATAR_CLOTHING_COLORS: Record<string, string> = {
  cream: '#FFF7E6',
  blush_pink: '#F5B8CA',
  sage_mint: '#8FBFA1',
  lavender: '#BCA8DB',
  sky_blue: '#6EA4CA',
  butter_yellow: '#F5D66C',
  mocha: '#78513B',
  terracotta: '#BD5B3E',
  denim: '#426388',
  charcoal: '#32383E',
};

export const AVATAR_SHOE_COLORS: Record<string, string> = {
  white: '#FAF8F5',
  brown: '#5A3822',
  black: '#242426',
  pink: '#E595A8',
};

export const AVATAR_EYE_COLORS: Record<string, string> = {
  dark_cocoa: '#2C1E18',
  sky_blue: '#3B7AA8',
  hazel: '#6E5D39',
  forest_green: '#326B43',
  amber: '#A66E22',
};

/**
 * Creates the charming 3D player avatar with full customizability:
 * Hairstyle, hair color, skin tone, facial expression, eye color,
 * clothing styles (sweater/hoodie/tshirt/dungarees), trousers/skirt,
 * shoes, and cute accessories. Walk-rigged with standard limb pivots.
 */
export function createPlayerAvatar(
  customization?: CharacterCustomization | {
    skin?: string;
    hair?: string;
    coat?: string;
    pants?: string;
    beanie?: string;
    satchel?: string;
  }
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'player_avatar';

  // Normalize customization parameters with friendly defaults
  const custom: CharacterCustomization = (customization && 'hairStyle' in customization)
    ? (customization as CharacterCustomization)
    : {
        gender: 'feminine',
        hairStyle: 'bob_cut',
        hairColor: 'soft_brown',
        skinTone: 'peach',
        eyeColor: 'dark_cocoa',
        expression: 'gentle_smile',
        outfitType: 'two_piece',
        topStyle: 'sweater',
        topColor: 'sky_blue',
        dressStyle: 'casual_dress',
        dressColor: 'soft_pink',
        bottomStyle: 'jeans',
        bottomColor: 'denim',
        shoeStyle: 'boots',
        shoeColor: 'brown',
        accessory: 'none',
      };

  const isMasculine = custom.gender === 'masculine';
  const isDress =
    custom.outfitConfig === 'one_piece' ||
    custom.outfitType === 'dress' ||
    (Boolean(custom.dressStyle) && custom.dressStyle !== 'none' && !custom.topStyle);

  const skinHex = AVATAR_SKIN_COLORS[custom.skinTone] || custom.skinTone || '#FCE0CD';
  const hairHex = AVATAR_HAIR_COLORS[custom.hairColor] || custom.hairColor || '#5C3826';
  const topHex = isDress
    ? (AVATAR_CLOTHING_COLORS[custom.dressColor || 'soft_pink'] || '#F7DDE5')
    : (AVATAR_CLOTHING_COLORS[custom.topColor || 'sky_blue'] || '#4A7C99');
  const bottomHex = AVATAR_CLOTHING_COLORS[custom.bottomColor || 'denim'] || '#37474F';
  const shoeHex = AVATAR_SHOE_COLORS[custom.shoeColor || 'brown'] || '#5A3822';
  const eyeHex = AVATAR_EYE_COLORS[custom.eyeColor || 'dark_cocoa'] || '#2C1E18';

  const skinMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinHex), roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairHex), roughness: 0.75 });
  const topMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(topHex), roughness: 0.65 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(bottomHex), roughness: 0.78 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(shoeHex), roughness: 0.7 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(eyeHex), roughness: 0.5 });
  const sockMat = new THREE.MeshStandardMaterial({ color: 0xf5f2ec, roughness: 0.8 });

  // 1. Torso & Pelvis Anatomy with distinctly recognizable gender silhouettes
  const torsoRadiusTop = isMasculine ? 0.23 : 0.175;
  const torsoRadiusWaist = isMasculine ? 0.20 : 0.155;
  const torsoRadiusBottom = isMasculine ? 0.205 : 0.172;
  const torsoHeight = isMasculine ? (isDress ? 0.42 : 0.28) : (isDress ? 0.38 : 0.25);
  const torsoY = isMasculine ? (isDress ? 0.49 : 0.54) : (isDress ? 0.47 : 0.52);
  const armSpan = isMasculine ? 0.235 : 0.185;
  const armY = isMasculine ? 0.635 : 0.605;
  const isShortSleeve = isDress
    ? (custom.dressStyle === 'sundress')
    : (custom.topStyle === 'tshirt' || custom.topStyle === 'crop_top');

  // Upper Body Top/Shirt mesh (smooth organic spline torso)
  const isCropTop = !isDress && custom.topStyle === 'crop_top';
  const activeTorsoHeight = isCropTop ? torsoHeight * 0.76 : torsoHeight;
  const activeTorsoY = isCropTop ? torsoY + 0.032 : torsoY;
  const bodyGeo = createSmoothTorsoGeo(
    torsoRadiusTop,
    (torsoRadiusTop + torsoRadiusWaist) * 0.52,
    torsoRadiusWaist,
    activeTorsoHeight
  );
  const body = new THREE.Mesh(bodyGeo, topMat);
  body.position.y = activeTorsoY;
  body.castShadow = true;
  group.add(body);

  // Soft neck connecting torso and head
  const neck = createSmoothCapsuleMesh(0.055, 0.10, skinMat);
  neck.position.set(0, 0.68, 0);
  group.add(neck);

  // For two-piece outfits, add smooth waist & pelvis section colored with bottomMat
  const isSkirtBottom =
    custom.bottomStyle === 'pleated_skirt' ||
    custom.bottomStyle === 'skirt' ||
    custom.bottomStyle === 'long_skirt';

  if (!isDress) {
    const pelvisHeight = isMasculine ? 0.14 : 0.13;
    const pelvisY = isMasculine ? 0.35 : 0.34;
    const pelvisBottomR = isSkirtBottom ? torsoRadiusWaist * 0.96 : torsoRadiusBottom * 0.92;
    const pelvisGeo = createSmoothTorsoGeo(
      torsoRadiusWaist * 1.01,
      torsoRadiusBottom,
      pelvisBottomR,
      pelvisHeight
    );
    const pelvis = new THREE.Mesh(pelvisGeo, bottomMat);
    pelvis.position.y = pelvisY;
    pelvis.castShadow = true;
    group.add(pelvis);

    // Subtle waistband/belt seam
    const beltSeam = new THREE.Mesh(
      new THREE.TorusGeometry(torsoRadiusWaist * 1.02, 0.011, 10, 24),
      isMasculine ? materials.woodDark : materials.creamPlaster
    );
    beltSeam.position.set(0, pelvisY + pelvisHeight / 2, 0);
    beltSeam.rotation.x = Math.PI / 2;
    group.add(beltSeam);
  }

  // Clothing details (smooth draped skirts & sculpted tops)
  if (isDress) {
    const dressStyle = custom.dressStyle || 'casual_dress';
    const waistR = torsoRadiusWaist * 1.04;
    if (dressStyle === 'casual_dress' || dressStyle === 'sundress') {
      const flare = new THREE.Mesh(createSmoothSkirtGeo(waistR, 0.30, 0.26), topMat);
      flare.position.set(0, 0.32, 0);
      flare.castShadow = true;
      group.add(flare);
      if (dressStyle === 'sundress') {
        const sash = new THREE.Mesh(new THREE.TorusGeometry(waistR * 1.02, 0.016, 10, 24), materials.creamPlaster);
        sash.position.set(0, 0.44, 0);
        sash.rotation.x = Math.PI / 2;
        group.add(sash);
      }
    } else if (dressStyle === 'sweater_dress') {
      const knitSkirt = new THREE.Mesh(createSmoothSkirtGeo(waistR, 0.24, 0.28), topMat);
      knitSkirt.position.set(0, 0.31, 0);
      knitSkirt.castShadow = true;
      group.add(knitSkirt);
      const cowl = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.032, 12, 24), topMat);
      cowl.position.set(0, 0.66, 0);
      cowl.rotation.x = Math.PI / 2;
      group.add(cowl);
    } else if (dressStyle === 'formal_dress') {
      const flareTop = new THREE.Mesh(createSmoothSkirtGeo(waistR, 0.27, 0.20), topMat);
      flareTop.position.set(0, 0.36, 0);
      group.add(flareTop);
      const flareBottom = new THREE.Mesh(createSmoothSkirtGeo(0.23, 0.34, 0.22), topMat);
      flareBottom.position.set(0, 0.24, 0);
      group.add(flareBottom);
    } else if (dressStyle === 'patterned_dress') {
      const flare = new THREE.Mesh(createSmoothSkirtGeo(waistR, 0.30, 0.26), topMat);
      flare.position.set(0, 0.32, 0);
      group.add(flare);
      const hem = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.012, 10, 28), materials.creamPlaster);
      hem.position.set(0, 0.20, 0);
      hem.rotation.x = Math.PI / 2;
      group.add(hem);
    } else if (dressStyle === 'apron_dress') {
      const flare = new THREE.Mesh(createSmoothSkirtGeo(waistR, 0.30, 0.26), topMat);
      flare.position.set(0, 0.32, 0);
      group.add(flare);
      const apron = new THREE.Mesh(
        new THREE.CylinderGeometry(waistR * 1.03, 0.275, 0.22, 20, 1, false, -0.46, 0.92),
        materials.creamPlaster
      );
      apron.position.set(0, 0.34, 0.008);
      group.add(apron);
    } else if (dressStyle === 'cottage_dress') {
      const tier1 = new THREE.Mesh(createSmoothSkirtGeo(waistR, 0.27, 0.16), topMat);
      tier1.position.set(0, 0.38, 0);
      group.add(tier1);
      const tier2 = new THREE.Mesh(createSmoothSkirtGeo(0.23, 0.33, 0.20), topMat);
      tier2.position.set(0, 0.26, 0);
      group.add(tier2);
    }
  } else {
    // Two-piece tops (all front details sit cleanly outside midTorsoR with zero Z-fighting)
    const topStyle = custom.topStyle || 'sweater';
    const hasScarf = custom.accessory === 'cozy_scarf';
    const midTorsoR = (torsoRadiusTop + torsoRadiusWaist) * 0.52;
    const chestZ = midTorsoR + 0.008;
    if (topStyle === 'sweater') {
      if (!hasScarf) {
        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.030, 10, 24), topMat);
        collar.position.set(0, 0.65, 0);
        collar.rotation.x = Math.PI / 2;
        group.add(collar);
      }
    } else if (topStyle === 'hoodie') {
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 14, 0, Math.PI, 0, Math.PI), topMat);
      hood.position.set(0, 0.58, -0.145);
      hood.scale.set(1.05, 0.82, 0.88);
      hood.rotation.x = -Math.PI / 4;
      group.add(hood);
      const pocket = createSmoothCapsuleMesh(0.052, 0.17, topMat);
      pocket.rotation.z = Math.PI / 2;
      pocket.scale.set(0.85, 1.0, 0.42);
      pocket.position.set(0, 0.43, chestZ);
      group.add(pocket);
    } else if (topStyle === 'blouse') {
      if (!hasScarf) {
        const frill = new THREE.Mesh(new THREE.TorusGeometry(0.126, 0.022, 10, 24), materials.creamPlaster);
        frill.position.set(0, 0.65, 0);
        frill.rotation.x = Math.PI / 2;
        group.add(frill);
      }
      const tie = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 10), materials.terracotta);
      tie.position.set(0, 0.625, chestZ);
      group.add(tie);
    } else if (topStyle === 'cardigan') {
      const innerTee = new THREE.Mesh(
        createSmoothTorsoGeo(
          torsoRadiusTop * 1.055,
          midTorsoR * 1.055,
          torsoRadiusWaist * 1.055,
          torsoHeight * 0.92,
          -0.38,
          0.76
        ),
        materials.creamPlaster
      );
      innerTee.position.set(0, torsoY, 0);
      group.add(innerTee);
      const button1 = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), materials.brassGold);
      button1.position.set(0, 0.51, chestZ + 0.012);
      group.add(button1);
      const button2 = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), materials.brassGold);
      button2.position.set(0, 0.44, chestZ + 0.012);
      group.add(button2);
    } else if (topStyle === 'crop_top') {
      const midriff = new THREE.Mesh(
        createSmoothTorsoGeo(torsoRadiusWaist * 0.98, torsoRadiusWaist * 0.96, torsoRadiusWaist * 0.99, 0.085),
        skinMat
      );
      midriff.position.set(0, 0.415, 0);
      group.add(midriff);
    } else if (topStyle === 'button_shirt') {
      const collarL = createSmoothCapsuleMesh(0.02, 0.08, materials.creamPlaster);
      collarL.position.set(-0.055, 0.64, 0.13);
      collarL.rotation.z = -0.35;
      group.add(collarL);
      const collarR = createSmoothCapsuleMesh(0.02, 0.08, materials.creamPlaster);
      collarR.position.set(0.055, 0.64, 0.13);
      collarR.rotation.z = 0.35;
      group.add(collarR);
      const placket = createSmoothCapsuleMesh(0.013, 0.21, materials.creamPlaster);
      placket.position.set(0, 0.51, chestZ);
      group.add(placket);
    } else if (topStyle === 'dungarees') {
      const bib = new THREE.Mesh(
        createSmoothTorsoGeo(
          torsoRadiusTop * 1.06,
          midTorsoR * 1.06,
          torsoRadiusWaist * 1.06,
          0.20,
          -0.56,
          1.12
        ),
        bottomMat
      );
      bib.position.set(0, 0.48, 0);
      group.add(bib);
      // Continuous front-to-back TubeGeometry straps hugging outside torso down to back waistband
      const sxAbs = isMasculine ? 0.105 : 0.085;
      const zShoulderOutside = Math.sqrt(Math.max(0.01, torsoRadiusTop * torsoRadiusTop - sxAbs * sxAbs)) + 0.022;
      const zWaistOutside = Math.sqrt(Math.max(0.01, torsoRadiusWaist * torsoRadiusWaist - sxAbs * sxAbs)) + 0.018;
      const topY = isMasculine ? 0.695 : 0.66;
      for (const sx of [-sxAbs, sxAbs]) {
        const strapCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx, 0.50, zWaistOutside),
          new THREE.Vector3(sx, 0.59, zShoulderOutside),
          new THREE.Vector3(sx, topY + 0.018, 0),
          new THREE.Vector3(sx, 0.59, -zShoulderOutside),
          new THREE.Vector3(sx, 0.405, -zWaistOutside),
        ]);
        const strapMesh = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 24, 0.016, 8, false), bottomMat);
        group.add(strapMesh);
      }
      const pinL = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 10), materials.brassGold);
      pinL.position.set(-0.085, 0.54, chestZ + 0.012);
      group.add(pinL);
      const pinR = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 10), materials.brassGold);
      pinR.position.set(0.085, 0.54, chestZ + 0.012);
      group.add(pinR);
    } else if (topStyle === 'vest') {
      const shirtInsert = new THREE.Mesh(
        createSmoothTorsoGeo(
          torsoRadiusTop * 1.055,
          midTorsoR * 1.055,
          torsoRadiusWaist * 1.055,
          torsoHeight * 0.48,
          -0.38,
          0.76
        ),
        materials.creamPlaster
      );
      shirtInsert.position.set(0, torsoY + torsoHeight * 0.24, 0);
      group.add(shirtInsert);
      const whiteCollar = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.02, 10, 20), materials.creamPlaster);
      whiteCollar.position.set(0, 0.65, 0);
      whiteCollar.rotation.x = Math.PI / 2;
      group.add(whiteCollar);
    } else if (topStyle === 'turtleneck') {
      if (!hasScarf) {
        const neckRoll = createSmoothCapsuleMesh(0.082, 0.12, topMat);
        neckRoll.position.set(0, 0.68, 0);
        group.add(neckRoll);
      }
    } else if (topStyle === 'polo') {
      if (!hasScarf) {
        const poloCollar = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.022, 10, 20), topMat);
        poloCollar.position.set(0, 0.65, 0);
        poloCollar.rotation.x = Math.PI / 2;
        group.add(poloCollar);
      }
    } else if (topStyle === 'oversized') {
      const dropL = createSmoothCapsuleMesh(0.066, 0.14, topMat);
      dropL.position.set(-armSpan, armY - 0.04, 0.02);
      dropL.rotation.z = -0.22;
      group.add(dropL);
      const dropR = createSmoothCapsuleMesh(0.066, 0.14, topMat);
      dropR.position.set(armSpan, armY - 0.04, 0.02);
      dropR.rotation.z = 0.22;
      group.add(dropR);
      const hem = new THREE.Mesh(new THREE.TorusGeometry(torsoRadiusWaist * 1.08, 0.022, 10, 24), topMat);
      hem.position.set(0, 0.39, 0);
      hem.rotation.x = Math.PI / 2;
      group.add(hem);
    } else if (topStyle === 'long_sleeve') {
      // Cuffs are attached inside armLPivot/armRPivot below so they follow arm motion seamlessly
    } else if (topStyle === 'cropped_jacket') {
      const lapelL = createSmoothCapsuleMesh(0.024, 0.14, materials.woodDark);
      lapelL.position.set(-0.065, 0.55, chestZ);
      lapelL.rotation.z = -0.22;
      group.add(lapelL);
      const lapelR = createSmoothCapsuleMesh(0.024, 0.14, materials.woodDark);
      lapelR.position.set(0.065, 0.55, chestZ);
      lapelR.rotation.z = 0.22;
      group.add(lapelR);
    }

    // Bottom styling (smooth draped skirts & sculpted trousers/shorts)
    const hipSpanForBottom = (masc: boolean) => (masc ? 0.095 : 0.075);
    const skirtWaistR = torsoRadiusWaist * 1.04;
    if (custom.bottomStyle === 'pleated_skirt' || custom.bottomStyle === 'skirt') {
      const skirtGeo = createSmoothSkirtGeo(skirtWaistR, 0.265, 0.18);
      const skirt = new THREE.Mesh(skirtGeo, bottomMat);
      skirt.position.set(0, 0.33, 0);
      skirt.castShadow = true;
      group.add(skirt);
    } else if (custom.bottomStyle === 'long_skirt') {
      const skirtGeo = createSmoothSkirtGeo(skirtWaistR, 0.31, 0.30);
      const skirt = new THREE.Mesh(skirtGeo, bottomMat);
      skirt.position.set(0, 0.26, 0);
      skirt.castShadow = true;
      group.add(skirt);
    } else if (custom.bottomStyle === 'wide_leg') {
      const flareL = new THREE.Mesh(createSmoothSkirtGeo(0.058, 0.105, 0.16), bottomMat);
      flareL.position.set(-hipSpanForBottom(isMasculine), 0.14, 0);
      group.add(flareL);
      const flareR = new THREE.Mesh(createSmoothSkirtGeo(0.058, 0.105, 0.16), bottomMat);
      flareR.position.set(hipSpanForBottom(isMasculine), 0.14, 0);
      group.add(flareR);
    } else if (custom.bottomStyle === 'jeans') {
      if (custom.shoeStyle !== 'boots' && custom.shoeStyle !== 'rain_boots') {
        const cuffL = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.012, 10, 20), materials.fabricCream);
        cuffL.position.set(-hipSpanForBottom(isMasculine), 0.11, 0);
        cuffL.rotation.x = Math.PI / 2;
        group.add(cuffL);
        const cuffR = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.012, 10, 20), materials.fabricCream);
        cuffR.position.set(hipSpanForBottom(isMasculine), 0.11, 0);
        cuffR.rotation.x = Math.PI / 2;
        group.add(cuffR);
      }
    } else if (custom.bottomStyle === 'cargo_pants') {
      const p1 = createSmoothCapsuleMesh(0.025, 0.07, bottomMat);
      p1.position.set(-(hipSpanForBottom(isMasculine) + 0.055), 0.24, 0);
      group.add(p1);
      const p2 = createSmoothCapsuleMesh(0.025, 0.07, bottomMat);
      p2.position.set(hipSpanForBottom(isMasculine) + 0.055, 0.24, 0);
      group.add(p2);
    } else if (custom.bottomStyle === 'sweatpants') {
      const cuffL = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.014, 10, 20), bottomMat);
      cuffL.position.set(-hipSpanForBottom(isMasculine), 0.11, 0);
      cuffL.rotation.x = Math.PI / 2;
      group.add(cuffL);
      const cuffR = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.014, 10, 20), bottomMat);
      cuffR.position.set(hipSpanForBottom(isMasculine), 0.11, 0);
      cuffR.rotation.x = Math.PI / 2;
      group.add(cuffR);
    } else if (custom.bottomStyle === 'overalls_shorts' && topStyle !== 'dungarees') {
      const bib = new THREE.Mesh(
        createSmoothTorsoGeo(torsoRadiusTop * 1.06, midTorsoR * 1.06, torsoRadiusWaist * 1.06, 0.20, -0.56, 1.12),
        bottomMat
      );
      bib.position.set(0, 0.48, 0);
      group.add(bib);
      const sxAbs = isMasculine ? 0.105 : 0.085;
      const zShoulderOutside = Math.sqrt(Math.max(0.01, torsoRadiusTop * torsoRadiusTop - sxAbs * sxAbs)) + 0.022;
      const zWaistOutside = Math.sqrt(Math.max(0.01, torsoRadiusWaist * torsoRadiusWaist - sxAbs * sxAbs)) + 0.018;
      const topY = isMasculine ? 0.695 : 0.66;
      for (const sx of [-sxAbs, sxAbs]) {
        const strapCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx, 0.50, zWaistOutside),
          new THREE.Vector3(sx, 0.59, zShoulderOutside),
          new THREE.Vector3(sx, topY + 0.018, 0),
          new THREE.Vector3(sx, 0.59, -zShoulderOutside),
          new THREE.Vector3(sx, 0.405, -zWaistOutside),
        ]);
        const strapMesh = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 24, 0.016, 8, false), bottomMat);
        group.add(strapMesh);
      }
    }
  }

  // Crossbody Shoulder Bag Accessory (fitted diagonal strap + hip-cleared satchel)
  if (custom.accessory === 'shoulder_bag') {
    const strap = new THREE.Mesh(
      new THREE.TorusGeometry(isMasculine ? 0.248 : 0.205, 0.016, 10, 26),
      materials.woodDark
    );
    strap.position.set(0, 0.51, 0);
    strap.rotation.set(Math.PI / 2.2, 0.52, 0);
    group.add(strap);
    const bagX = isMasculine ? 0.22 : 0.185;
    const pouch = createSmoothCapsuleMesh(0.048, 0.12, materials.woodDark);
    pouch.position.set(bagX, 0.36, -0.05);
    pouch.rotation.z = -0.12;
    group.add(pouch);
    const flap = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), materials.brassGold);
    flap.position.set(bagX + 0.025, 0.37, -0.015);
    group.add(flap);
  }

  // Cozy Scarf Accessory (snug neck ring + chest-hugging tail)
  if (custom.accessory === 'cozy_scarf') {
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.042, 12, 24), materials.terracotta);
    scarf.position.set(0, 0.665, 0);
    scarf.rotation.x = Math.PI / 2;
    group.add(scarf);
    const scarfTail = createSmoothCapsuleMesh(0.028, 0.17, materials.terracotta);
    scarfTail.position.set(0.06, 0.55, (isMasculine ? 0.22 : 0.175) + 0.015);
    scarfTail.rotation.set(-0.15, 0, -0.12);
    scarfTail.scale.set(1.1, 1.0, 0.5);
    group.add(scarfTail);
  }

  // 2. Chibi Rounded Head Pivot Group
  const headPivot = new THREE.Group();
  headPivot.name = 'char_head';
  headPivot.position.set(0, 0.86, 0);

  const headGeo = new THREE.SphereGeometry(0.25, 32, 24);
  const head = new THREE.Mesh(headGeo, skinMat);
  head.scale.set(1.03, 0.96, 0.98);
  head.castShadow = true;
  headPivot.add(head);

  addCuteChibiEars(headPivot, skinMat, 0.248);

  // Rosy Cheek Blushes
  const blushRadius = custom.expression === 'shy_blush' ? 0.048 : 0.038;
  const blushL = new THREE.Mesh(new THREE.CircleGeometry(blushRadius, 18), materials.blushPink);
  blushL.position.set(-0.135, -0.035, 0.218);
  blushL.rotation.y = -0.32;
  headPivot.add(blushL);

  const blushR = new THREE.Mesh(new THREE.CircleGeometry(blushRadius, 18), materials.blushPink);
  blushR.position.set(0.135, -0.035, 0.218);
  blushR.rotation.y = 0.32;
  headPivot.add(blushR);

  // Eyes & Expressions
  if (custom.expression === 'cheerful') {
    const eyeArcL = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 16, Math.PI), materials.woodDark);
    eyeArcL.position.set(-0.085, 0.03, 0.238);
    headPivot.add(eyeArcL);

    const eyeArcR = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 16, Math.PI), materials.woodDark);
    eyeArcR.position.set(0.085, 0.03, 0.238);
    headPivot.add(eyeArcR);
  } else if (custom.expression === 'calm') {
    const eyeLineL = createSmoothCapsuleMesh(0.007, 0.055, materials.woodDark);
    eyeLineL.position.set(-0.085, 0.02, 0.242);
    eyeLineL.rotation.z = Math.PI / 2 + 0.05;
    headPivot.add(eyeLineL);

    const eyeLineR = createSmoothCapsuleMesh(0.007, 0.055, materials.woodDark);
    eyeLineR.position.set(0.085, 0.02, 0.242);
    eyeLineR.rotation.z = Math.PI / 2 - 0.05;
    headPivot.add(eyeLineR);
  } else if (custom.expression === 'winking') {
    const winkL = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 16, Math.PI), materials.woodDark);
    winkL.position.set(-0.085, 0.025, 0.238);
    headPivot.add(winkL);

    addSparkleEye(headPivot, 0.085, 0.02, 0.228, 0.035, eyeMat);
  } else {
    addSparkleEye(headPivot, -0.085, 0.02, 0.228, 0.035, eyeMat);
    addSparkleEye(headPivot, 0.085, 0.02, 0.228, 0.035, eyeMat);
  }

  // Friendly Smile Mouth
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.007, 8, 16, Math.PI), materials.woodDark);
  smile.position.set(0, -0.045, 0.238);
  smile.rotation.z = Math.PI;
  headPivot.add(smile);

  // Hairstyle Variations with Hat Priority Layering
  const hairStyle = custom.hairStyle || 'bob_cut';
  const hasHeadCovering =
    custom.accessory === 'beanie' ||
    custom.accessory === 'sun_hat' ||
    custom.accessory === 'beret' ||
    custom.accessory === 'straw_boater';

  // Base scalp cap (hemisphere tilted back so it never pokes into face/eyes)
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.262, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCap.position.set(0, 0.035, -0.025);
  hairCap.rotation.x = -0.45;
  hairCap.scale.set(1.04, 0.98, 1.03);
  headPivot.add(hairCap);

  const hasEarmuffs = custom.accessory === 'earmuffs';
  const sideStrandX = hasEarmuffs ? 0.215 : 0.245;
  const sideStrandZ = hasEarmuffs ? 0.095 : 0.035;
  const bangOffsetY = hasHeadCovering ? -0.025 : 0;

  if (hairStyle === 'short_tidy') {
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.092, 16, 14), hairMat);
    b1.position.set(-0.08, 0.17 + bangOffsetY, 0.175);
    b1.scale.set(1.1, 0.85, 0.82);
    headPivot.add(b1);
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 14), hairMat);
    b2.position.set(0.05, 0.17 + bangOffsetY, 0.185);
    b2.scale.set(1.1, 0.85, 0.82);
    headPivot.add(b2);
  } else if (hairStyle === 'bob_cut') {
    const strandL = createSmoothCapsuleMesh(0.052, 0.24, hairMat);
    strandL.position.set(-sideStrandX, -0.02, sideStrandZ);
    strandL.rotation.z = -0.10;
    headPivot.add(strandL);
    const strandR = createSmoothCapsuleMesh(0.052, 0.24, hairMat);
    strandR.position.set(sideStrandX, -0.02, sideStrandZ);
    strandR.rotation.z = 0.10;
    headPivot.add(strandR);
    const bangs = new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 14), hairMat);
    bangs.position.set(0.02, 0.17 + bangOffsetY, 0.165);
    bangs.scale.set(1.38, 0.72, 0.8);
    headPivot.add(bangs);
  } else if (hairStyle === 'curly_soft') {
    const curlOffsets = hasHeadCovering
      ? [
          [-0.15, 0.12, 0.14],
          [0.15, 0.12, 0.14],
          [-0.22, 0.04, 0.05],
          [0.22, 0.04, 0.05],
          [-0.15, 0.08, -0.17],
          [0.15, 0.08, -0.17],
        ]
      : [
          [-0.14, 0.18, 0.14],
          [0.14, 0.18, 0.14],
          [0, 0.22, 0.12],
          [-0.22, 0.06, 0.04],
          [0.22, 0.06, 0.04],
          [-0.15, 0.12, -0.18],
          [0.15, 0.12, -0.18],
        ];
    curlOffsets.forEach(([cx, cy, cz]) => {
      const curl = new THREE.Mesh(new THREE.SphereGeometry(hasHeadCovering ? 0.072 : 0.092, 16, 14), hairMat);
      curl.position.set(cx, cy, cz);
      headPivot.add(curl);
    });
  } else if (hairStyle === 'wavy_long') {
    const longBack = new THREE.Mesh(createSmoothSkirtGeo(0.14, 0.20, 0.36), hairMat);
    longBack.position.set(0, -0.12, -0.16);
    longBack.rotation.x = 0.15;
    headPivot.add(longBack);
    const strandL = createSmoothCapsuleMesh(0.048, 0.34, hairMat);
    strandL.position.set(-sideStrandX, -0.06, sideStrandZ);
    strandL.rotation.z = -0.10;
    headPivot.add(strandL);
    const strandR = createSmoothCapsuleMesh(0.048, 0.34, hairMat);
    strandR.position.set(sideStrandX, -0.06, sideStrandZ);
    strandR.rotation.z = 0.10;
    headPivot.add(strandR);
  } else if (hairStyle === 'ponytail') {
    const tieY = hasHeadCovering ? 0.04 : 0.18;
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 10, 20), materials.terracotta);
    tie.position.set(0, tieY, -0.25);
    headPivot.add(tie);
    const tailMesh = createSmoothCapsuleMesh(0.055, 0.30, hairMat);
    tailMesh.position.set(0, tieY - 0.12, -0.31);
    tailMesh.rotation.x = -0.45;
    headPivot.add(tailMesh);
  } else if (hairStyle === 'double_buns' || hairStyle === 'space_buns') {
    if (!hasHeadCovering) {
      const bunL = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 16), hairMat);
      bunL.position.set(-0.19, 0.26, -0.04);
      headPivot.add(bunL);
      const bunR = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 16), hairMat);
      bunR.position.set(0.19, 0.26, -0.04);
      headPivot.add(bunR);
      if (hairStyle === 'space_buns') {
        const ringL = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.012, 8, 18), materials.terracotta);
        ringL.position.set(-0.17, 0.21, -0.03);
        ringL.rotation.set(Math.PI / 2, 0.35, 0);
        headPivot.add(ringL);
        const ringR = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.012, 8, 18), materials.terracotta);
        ringR.position.set(0.17, 0.21, -0.03);
        ringR.rotation.set(Math.PI / 2, -0.35, 0);
        headPivot.add(ringR);
      }
    }
  } else if (hairStyle === 'messy_shag') {
    if (!hasHeadCovering) {
      const tuft1 = createSmoothCapsuleMesh(0.052, 0.14, hairMat);
      tuft1.position.set(-0.11, 0.25, 0.05);
      tuft1.rotation.z = 0.42;
      headPivot.add(tuft1);
      const tuft2 = createSmoothCapsuleMesh(0.052, 0.15, hairMat);
      tuft2.position.set(0.11, 0.25, 0.05);
      tuft2.rotation.z = -0.42;
      headPivot.add(tuft2);
      const tuft3 = createSmoothCapsuleMesh(0.048, 0.13, hairMat);
      tuft3.position.set(0, 0.27, -0.05);
      tuft3.rotation.x = -0.35;
      headPivot.add(tuft3);
    }
  } else if (hairStyle === 'straight_bangs') {
    // Smooth curved straight bangs hugging the forehead + capsule side locks
    const straightFringe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.218, 0.218, 0.068, 24, 1, false, -0.78, 1.56),
      hairMat
    );
    straightFringe.position.set(0, 0.145, 0.0);
    headPivot.add(straightFringe);
    const sL = createSmoothCapsuleMesh(0.044, 0.26, hairMat);
    sL.position.set(-0.245, -0.03, 0.035);
    headPivot.add(sL);
    const sR = createSmoothCapsuleMesh(0.044, 0.26, hairMat);
    sR.position.set(0.245, -0.03, 0.035);
    headPivot.add(sR);
  } else if (hairStyle === 'side_braid') {
    // Smooth side braid draped cleanly over shoulder
    const braidBack = new THREE.Mesh(createSmoothSkirtGeo(0.13, 0.16, 0.24), hairMat);
    braidBack.position.set(0, -0.04, -0.16);
    braidBack.rotation.x = 0.14;
    headPivot.add(braidBack);
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 14), hairMat);
      seg.position.set(0.22 + i * 0.01, 0.0 - i * 0.065, 0.08 + i * 0.02);
      headPivot.add(seg);
    }
    const braidBand = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.01, 10, 18), materials.terracotta);
    braidBand.position.set(0.25, -0.25, 0.15);
    headPivot.add(braidBand);
  } else if (hairStyle === 'fluffy_afro') {
    // Volumetric soft afro puff shifted behind the face so eyes/smile stay 100% clear
    const afroRadius = hasHeadCovering ? 0.265 : 0.295;
    const afro = new THREE.Mesh(new THREE.SphereGeometry(afroRadius, 28, 22), hairMat);
    afro.position.set(0, hasHeadCovering ? 0.06 : 0.105, -0.085);
    afro.scale.set(1.08, 1.02, 0.96);
    headPivot.add(afro);
  } else if (hairStyle === 'undercut') {
    if (!hasHeadCovering) {
      const sweptTop = createSmoothCapsuleMesh(0.105, 0.28, hairMat);
      sweptTop.position.set(0.02, 0.23, 0.01);
      sweptTop.rotation.set(Math.PI / 2 - 0.12, 0, -0.14);
      sweptTop.scale.set(1.05, 1.0, 0.68);
      headPivot.add(sweptTop);
    }
  } else if (hairStyle === 'pixie_cut') {
    const pixie1 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 16, 14), hairMat);
    pixie1.position.set(-0.10, 0.18, 0.15);
    pixie1.scale.set(1.1, 0.85, 0.9);
    headPivot.add(pixie1);
    const pixie2 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 14), hairMat);
    pixie2.position.set(0.08, 0.19, 0.14);
    pixie2.scale.set(1.1, 0.85, 0.9);
    headPivot.add(pixie2);
  } else if (hairStyle === 'half_updo') {
    const backLocks = new THREE.Mesh(createSmoothSkirtGeo(0.14, 0.19, 0.32), hairMat);
    backLocks.position.set(0, -0.10, -0.16);
    backLocks.rotation.x = 0.14;
    headPivot.add(backLocks);
    if (!hasHeadCovering) {
      const topBun = new THREE.Mesh(new THREE.SphereGeometry(0.09, 18, 16), hairMat);
      topBun.position.set(0, 0.25, -0.10);
      headPivot.add(topBun);
    }
  } else if (hairStyle === 'low_ponytail') {
    const lowTie = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.014, 10, 20), materials.terracotta);
    lowTie.position.set(0, -0.01, -0.25);
    headPivot.add(lowTie);
    const lowTail = createSmoothCapsuleMesh(0.052, 0.28, hairMat);
    lowTail.position.set(0, -0.13, -0.29);
    lowTail.rotation.x = -0.32;
    headPivot.add(lowTail);
  } else if (hairStyle === 'wavy_bob') {
    const wL = createSmoothCapsuleMesh(0.058, 0.24, hairMat);
    wL.position.set(-0.245, -0.03, 0.03);
    wL.rotation.z = -0.14;
    headPivot.add(wL);
    const wR = createSmoothCapsuleMesh(0.058, 0.24, hairMat);
    wR.position.set(0.245, -0.03, 0.03);
    wR.rotation.z = 0.14;
    headPivot.add(wR);
    const curlTipL = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 12), hairMat);
    curlTipL.position.set(-0.255, -0.14, 0.03);
    headPivot.add(curlTipL);
    const curlTipR = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 12), hairMat);
    curlTipR.position.set(0.255, -0.14, 0.03);
    headPivot.add(curlTipR);
  }

  // Accessories on Head
  if (custom.accessory === 'wire_glasses') {
    const frameL = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 10, 20), materials.brassGold);
    frameL.position.set(-0.085, 0.02, 0.242);
    headPivot.add(frameL);
    const frameR = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 10, 20), materials.brassGold);
    frameR.position.set(0.085, 0.02, 0.242);
    headPivot.add(frameR);
    const bridge = createSmoothCapsuleMesh(0.007, 0.06, materials.brassGold);
    bridge.position.set(0, 0.02, 0.25);
    bridge.rotation.z = Math.PI / 2;
    headPivot.add(bridge);
    for (const side of [-1, 1]) {
      const arm = createSmoothCapsuleMesh(0.006, 0.24, materials.brassGold);
      arm.position.set(side * 0.195, 0.02, 0.125);
      arm.rotation.x = Math.PI / 2;
      arm.rotation.y = side * 0.42;
      headPivot.add(arm);
    }
  } else if (custom.accessory === 'sunglasses') {
    const lensL = createSmoothCapsuleMesh(0.032, 0.09, materials.darkCharcoal);
    lensL.rotation.z = Math.PI / 2;
    lensL.scale.set(1.0, 1.0, 0.35);
    lensL.position.set(-0.085, 0.02, 0.242);
    headPivot.add(lensL);
    const lensR = createSmoothCapsuleMesh(0.032, 0.09, materials.darkCharcoal);
    lensR.rotation.z = Math.PI / 2;
    lensR.scale.set(1.0, 1.0, 0.35);
    lensR.position.set(0.085, 0.02, 0.242);
    headPivot.add(lensR);
    const bridge = createSmoothCapsuleMesh(0.008, 0.05, materials.darkCharcoal);
    bridge.position.set(0, 0.03, 0.242);
    bridge.rotation.z = Math.PI / 2;
    headPivot.add(bridge);
    for (const side of [-1, 1]) {
      const arm = createSmoothCapsuleMesh(0.007, 0.24, materials.darkCharcoal);
      arm.position.set(side * 0.195, 0.02, 0.125);
      arm.rotation.x = Math.PI / 2;
      arm.rotation.y = side * 0.42;
      headPivot.add(arm);
    }
  } else if (custom.accessory === 'beret') {
    const beretMat = new THREE.MeshStandardMaterial({ color: 0x933b49, roughness: 0.7 });
    const beretDisc = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16), beretMat);
    beretDisc.position.set(0.04, 0.22, -0.02);
    beretDisc.scale.set(1.08, 0.30, 1.08);
    beretDisc.rotation.z = -0.22;
    headPivot.add(beretDisc);
    const stalk = createSmoothCapsuleMesh(0.012, 0.05, beretMat);
    stalk.position.set(0.05, 0.28, -0.02);
    headPivot.add(stalk);
  } else if (custom.accessory === 'sun_hat') {
    const strawMat = new THREE.MeshStandardMaterial({ color: 0xedd6a4, roughness: 0.85 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.028, 32), strawMat);
    brim.position.set(0, 0.20, -0.02);
    headPivot.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.14, 24), strawMat);
    crown.position.set(0, 0.28, -0.02);
    headPivot.add(crown);
    const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.018, 10, 24), materials.terracotta);
    ribbon.position.set(0, 0.22, -0.02);
    ribbon.rotation.x = Math.PI / 2;
    headPivot.add(ribbon);
  } else if (custom.accessory === 'cat_ears') {
    const earBoost = hairStyle === 'fluffy_afro' && !hasHeadCovering ? 0.095 : 0;
    const earBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.278 + earBoost * 0.55, 0.012, 8, 28, Math.PI),
      materials.woodDark
    );
    earBand.position.set(0, 0.03 + earBoost * 0.45, hairStyle === 'fluffy_afro' ? -0.05 : 0.01);
    headPivot.add(earBand);
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.11, 16), hairMat);
    earL.position.set(-0.155, 0.28 + earBoost, hairStyle === 'fluffy_afro' ? -0.04 : 0.01);
    earL.rotation.z = 0.35;
    headPivot.add(earL);
    const earR = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.11, 16), hairMat);
    earR.position.set(0.155, 0.28 + earBoost, hairStyle === 'fluffy_afro' ? -0.04 : 0.01);
    earR.rotation.z = -0.35;
    headPivot.add(earR);
  } else if (custom.accessory === 'flower_clip') {
    const surfaceBoost = hairStyle === 'fluffy_afro' ? 0.055 : hairStyle === 'curly_soft' ? 0.025 : 0;
    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 14), materials.blushPink);
    flower.position.set(0.20 + surfaceBoost, 0.14 + surfaceBoost * 0.5, 0.15);
    headPivot.add(flower);
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), materials.brassGold);
    center.position.set(0.21 + surfaceBoost, 0.14 + surfaceBoost * 0.5, 0.18);
    headPivot.add(center);
  } else if (custom.accessory === 'hair_bow') {
    const bowBoost = hairStyle === 'fluffy_afro' ? 0.08 : hairStyle === 'curly_soft' ? 0.025 : 0;
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), materials.terracotta);
    bowKnot.position.set(-0.16 - bowBoost * 0.4, 0.22 + bowBoost, 0.13);
    headPivot.add(bowKnot);
    const bowL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), materials.terracotta);
    bowL.scale.set(1.2, 0.85, 0.6);
    bowL.position.set(-0.19 - bowBoost * 0.4, 0.225 + bowBoost, 0.12);
    bowL.rotation.z = 0.3;
    headPivot.add(bowL);
    const bowR = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), materials.terracotta);
    bowR.scale.set(1.2, 0.85, 0.6);
    bowR.position.set(-0.13 - bowBoost * 0.4, 0.215 + bowBoost, 0.13);
    bowR.rotation.z = -0.3;
    headPivot.add(bowR);
  } else if (custom.accessory === 'hair_clips') {
    const clipBoost = hairStyle === 'fluffy_afro' ? 0.065 : hairStyle === 'curly_soft' ? 0.025 : 0;
    const clip1 = createSmoothCapsuleMesh(0.008, 0.042, materials.terracotta);
    clip1.position.set(-0.18 - clipBoost, 0.16 + clipBoost * 0.5, 0.16 + clipBoost);
    clip1.rotation.z = Math.PI / 2 - 0.3;
    headPivot.add(clip1);
    const clip2 = createSmoothCapsuleMesh(0.008, 0.042, materials.brassGold);
    clip2.position.set(-0.18 - clipBoost, 0.13 + clipBoost * 0.5, 0.16 + clipBoost);
    clip2.rotation.z = Math.PI / 2 - 0.3;
    headPivot.add(clip2);
  } else if (custom.accessory === 'beanie') {
    const beanieCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.275, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.52),
      materials.roofBurgundy
    );
    beanieCap.position.set(0, 0.09, -0.025);
    beanieCap.rotation.x = -0.35;
    beanieCap.scale.set(1.04, 1.05, 1.04);
    headPivot.add(beanieCap);
    const beanieCuff = new THREE.Mesh(new THREE.TorusGeometry(0.258, 0.028, 10, 26), materials.roofBurgundy);
    beanieCuff.position.set(0, 0.125, -0.015);
    beanieCuff.rotation.x = Math.PI / 2 - 0.35;
    headPivot.add(beanieCuff);
    const pompom = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 14), materials.fabricCream);
    pompom.position.set(0, 0.37, -0.10);
    headPivot.add(pompom);
  } else if (custom.accessory === 'straw_boater') {
    const strawMat = new THREE.MeshStandardMaterial({ color: 0xedd6a4, roughness: 0.85 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.024, 32), strawMat);
    brim.position.set(0, 0.21, -0.02);
    headPivot.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.10, 28), strawMat);
    crown.position.set(0, 0.26, -0.02);
    headPivot.add(crown);
    const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.242, 0.016, 10, 28), materials.roofBurgundy);
    ribbon.position.set(0, 0.23, -0.02);
    ribbon.rotation.x = Math.PI / 2;
    headPivot.add(ribbon);
  } else if (custom.accessory === 'earmuffs') {
    const muffBand = new THREE.Mesh(new THREE.TorusGeometry(0.282, 0.015, 10, 28, Math.PI), materials.woodDark);
    muffBand.position.set(0, 0.02, 0);
    headPivot.add(muffBand);
    const muffL = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 14), materials.cushionRose);
    muffL.scale.set(0.75, 1.0, 1.0);
    muffL.position.set(-0.272, -0.01, 0);
    headPivot.add(muffL);
    const muffR = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 14), materials.cushionRose);
    muffR.scale.set(0.75, 1.0, 1.0);
    muffR.position.set(0.272, -0.01, 0);
    headPivot.add(muffR);
  }

  group.add(headPivot);

  // 3. Left Arm Pivot Group (shoulder ball + smooth capsule)
  const armClearance = isDress || isSkirtBottom ? 0.14 : 0.06;
  const shoulderRadius = isMasculine ? 0.056 : 0.048;
  const armLPivot = new THREE.Group();
  armLPivot.name = 'char_arm_l';
  armLPivot.position.set(-armSpan, armY, 0.02);
  armLPivot.rotation.z = -armClearance;

  const shoulderL = new THREE.Mesh(new THREE.SphereGeometry(shoulderRadius, 16, 14), topMat);
  armLPivot.add(shoulderL);

  const armLUpper = createSmoothCapsuleMesh(
    isMasculine ? 0.052 : 0.044,
    isShortSleeve ? 0.13 : 0.25,
    topMat
  );
  armLUpper.position.set(0, isShortSleeve ? -0.05 : -0.105, 0);
  armLPivot.add(armLUpper);

  if (isShortSleeve) {
    const armLLower = createSmoothCapsuleMesh(isMasculine ? 0.045 : 0.039, 0.14, skinMat);
    armLLower.position.set(0, -0.165, 0);
    armLPivot.add(armLLower);
  }

  const handL = new THREE.Mesh(new THREE.SphereGeometry(isMasculine ? 0.046 : 0.040, 16, 14), skinMat);
  handL.position.set(0, -0.24, 0);
  armLPivot.add(handL);
  if (!isDress && custom.topStyle === 'long_sleeve') {
    const cuffL = new THREE.Mesh(new THREE.TorusGeometry(isMasculine ? 0.052 : 0.044, 0.011, 10, 20), topMat);
    cuffL.position.set(0, -0.20, 0);
    cuffL.rotation.x = Math.PI / 2;
    armLPivot.add(cuffL);
  }
  group.add(armLPivot);

  // 4. Right Arm Pivot Group (shoulder ball + smooth capsule)
  const armRPivot = new THREE.Group();
  armRPivot.name = 'char_arm_r';
  armRPivot.position.set(armSpan, armY, 0.02);
  armRPivot.rotation.z = armClearance;

  const shoulderR = new THREE.Mesh(new THREE.SphereGeometry(shoulderRadius, 16, 14), topMat);
  armRPivot.add(shoulderR);

  const armRUpper = createSmoothCapsuleMesh(
    isMasculine ? 0.052 : 0.044,
    isShortSleeve ? 0.13 : 0.25,
    topMat
  );
  armRUpper.position.set(0, isShortSleeve ? -0.05 : -0.105, 0);
  armRPivot.add(armRUpper);

  if (isShortSleeve) {
    const armRLower = createSmoothCapsuleMesh(isMasculine ? 0.045 : 0.039, 0.14, skinMat);
    armRLower.position.set(0, -0.165, 0);
    armRPivot.add(armRLower);
  }

  const handR = new THREE.Mesh(new THREE.SphereGeometry(isMasculine ? 0.046 : 0.040, 16, 14), skinMat);
  handR.position.set(0, -0.24, 0);
  armRPivot.add(handR);
  if (!isDress && custom.topStyle === 'long_sleeve') {
    const cuffR = new THREE.Mesh(new THREE.TorusGeometry(isMasculine ? 0.052 : 0.044, 0.011, 10, 20), topMat);
    cuffR.position.set(0, -0.20, 0);
    cuffR.rotation.x = Math.PI / 2;
    armRPivot.add(cuffR);
  }
  group.add(armRPivot);

  // 5. Left Leg Pivot at hip (smooth capsule)
  const hipSpan = isMasculine ? 0.095 : 0.075;
  const isShorts = !isDress && (custom.bottomStyle === 'shorts' || custom.bottomStyle === 'overalls_shorts');
  const isBareLeg =
    isDress ||
    isShorts ||
    custom.bottomStyle === 'pleated_skirt' ||
    custom.bottomStyle === 'skirt' ||
    custom.bottomStyle === 'long_skirt';
  const legLPivot = new THREE.Group();
  legLPivot.name = 'char_leg_l';
  legLPivot.position.set(-hipSpan, 0.30, 0);

  const legLUpper = createSmoothCapsuleMesh(
    isShorts ? 0.066 : 0.056,
    isBareLeg ? 0.13 : 0.25,
    isBareLeg ? (isShorts ? bottomMat : skinMat) : bottomMat
  );
  legLUpper.position.set(0, isBareLeg ? -0.06 : -0.115, 0);
  legLPivot.add(legLUpper);

  if (isShorts) {
    const shortsCuffL = new THREE.Mesh(new THREE.TorusGeometry(0.063, 0.011, 10, 20), bottomMat);
    shortsCuffL.position.set(0, -0.115, 0);
    shortsCuffL.rotation.x = Math.PI / 2;
    legLPivot.add(shortsCuffL);
  }

  if (isBareLeg) {
    const legLLower = createSmoothCapsuleMesh(0.050, 0.14, skinMat);
    legLLower.position.set(0, -0.175, 0);
    legLPivot.add(legLLower);
    if (custom.shoeStyle !== 'sandals') {
      const sockL = createSmoothCapsuleMesh(0.052, 0.06, sockMat);
      sockL.position.set(0, -0.22, 0);
      legLPivot.add(sockL);
    }
  }

  // Helper to build distinctly recognizable 3D footwear models
  const attachFootwear = (
    legPivot: THREE.Group,
    style: string,
    isRight: boolean
  ) => {
    const flip = isRight ? 1 : -1;

    if (style === 'sneakers') {
      addRoundedBootOrShoe(legPivot, shoeMat, sockMat, -0.265);
      // Sneaker tongue
      const tongue = createSmoothCapsuleMesh(0.025, 0.055, sockMat);
      tongue.position.set(0, -0.22, 0.045);
      tongue.rotation.x = -0.3;
      legPivot.add(tongue);
      // Crisp white laces
      for (let l = 0; l < 3; l++) {
        const lace = createSmoothCapsuleMesh(0.0045, 0.042, sockMat);
        lace.position.set(0, -0.235 + l * 0.011, 0.04 + l * 0.015);
        lace.rotation.z = Math.PI / 2;
        legPivot.add(lace);
      }
    } else if (style === 'boots') {
      addRoundedBootOrShoe(legPivot, shoeMat, materials.woodDark, -0.265);
      // High smooth boot shaft going up the calf (wider than pants to prevent Z-fighting)
      const shaft = createSmoothCapsuleMesh(0.062, 0.15, shoeMat);
      shaft.position.set(0, -0.165, 0);
      legPivot.add(shaft);
      // Folded cuff / top collar
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.012, 10, 20), materials.woodCedar);
      collar.position.set(0, -0.10, 0);
      collar.rotation.x = Math.PI / 2;
      legPivot.add(collar);
      // Brass side buckle
      const buckle = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), materials.brassGold);
      buckle.position.set(flip * 0.048, -0.22, 0.01);
      legPivot.add(buckle);
    } else if (style === 'sandals') {
      // Thin cork/leather footbed
      const footbed = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.018, 0.155), materials.woodOak);
      footbed.position.set(0, -0.295, 0.02);
      footbed.castShadow = true;
      legPivot.add(footbed);

      // Visible bare foot
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.045, 0.14), skinMat);
      foot.position.set(0, -0.27, 0.02);
      legPivot.add(foot);

      // Wide front toe strap
      const toeStrap = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.014, 0.035), shoeMat);
      toeStrap.position.set(0, -0.255, 0.065);
      legPivot.add(toeStrap);

      // Criss-cross instep straps
      const cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.012, 0.018), shoeMat);
      cross1.position.set(0, -0.252, 0.02);
      cross1.rotation.y = 0.3;
      legPivot.add(cross1);

      // Ankle cuff strap with brass stud
      const ankleStrap = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.009, 6, 12), shoeMat);
      ankleStrap.position.set(0, -0.22, 0);
      ankleStrap.rotation.x = Math.PI / 2;
      legPivot.add(ankleStrap);

      const stud = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), materials.brassGold);
      stud.position.set(flip * 0.052, -0.22, 0);
      legPivot.add(stud);
    } else if (style === 'flats') {
      // Thin delicate sole
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.014, 0.15), materials.woodDark);
      sole.position.set(0, -0.295, 0.02);
      sole.castShadow = true;
      legPivot.add(sole);

      // Scooped low vamp revealing instep
      const toeBox = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.045, 0.075), shoeMat);
      toeBox.position.set(0, -0.272, 0.065);
      toeBox.castShadow = true;
      legPivot.add(toeBox);

      // Heel cup at back
      const heelCup = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.045, 0.05), shoeMat);
      heelCup.position.set(0, -0.272, -0.035);
      legPivot.add(heelCup);

      // Dainty ribbon bow on the toe
      const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), materials.terracotta);
      bowCenter.position.set(0, -0.245, 0.085);
      legPivot.add(bowCenter);
      const loopL = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.035, 6), materials.terracotta);
      loopL.position.set(-0.02, -0.245, 0.085);
      loopL.rotation.z = Math.PI / 2;
      legPivot.add(loopL);
      const loopR = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.035, 6), materials.terracotta);
      loopR.position.set(0.02, -0.245, 0.085);
      loopR.rotation.z = -Math.PI / 2;
      legPivot.add(loopR);
    } else if (style === 'loafers') {
      // Welted sole with block heel
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.02, 0.155), materials.woodDark);
      sole.position.set(0, -0.292, 0.02);
      sole.castShadow = true;
      legPivot.add(sole);

      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.018, 0.05), materials.woodDark);
      heel.position.set(0, -0.298, -0.03);
      legPivot.add(heel);

      // Loafer body with stitched apron
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.062, 0.145), shoeMat);
      upper.position.set(0, -0.255, 0.02);
      upper.castShadow = true;
      legPivot.add(upper);

      // Saddle bridge strap across instep
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.016, 0.03), shoeMat);
      saddle.position.set(0, -0.23, 0.04);
      legPivot.add(saddle);

      // Gold penny slot hardware
      const pennySlot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.012, 0.034), materials.brassGold);
      pennySlot.position.set(0, -0.228, 0.04);
      legPivot.add(pennySlot);
    } else if (style === 'rain_boots') {
      // Thick waterproof sole
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.094, 0.032, 0.165), materials.sunflowerGold);
      sole.position.set(0, -0.29, 0.02);
      legPivot.add(sole);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.090, 0.075, 0.155), shoeMat);
      foot.position.set(0, -0.25, 0.02);
      legPivot.add(foot);

      // Tall shiny shaft (wider than pants to prevent Z-fighting)
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.061, 0.16, 16), shoeMat);
      shaft.position.set(0, -0.14, 0);
      legPivot.add(shaft);

      // Top contrast rim
      const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.012, 6, 12), materials.sunflowerGold);
      topRim.position.set(0, -0.06, 0);
      topRim.rotation.x = Math.PI / 2;
      legPivot.add(topRim);
    } else if (style === 'clogs') {
      // Thick carved wooden rocker sole
      const woodPlatform = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.042, 0.16), materials.woodOak);
      woodPlatform.position.set(0, -0.282, 0.02);
      woodPlatform.castShadow = true;
      legPivot.add(woodPlatform);

      // Leather rounded toe cap
      const leatherCap = new THREE.Mesh(new THREE.BoxGeometry(0.090, 0.052, 0.09), shoeMat);
      leatherCap.position.set(0, -0.245, 0.055);
      legPivot.add(leatherCap);

      // Brass side rivets along sole rim
      for (let r = 0; r < 3; r++) {
        const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 6), materials.brassGold);
        rivet.position.set(flip * 0.048, -0.265, 0.02 + r * 0.03);
        legPivot.add(rivet);
      }
    } else {
      // Standard / Slip-on / Formal rounded shoe
      addRoundedBootOrShoe(legPivot, shoeMat, materials.woodDark, -0.265);
    }
  };

  attachFootwear(legLPivot, custom.shoeStyle || 'boots', false);
  group.add(legLPivot);

  // 6. Right Leg Pivot at hip (smooth capsule)
  const legRPivot = new THREE.Group();
  legRPivot.name = 'char_leg_r';
  legRPivot.position.set(hipSpan, 0.30, 0);

  const legRUpper = createSmoothCapsuleMesh(
    isShorts ? 0.066 : 0.056,
    isBareLeg ? 0.13 : 0.25,
    isBareLeg ? (isShorts ? bottomMat : skinMat) : bottomMat
  );
  legRUpper.position.set(0, isBareLeg ? -0.06 : -0.115, 0);
  legRPivot.add(legRUpper);

  if (isShorts) {
    const shortsCuffR = new THREE.Mesh(new THREE.TorusGeometry(0.063, 0.011, 10, 20), bottomMat);
    shortsCuffR.position.set(0, -0.115, 0);
    shortsCuffR.rotation.x = Math.PI / 2;
    legRPivot.add(shortsCuffR);
  }

  if (isBareLeg) {
    const legRLower = createSmoothCapsuleMesh(0.050, 0.14, skinMat);
    legRLower.position.set(0, -0.175, 0);
    legRPivot.add(legRLower);
    if (custom.shoeStyle !== 'sandals') {
      const sockR = createSmoothCapsuleMesh(0.052, 0.06, sockMat);
      sockR.position.set(0, -0.22, 0);
      legRPivot.add(sockR);
    }
  }

  attachFootwear(legRPivot, custom.shoeStyle || 'boots', true);
  group.add(legRPivot);

  group.userData = { isPlayer: true };
  return group;
}

/**
 * Creates 3D Café Exterior with 8 visible phases and cute architecture
 */
export function createCafeExteriorModel(phase: number, isCafeOpen: boolean = true): THREE.Group {
  const group = new THREE.Group();
  group.name = `cafe_exterior_phase_${phase}`;

  // Phase 1: Unbuilt Building Plot with stakes & blueprint crate
  if (phase <= 1) {
    const plot = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 2.4), materials.dirt);
    plot.position.y = 0.04;
    group.add(plot);

    [[-1.0, -1.0], [1.0, -1.0], [-1.0, 1.0], [1.0, 1.0]].forEach(([x, z]) => {
      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 6), materials.woodCedar);
      stake.position.set(x, 0.25, z);
      group.add(stake);

      const flag = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.12, 4), materials.terracotta);
      flag.position.set(x, 0.45, z);
      group.add(flag);
    });

    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.4, 0.55), materials.woodOak);
    crate.position.set(0, 0.25, 0);
    crate.castShadow = true;
    group.add(crate);

    const blueprint = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.45, 8), materials.water);
    blueprint.position.set(0, 0.48, 0);
    blueprint.rotation.z = Math.PI / 2;
    group.add(blueprint);

    // Cute wooden site signboard
    const signpost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 6), materials.woodCedar);
    signpost.position.set(0, 0.32, 1.1);
    group.add(signpost);

    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 0.06), materials.woodLight);
    signBoard.position.set(0, 0.65, 1.1);
    group.add(signBoard);

    return group;
  }

  // Phase 2 to 8: Built Café Building
  // 1. Cobblestone Foundation
  const stoneBase = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.3, 2.5), materials.stonePath);
  stoneBase.position.y = 0.15;
  stoneBase.castShadow = true;
  group.add(stoneBase);

  // 2. Main Walls (Cream Plaster / Warm Timber)
  const wallMat = phase >= 5 ? materials.creamPlaster : materials.woodLight;
  const walls = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.6, 2.3), wallMat);
  walls.position.y = 1.1;
  walls.castShadow = true;
  group.add(walls);

  // Corner timber pillars
  [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]].forEach(([x, z]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.75, 0.14), materials.woodCedar);
    post.position.set(x, 1.1, z);
    group.add(post);
  });

  // 3. Cute Sloped Roof with Rounded Gables
  const roofColor = phase >= 7 ? materials.roofBurgundy : materials.roofGreen;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.85, 1.15, 4), roofColor);
  roof.position.y = 2.45;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  group.add(roof);

  // 4. Arched Oak Door
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.95, 0.08), materials.woodDark);
  door.position.set(0, 0.75, 1.18);
  group.add(door);

  const doorHandle = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), materials.brassGold);
  doorHandle.position.set(0.18, 0.75, 1.23);
  group.add(doorHandle);

  // 5. Open / Closed Sign on Door
  const signColor = isCafeOpen ? materials.grass : materials.terracotta;
  const openClosedSign = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.04), signColor);
  openClosedSign.position.set(0, 0.95, 1.23);
  group.add(openClosedSign);

  // 6. Windows & Warm Glowing Glass
  const winGlassMat = isCafeOpen ? materials.warmGlow : materials.glass;

  // Front Windows
  if (phase >= 3) {
    const winL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.06), winGlassMat);
    winL.position.set(-0.65, 1.1, 1.16);
    group.add(winL);

    const winR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.06), winGlassMat);
    winR.position.set(0.65, 1.1, 1.16);
    group.add(winR);
  }

  // 7. Striped Fabric Awning
  if (phase >= 4) {
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.6), materials.roofBurgundy);
    awning.position.set(0, 1.5, 1.35);
    awning.rotation.x = 0.2;
    awning.castShadow = true;
    group.add(awning);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.08, 0.2), materials.fabricCream);
    stripe.position.set(0, 1.51, 1.35);
    stripe.rotation.x = 0.2;
    group.add(stripe);
  }

  // 8. Hanging Coffee Mug Sign
  if (phase >= 5) {
    const signBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.35), materials.ironBlack);
    signBar.position.set(0.85, 1.55, 1.2);
    group.add(signBar);

    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.14, 10), materials.brassGold);
    mug.position.set(0.85, 1.38, 1.32);
    group.add(mug);
  }

  // 9. Flower Boxes beneath Windows
  if (phase >= 6) {
    [[-0.65, 1.18], [0.65, 1.18]].forEach(([x, z]) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.18), materials.woodCedar);
      box.position.set(x, 0.74, z);
      group.add(box);

      const f1 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), materials.flowerPink);
      f1.position.set(x - 0.15, 0.84, z);
      group.add(f1);

      const f2 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), materials.flowerYellow);
      f2.position.set(x + 0.15, 0.84, z);
      group.add(f2);
    });
  }

  // 10. Steaming Brick Chimney
  if (phase >= 7) {
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, 0.3), materials.terracotta);
    chimney.position.set(-0.7, 2.5, -0.7);
    chimney.castShadow = true;
    group.add(chimney);

    if (isCafeOpen) {
      const puff1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), materials.fabricCream);
      puff1.position.set(-0.7, 3.05, -0.7);
      group.add(puff1);

      const puff2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), materials.fabricCream);
      puff2.position.set(-0.65, 3.25, -0.65);
      group.add(puff2);
    }
  }

  // 11. Outdoor Terrace Seating (Phase 8 Grand Opening)
  if (phase >= 8) {
    const terrace = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 1.2), materials.woodLight);
    terrace.position.set(0, 0.18, 1.6);
    group.add(terrace);

    // Little round café table on terrace
    const outTable = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 12), materials.woodOak);
    outTable.position.set(-1.0, 0.55, 1.6);
    group.add(outTable);

    const outTableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.35, 6), materials.ironBlack);
    outTableLeg.position.set(-1.0, 0.36, 1.6);
    group.add(outTableLeg);
  }

  return group;
}

/**
 * Creates 3D Café Interior Room Scene (expanded 9x7 walkable grid @ 1.0m = 9.4m x 7.4m diorama)
 * Supports live customization for Wall Paint, Floor Material/Pattern, Lighting Ambiance, and Theme.
 * Ordering counter sits at [2.05, -1.5] with a spacious walkable staff area behind it (x: 2.40..4.25).
 */
export function createCafeInteriorRoom(
  interiorPhase: number,
  themeId: string = 'wooden',
  cafeAppearance?: CafeAppearanceSettings
): THREE.Group {
  const room = new THREE.Group();
  room.name = 'cafe_interior_room';

  const theme = CAFE_THEMES.find((t) => t.id === themeId) || CAFE_THEMES[0];
  const wallOpt =
    cafeAppearance?.wallColorId && cafeAppearance.wallColorId !== 'theme_default'
      ? WALL_COLOR_OPTIONS.find((w) => w.id === cafeAppearance.wallColorId)
      : undefined;
  const floorOpt =
    cafeAppearance?.floorMaterialId && cafeAppearance.floorMaterialId !== 'theme_default'
      ? FLOOR_MATERIAL_OPTIONS.find((f) => f.id === cafeAppearance.floorMaterialId)
      : undefined;
  const lightingOpt =
    LIGHTING_AMBIANCE_OPTIONS.find((l) => l.id === cafeAppearance?.lightingId) ||
    LIGHTING_AMBIANCE_OPTIONS[0];

  const wallMat = new THREE.MeshStandardMaterial({
    color: wallOpt ? wallOpt.color : theme.wallColor,
    roughness: 0.85,
    metalness: 0.0,
  });

  const floorMat = new THREE.MeshStandardMaterial({
    color: floorOpt ? floorOpt.color : theme.floorColor,
    roughness: floorOpt?.pattern === 'tile' ? 0.45 : 0.68,
    metalness: 0.05,
  });

  const woodTrimMat = new THREE.MeshStandardMaterial({
    color: wallOpt ? wallOpt.trimColor : theme.woodColor,
    roughness: 0.7,
    metalness: 0.05,
  });

  const seamMat = new THREE.MeshStandardMaterial({
    color: floorOpt ? floorOpt.seamColor : 0x4d301c,
    roughness: 0.85,
    metalness: 0.02,
  });

  const pendantBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffeaa8,
    emissive: lightingOpt.pendantEmissive,
    emissiveIntensity: lightingOpt.pendantIntensity,
    roughness: 0.2,
  });

  // 1. Spacious Café Floor (9.4m x 7.4m covering 9x7 interior grid [-4.5..+4.5, -3.5..+3.5])
  const ROOM_W = 9.4;
  const ROOM_D = 7.4;
  const HALF_W = ROOM_W / 2; // 4.70
  const HALF_D = ROOM_D / 2; // 3.70

  const floor = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W, 0.1, ROOM_D), floorMat);
  floor.position.y = -0.05;
  floor.receiveShadow = true;
  room.add(floor);

  // Flooring surface texture detail (Plank grooves / Tile grid / Stone pavers)
  const floorPattern = floorOpt?.pattern || 'plank';
  if (floorPattern === 'tile') {
    for (let z = -3.0; z <= 3.0; z += 1.0) {
      const seamX = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W - 0.1, 0.008, 0.022), seamMat);
      seamX.position.set(0, 0.004, z);
      room.add(seamX);
    }
    for (let x = -4.0; x <= 4.0; x += 1.0) {
      const seamZ = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.008, ROOM_D - 0.1), seamMat);
      seamZ.position.set(x, 0.004, 0);
      room.add(seamZ);
    }
  } else if (floorPattern === 'stone') {
    for (let z = -3.0; z <= 3.0; z += 1.2) {
      const seamX = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W - 0.1, 0.008, 0.03), seamMat);
      seamX.position.set(0, 0.004, z);
      room.add(seamX);
    }
    for (let row = -3; row <= 2; row++) {
      const offset = row % 2 === 0 ? 0.45 : -0.15;
      for (let x = -3.6 + offset; x <= 3.8; x += 1.5) {
        const cross = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.008, 1.18), seamMat);
        cross.position.set(x, 0.004, row * 1.2 + 0.6);
        room.add(cross);
      }
    }
  } else {
    // Warm timber plank grooves
    for (let z = -3.0; z <= 3.0; z += 0.9) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W - 0.1, 0.008, 0.02), seamMat);
      seam.position.set(0, 0.004, z);
      room.add(seam);
    }
  }

  // 2. Modular 4-Wall Diorama System with Dynamic Camera Angle Occlusion Hiding
  // North Wall Group (Back Wall with Wide Provincial Garden Window)
  const wallNorth = new THREE.Group();
  wallNorth.name = 'interior_wall_north';
  wallNorth.userData = { isInteriorWall: true, wallSide: 'north' };

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W, 3.4, 0.18), wallMat);
  backWall.position.set(0, 1.7, -HALF_D + 0.05); // z = -3.65
  backWall.receiveShadow = true;
  wallNorth.add(backWall);

  const baseboardN = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W, 0.78, 0.2), woodTrimMat);
  baseboardN.position.set(0, 0.39, -HALF_D + 0.07);
  wallNorth.add(baseboardN);

  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.65, 0.24), materials.woodDark);
  winFrame.position.set(-1.15, 1.95, -HALF_D + 0.07);
  wallNorth.add(winFrame);

  const winGlass = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.45, 0.25), materials.warmGlow);
  winGlass.position.set(-1.15, 1.95, -HALF_D + 0.07);
  wallNorth.add(winGlass);

  const winCrossH = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 0.26), materials.woodDark);
  winCrossH.position.set(-1.15, 1.95, -HALF_D + 0.07);
  wallNorth.add(winCrossH);

  [-1.95, -1.15, -0.35].forEach((mx) => {
    const winCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.45, 0.26), materials.woodDark);
    winCrossV.position.set(mx, 1.95, -HALF_D + 0.07);
    wallNorth.add(winCrossV);
  });

  room.add(wallNorth);

  // West Wall Group (Left Wall with Artwork Gallery)
  const wallWest = new THREE.Group();
  wallWest.name = 'interior_wall_west';
  wallWest.userData = { isInteriorWall: true, wallSide: 'west' };

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, ROOM_D), wallMat);
  leftWall.position.set(-HALF_W + 0.05, 1.7, 0); // x = -4.65
  leftWall.receiveShadow = true;
  wallWest.add(leftWall);

  const baseboardW = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.78, ROOM_D), woodTrimMat);
  baseboardW.position.set(-HALF_W + 0.07, 0.39, 0);
  wallWest.add(baseboardW);

  [
    { z: -1.4, mat: materials.flowerPink },
    { z: -0.2, mat: materials.cushionSage },
  ].forEach((art) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.85, 0.65), materials.woodDark);
    frame.position.set(-HALF_W + 0.08, 1.95, art.z);
    wallWest.add(frame);

    const canvas = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.75, 0.55), art.mat);
    canvas.position.set(-HALF_W + 0.08, 1.95, art.z);
    wallWest.add(canvas);
  });

  room.add(wallWest);

  // South Wall Group (Entrance Doorway centered at x = 0, z = +3.65)
  const wallSouth = new THREE.Group();
  wallSouth.name = 'interior_wall_south';
  wallSouth.userData = { isInteriorWall: true, wallSide: 'south' };

  const southWingW = 3.85;
  const southWallL = new THREE.Mesh(new THREE.BoxGeometry(southWingW, 3.4, 0.18), wallMat);
  southWallL.position.set(-2.775, 1.7, HALF_D - 0.05);
  southWallL.receiveShadow = true;
  wallSouth.add(southWallL);

  const southWallR = new THREE.Mesh(new THREE.BoxGeometry(southWingW, 3.4, 0.18), wallMat);
  southWallR.position.set(2.775, 1.7, HALF_D - 0.05);
  southWallR.receiveShadow = true;
  wallSouth.add(southWallR);

  const southWallTop = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.05, 0.18), wallMat);
  southWallTop.position.set(0, 2.875, HALF_D - 0.05);
  wallSouth.add(southWallTop);

  // Wooden door trim arch
  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.1, 0.22), woodTrimMat);
  doorHeader.position.set(0, 2.36, HALF_D - 0.06);
  wallSouth.add(doorHeader);

  const baseboardSL = new THREE.Mesh(new THREE.BoxGeometry(southWingW, 0.78, 0.2), woodTrimMat);
  baseboardSL.position.set(-2.775, 0.39, HALF_D - 0.07);
  wallSouth.add(baseboardSL);

  const baseboardSR = new THREE.Mesh(new THREE.BoxGeometry(southWingW, 0.78, 0.2), woodTrimMat);
  baseboardSR.position.set(2.775, 0.39, HALF_D - 0.07);
  wallSouth.add(baseboardSR);

  room.add(wallSouth);

  // East Wall Group (Right Wall with Cozy Paneling)
  const wallEast = new THREE.Group();
  wallEast.name = 'interior_wall_east';
  wallEast.userData = { isInteriorWall: true, wallSide: 'east' };

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, ROOM_D), wallMat);
  rightWall.position.set(HALF_W - 0.05, 1.7, 0); // x = +4.65
  rightWall.receiveShadow = true;
  wallEast.add(rightWall);

  const baseboardE = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.78, ROOM_D), woodTrimMat);
  baseboardE.position.set(HALF_W - 0.07, 0.39, 0);
  wallEast.add(baseboardE);

  room.add(wallEast);

  // ---------------- ZONE 1: ENTRANCE & WELCOME AREA (South [0, 2.9]) ----------------
  const matBorder = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.02, 0.85), materials.woodDark);
  matBorder.position.set(0, 0.01, 2.95);
  room.add(matBorder);

  const matInner = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.025, 0.73), materials.terracotta);
  matInner.position.set(0, 0.015, 2.95);
  room.add(matInner);

  // ---------------- ZONE 2 & 3: ORDERING & BEVERAGE SERVICE COUNTER ----------------
  // Positioned cleanly at [x: 2.05, z: -1.5] (0.68m wide, 2.1m long) leaving:
  // - Wide walkable staff workspace behind counter (x: 2.45..4.25)
  // - Open South staff entrance opening (z > -0.45)
  // - Huge open main dining hall (x: -4.2..+1.5) for player furniture customization!
  const cx = 2.05;
  const cz = -1.5;

  const mainCounter = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.96, 2.1), woodTrimMat);
  mainCounter.position.set(cx, 0.48, cz);
  mainCounter.castShadow = true;
  room.add(mainCounter);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.08, 2.16), materials.woodLight);
  counterTop.position.set(cx, 0.98, cz);
  room.add(counterTop);

  // Brass Footrail along customer side (West facing)
  const footrail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.1, 8), materials.brassGold);
  footrail.rotation.x = Math.PI / 2;
  footrail.position.set(cx - 0.38, 0.16, cz);
  room.add(footrail);

  // POS Cash Register & Order Bell at South-Customer end of counter
  const posBase = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.32), materials.ironBlack);
  posBase.position.set(cx, 1.11, cz + 0.72);
  room.add(posBase);

  const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.20, 0.04), materials.creamPlaster);
  posScreen.position.set(cx - 0.05, 1.28, cz + 0.67);
  posScreen.rotation.x = -0.3;
  room.add(posScreen);

  const orderBell = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), materials.brassGold);
  orderBell.position.set(cx - 0.15, 1.05, cz + 0.42);
  room.add(orderBell);

  const tipJar = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.14, 10), materials.glass);
  tipJar.position.set(cx - 0.14, 1.09, cz + 0.88);
  room.add(tipJar);

  // ---------------- ZONE 3: ESPRESSO BAR ON COUNTER ----------------
  if (interiorPhase >= 2) {
    const espBody = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, 0.40), materials.stainlessSteel);
    espBody.position.set(cx, 1.22, cz - 0.10);
    espBody.castShadow = true;
    room.add(espBody);

    const espDome = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.08, 12), materials.brassGold);
    espDome.position.set(cx, 1.46, cz - 0.10);
    room.add(espDome);

    [-0.10, 0.10].forEach((offsetZ) => {
      const portafilter = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.10, 6), materials.chrome);
      portafilter.position.set(cx - 0.27, 1.15, cz - 0.10 + offsetZ);
      portafilter.rotation.z = Math.PI / 2;
      room.add(portafilter);

      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.08, 6), materials.woodDark);
      handle.position.set(cx - 0.35, 1.15, cz - 0.10 + offsetZ);
      handle.rotation.z = Math.PI / 2;
      room.add(handle);
    });

    const grinderBase = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.32, 0.20), materials.ironBlack);
    grinderBase.position.set(cx, 1.18, cz - 0.62);
    room.add(grinderBase);

    const hopper = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.22, 10), materials.glass);
    hopper.position.set(cx, 1.44, cz - 0.62);
    room.add(hopper);

    const beans = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 8), materials.coffeeDark);
    beans.position.set(cx, 1.40, cz - 0.62);
    room.add(beans);

    for (let c = 0; c < 3; c++) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.07, 8), materials.ceramicWhite);
      cup.position.set(cx + 0.12, 1.05 + c * 0.075, cz + 0.20);
      room.add(cup);
    }
  }

  // ---------------- ZONE 4: KITCHEN GALLEY AGAINST NORTH-EAST WALL [3.25, -3.15] ----------------
  if (interiorPhase >= 3) {
    const px = 3.25;
    const pz = -3.15;

    const prepTable = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.92, 0.60), materials.stainlessSteel);
    prepTable.position.set(px, 0.46, pz);
    room.add(prepTable);

    const butcherBlock = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.64), materials.woodOak);
    butcherBlock.position.set(px, 0.95, pz);
    room.add(butcherBlock);

    const toaster = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.25), materials.chrome);
    toaster.position.set(px - 0.25, 1.07, pz);
    room.add(toaster);

    [-0.04, 0.04].forEach((tz) => {
      const toastSlice = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.10), materials.toastGolden);
      toastSlice.position.set(px - 0.25, 1.18, pz + tz);
      room.add(toastSlice);
    });

    const cuttingBoard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.35), materials.woodLight);
    cuttingBoard.position.set(px + 0.20, 1.02, pz);
    room.add(cuttingBoard);

    const tomato = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), materials.sauceTomato);
    tomato.position.set(px + 0.18, 1.07, pz);
    room.add(tomato);

    const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.08, 10), materials.woodCedar);
    basket.position.set(cx, 1.05, cz - 0.88);
    room.add(basket);

    const baguette = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.18, 6, 8), materials.breadCrust);
    baguette.position.set(cx, 1.14, cz - 0.88);
    baguette.rotation.z = Math.PI / 4;
    room.add(baguette);
  }

  if (interiorPhase >= 5) {
    const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), materials.ironBlack);
    rackBar.position.set(3.25, 2.38, -3.15);
    rackBar.rotation.z = Math.PI / 2;
    room.add(rackBar);

    [-0.35, 0.0, 0.35].forEach((rx, idx) => {
      const skillet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.09, 0.04, 10),
        idx === 1 ? materials.brassGold : materials.ironBlack
      );
      skillet.position.set(3.25 + rx, 2.12, -3.15);
      room.add(skillet);
    });
  }

  // ---------------- ZONE 5: DESSERT SHOWCASE AGAINST NORTH WALL [0.45, -3.15] ----------------
  if (interiorPhase >= 4) {
    const dx = 0.45;
    const dz = -3.15;

    const caseBase = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.85, 0.54), woodTrimMat);
    caseBase.position.set(dx, 0.425, dz);
    caseBase.castShadow = true;
    room.add(caseBase);

    const glassCase = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.55, 0.48), materials.glass);
    glassCase.position.set(dx, 1.12, dz);
    room.add(glassCase);

    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.02, 0.42), materials.glass);
    shelf.position.set(dx, 1.08, dz);
    room.add(shelf);

    const cakeRound = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12), materials.cheesecakeCream);
    cakeRound.position.set(dx - 0.22, 1.13, dz);
    room.add(cakeRound);

    const berryGlaze = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.142, 0.015, 12), materials.jamBerry);
    berryGlaze.position.set(dx - 0.22, 1.18, dz);
    room.add(berryGlaze);

    const brownieTray = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.28), materials.chocolateBrown);
    brownieTray.position.set(dx + 0.22, 1.11, dz);
    room.add(brownieTray);
  }

  // ---------------- ZONE 7: WEST WALL BOOKCASE FLUSH AGAINST WALL [-4.42, 1.5] ----------------
  if (interiorPhase >= 6) {
    const bookcase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.9, 1.1), materials.woodOak);
    bookcase.position.set(-4.42, 0.95, 1.5);
    bookcase.castShadow = true;
    room.add(bookcase);

    [0.45, 0.95, 1.45].forEach((sy) => {
      const shelfPlank = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 1.05), materials.woodLight);
      shelfPlank.position.set(-4.42, sy, 1.5);
      room.add(shelfPlank);

      const bookBlock = new THREE.Mesh(
        new THREE.BoxGeometry(0.20, 0.32, 0.85),
        new THREE.MeshStandardMaterial({ color: 0x9e3b43, roughness: 0.8 })
      );
      bookBlock.position.set(-4.42, sy + 0.18, 1.5);
      room.add(bookBlock);
    });
  }

  // ---------------- ZONE 8: HANGING PLANTER & NORTH-WEST FIREPLACE [-3.15, -3.15] ----------------
  if (interiorPhase >= 7) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.16, 10), materials.terracotta);
    pot.position.set(-2.2, 2.55, 0.8);
    room.add(pot);

    const foliage = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), materials.leavesLight);
    foliage.position.set(-2.2, 2.6, 0.8);
    foliage.scale.set(1.2, 0.8, 1.2);
    room.add(foliage);
  }

  if (interiorPhase >= 8) {
    const fireplace = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 0.60), materials.terracotta);
    fireplace.position.set(-3.15, 0.8, -3.15);
    fireplace.castShadow = true;
    room.add(fireplace);

    const hearthMantel = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.1, 0.68), materials.woodDark);
    hearthMantel.position.set(-3.15, 1.65, -3.15);
    room.add(hearthMantel);

    const fireOpening = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.38), materials.ironBlack);
    fireOpening.position.set(-3.15, 0.45, -2.98);
    room.add(fireOpening);

    const ember = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), pendantBulbMat);
    ember.position.set(-3.15, 0.35, -2.96);
    room.add(ember);
  }

  // ---------------- WALL MENU BOARD & OVERHEAD PENDANT LAMPS ----------------
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.0, 0.08), woodTrimMat);
  boardFrame.position.set(3.15, 2.25, -HALF_D + 0.15);
  room.add(boardFrame);

  const boardSurface = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.88, 0.09), materials.ironBlack);
  boardSurface.position.set(3.15, 2.25, -HALF_D + 0.16);
  room.add(boardSurface);

  // Two warm brass pendant lamps spanning dining hall & ordering counter
  [
    { x: -1.45, z: 0.25 },
    { x: 1.85, z: -1.2 },
  ].forEach(({ x, z }) => {
    const lampCord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6), materials.ironBlack);
    lampCord.position.set(x, 2.75, z);
    room.add(lampCord);

    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.24, 12), materials.brassGold);
    lampShade.position.set(x, 2.3, z);
    room.add(lampShade);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), pendantBulbMat);
    bulb.position.set(x, 2.2, z);
    room.add(bulb);
  });

  return room;
}

/**
 * Creates distinct, highly detailed 3D miniature models for all
 * food, beverage, snack, and bakery serving items.
 */
export function createFoodDrinkModel(model: CafeServingModel): THREE.Group {
  const group = new THREE.Group();
  group.name = `serving_${model}`;

  switch (model) {
    case 'cup_coffee': {
      // Ceramic coffee mug with steaming dark espresso
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.12, 12), materials.ceramicWhite);
      mug.position.y = 0.06;
      mug.castShadow = true;
      group.add(mug);

      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.014, 6, 12, Math.PI), materials.ceramicWhite);
      handle.position.set(0.08, 0.06, 0);
      handle.rotation.z = -Math.PI / 2;
      group.add(handle);

      const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.02, 12), materials.coffeeDark);
      liquid.position.y = 0.11;
      group.add(liquid);

      const crema = new THREE.Mesh(new THREE.CircleGeometry(0.04, 8), materials.coffeeLatte);
      crema.rotation.x = -Math.PI / 2;
      crema.position.set(0, 0.121, 0);
      group.add(crema);
      break;
    }

    case 'cup_latte': {
      // Wide bowl latte cup with microfoam leaf art
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.06, 0.09, 12), materials.porcelainAqua || materials.ceramicWhite);
      cup.position.y = 0.045;
      cup.castShadow = true;
      group.add(cup);

      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.02, 14), materials.ceramicWhite);
      saucer.position.y = 0.01;
      group.add(saucer);

      const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.015, 12), materials.fabricCream);
      foam.position.y = 0.085;
      group.add(foam);

      const latteArt = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.06, 4, 6), materials.coffeeLatte);
      latteArt.rotation.x = Math.PI / 2;
      latteArt.position.set(0, 0.095, 0);
      group.add(latteArt);
      break;
    }

    case 'glass_iced': {
      // Clear faceted glass tumbler with ice cubes & paper straw
      const tumbler = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.16, 12), materials.glass);
      tumbler.position.y = 0.08;
      group.add(tumbler);

      const amberBrew = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.055, 0.13, 10), materials.teaAmber);
      amberBrew.position.y = 0.075;
      group.add(amberBrew);

      // Ice cubes
      [-0.02, 0.02].forEach((ix, idx) => {
        const ice = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), materials.glass);
        ice.position.set(ix, 0.12 + idx * 0.01, (idx - 0.5) * 0.03);
        ice.rotation.set(0.3, 0.4, 0.2);
        group.add(ice);
      });

      // Pastel straw
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 6), materials.flowerPink);
      straw.position.set(0.03, 0.14, 0);
      straw.rotation.z = -0.22;
      group.add(straw);
      break;
    }

    case 'teapot_cup': {
      // Ceramic teapot with spout + small teacup
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), materials.cushionSage);
      pot.position.set(-0.06, 0.09, 0);
      pot.castShadow = true;
      group.add(pot);

      const spout = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 8), materials.cushionSage);
      spout.position.set(-0.16, 0.12, 0);
      spout.rotation.z = Math.PI / 3;
      group.add(spout);

      const potHandle = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.015, 6, 12, Math.PI), materials.woodDark);
      potHandle.position.set(-0.06, 0.18, 0);
      group.add(potHandle);

      // Matching tiny teacup
      const teacup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.06, 10), materials.ceramicWhite);
      teacup.position.set(0.12, 0.03, 0);
      group.add(teacup);

      const teaLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.01, 8), materials.teaGreen);
      teaLiquid.position.set(0.12, 0.055, 0);
      group.add(teaLiquid);
      break;
    }

    case 'mug_cocoa': {
      // Cocoa mug with white marshmallows
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.11, 12), materials.terracotta);
      mug.position.y = 0.055;
      group.add(mug);

      const choco = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.02, 10), materials.chocolateBrown);
      choco.position.y = 0.1;
      group.add(choco);

      [-0.025, 0.025].forEach((mx) => {
        const mallow = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.025, 6), materials.fabricCream);
        mallow.position.set(mx, 0.12, 0);
        group.add(mallow);
      });
      break;
    }

    case 'glass_smoothie': {
      // Milkshake / Smoothie glass with berry whip
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.045, 0.18, 12), materials.glass);
      glass.position.y = 0.09;
      group.add(glass);

      const smoothie = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.04, 0.15, 10), materials.smoothieBerry);
      smoothie.position.y = 0.08;
      group.add(smoothie);

      const whip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), materials.fabricCream);
      whip.position.y = 0.18;
      group.add(whip);
      break;
    }

    case 'plate_toast': {
      // Ceramic plate with 2 golden toast triangles + butter pat
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.02, 14), materials.ceramicWhite);
      plate.position.y = 0.01;
      plate.castShadow = true;
      group.add(plate);

      const toast1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.14), materials.toastGolden);
      toast1.position.set(-0.02, 0.03, 0);
      toast1.rotation.y = 0.2;
      group.add(toast1);

      const butter = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.04), materials.butterYellow);
      butter.position.set(-0.02, 0.05, 0);
      group.add(butter);

      const jam = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), materials.jamBerry);
      jam.scale.set(1.2, 0.4, 1.2);
      jam.position.set(0.08, 0.025, 0.04);
      group.add(jam);
      break;
    }

    case 'plate_sandwich': {
      // Plate with egg & avocado sandwich halves
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.02, 14), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      [-0.04, 0.04].forEach((sx, idx) => {
        const sandwich = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.1), materials.breadCrust);
        sandwich.position.set(sx, 0.045, 0);
        sandwich.rotation.y = idx * 0.4;
        group.add(sandwich);

        const filling = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.09), materials.leavesLight);
        filling.position.set(sx, 0.045, 0);
        filling.rotation.y = idx * 0.4;
        group.add(filling);
      });
      break;
    }

    case 'plate_pancakes': {
      // Plate with 3 fluffy berry pancakes + melting butter
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.02, 14), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      for (let p = 0; p < 3; p++) {
        const pancake = new THREE.Mesh(new THREE.CylinderGeometry(0.13 - p * 0.01, 0.13 - p * 0.01, 0.028, 12), materials.toastGolden);
        pancake.position.y = 0.03 + p * 0.03;
        group.add(pancake);
      }

      const butter = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.045), materials.butterYellow);
      butter.position.set(0, 0.13, 0);
      group.add(butter);
      break;
    }

    case 'plate_waffle': {
      // Belgian waffle with grid texture & strawberries
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.02, 14), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      const waffle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.18), materials.toastGolden);
      waffle.position.y = 0.035;
      group.add(waffle);

      const strawberry = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 6), materials.jamBerry);
      strawberry.position.set(0.03, 0.075, 0.02);
      group.add(strawberry);
      break;
    }

    case 'bowl_pasta': {
      // Ceramic pasta bowl with tomato basil penne
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.09, 0.08, 12), materials.ceramicWhite);
      bowl.position.y = 0.04;
      group.add(bowl);

      const pastaSauce = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), materials.sauceTomato);
      pastaSauce.position.y = 0.04;
      pastaSauce.scale.set(1.0, 0.45, 1.0);
      group.add(pastaSauce);

      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.03, 5, 5), materials.leavesLight);
      leaf.position.set(0, 0.08, 0);
      leaf.scale.set(1.4, 0.3, 1.0);
      group.add(leaf);
      break;
    }

    case 'bowl_rice': {
      // Dark ceramic bowl with white jasmine rice
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.08, 0.09, 12), materials.ironBlack);
      bowl.position.y = 0.045;
      group.add(bowl);

      const rice = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), materials.riceWhite);
      rice.position.y = 0.05;
      rice.scale.set(1.0, 0.65, 1.0);
      group.add(rice);

      const garnish = new THREE.Mesh(new THREE.SphereGeometry(0.025, 4, 4), materials.leaves);
      garnish.position.set(0, 0.11, 0);
      group.add(garnish);
      break;
    }

    case 'bowl_salad': {
      // Wooden salad bowl with green lettuce & red tomatoes
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.08, 12), materials.woodOak);
      bowl.position.y = 0.04;
      group.add(bowl);

      const greens = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 1), materials.leavesLight);
      greens.position.y = 0.05;
      greens.scale.set(1.0, 0.6, 1.0);
      group.add(greens);

      const tomato = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), materials.sauceTomato);
      tomato.position.set(0.04, 0.09, 0.02);
      group.add(tomato);
      break;
    }

    case 'plate_fries': {
      // Oval plate with golden fries
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.02, 14), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      for (let f = 0; f < 5; f++) {
        const fry = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.14), materials.friesGolden);
        fry.position.set(-0.04 + f * 0.02, 0.035, (f % 2) * 0.02);
        fry.rotation.y = (f * 0.3) - 0.3;
        group.add(fry);
      }

      const ramekin = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.035, 8), materials.stainlessSteel);
      ramekin.position.set(0.09, 0.025, 0);
      group.add(ramekin);
      break;
    }

    case 'basket_croissant': {
      // Woven basket with golden flaky croissant
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.05, 10), materials.woodCedar);
      basket.position.y = 0.025;
      group.add(basket);

      const croissant = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.032, 6, 12, Math.PI), materials.toastGolden);
      croissant.position.set(0, 0.05, 0);
      croissant.rotation.x = Math.PI / 2;
      group.add(croissant);
      break;
    }

    case 'plate_muffin': {
      // Plate with bakery muffin
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.02, 12), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      const muffinBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.06, 10), materials.fabricCream);
      muffinBase.position.y = 0.04;
      group.add(muffinBase);

      const muffinTop = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), materials.breadCrust);
      muffinTop.position.y = 0.08;
      muffinTop.scale.set(1.0, 0.65, 1.0);
      group.add(muffinTop);
      break;
    }

    case 'plate_cookie': {
      // Plate with choc chunk cookie
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.02, 12), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      const cookie = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 12), materials.toastGolden);
      cookie.position.y = 0.025;
      group.add(cookie);

      [-0.03, 0.02].forEach((cx, idx) => {
        const chunk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.01, 0.02), materials.chocolateBrown);
        chunk.position.set(cx, 0.035, (idx - 0.5) * 0.04);
        group.add(chunk);
      });
      break;
    }

    case 'plate_doughnut': {
      // Plate with frosted ring doughnut
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.02, 12), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      const dough = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.03, 8, 16), materials.toastGolden);
      dough.rotation.x = Math.PI / 2;
      dough.position.y = 0.04;
      group.add(dough);

      const icing = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.018, 6, 14, Math.PI * 1.8), materials.sakuraPink);
      icing.rotation.x = Math.PI / 2;
      icing.position.y = 0.055;
      group.add(icing);
      break;
    }

    case 'plate_cheesecake': {
      // Plate with triangular wedge of NY cheesecake
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.02, 12), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      const cakeWedge = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.06, 3), materials.cheesecakeCream);
      cakeWedge.position.set(0, 0.04, 0);
      cakeWedge.rotation.y = Math.PI / 6;
      group.add(cakeWedge);

      const berryDrop = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), materials.jamBerry);
      berryDrop.position.set(0, 0.075, 0);
      group.add(berryDrop);
      break;
    }

    case 'plate_brownie': {
      // Plate with fudgy dark chocolate brownie
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.02, 12), materials.ceramicWhite);
      plate.position.y = 0.01;
      group.add(plate);

      const brownie = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.045, 0.09), materials.chocolateBrown);
      brownie.position.y = 0.035;
      group.add(brownie);
      break;
    }

    case 'cup_sundae': {
      // Glass sundae dish with ice cream scoop & cherry
      const glassCup = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.035, 0.09, 10), materials.glass);
      glassCup.position.y = 0.065;
      group.add(glassCup);

      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), materials.fabricCream);
      scoop.position.y = 0.12;
      group.add(scoop);

      const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), materials.jamBerry);
      cherry.position.y = 0.18;
      group.add(cherry);
      break;
    }

    case 'cup_pudding': {
      // Japanese caramel pudding cup
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.07, 10), materials.glass);
      glass.position.y = 0.04;
      group.add(glass);

      const custard = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.05, 10), materials.butterYellow);
      custard.position.y = 0.035;
      group.add(custard);

      const caramel = new THREE.Mesh(new THREE.CylinderGeometry(0.061, 0.061, 0.015, 10), materials.puddingCaramel);
      caramel.position.y = 0.065;
      group.add(caramel);
      break;
    }

    case 'special_sakura': {
      // Sakura frappe with blossom garnish
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.05, 0.16, 12), materials.glass);
      glass.position.y = 0.08;
      group.add(glass);

      const pinkDrink = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.045, 0.14, 10), materials.sakuraPink);
      pinkDrink.position.y = 0.075;
      group.add(pinkDrink);

      const cream = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), materials.fabricCream);
      cream.position.y = 0.16;
      group.add(cream);
      break;
    }

    case 'special_pumpkin': {
      // Pumpkin soup bowl with sourdough toasts
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.09, 0.08, 12), materials.terracotta);
      bowl.position.y = 0.04;
      group.add(bowl);

      const soup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.01, 10), materials.sunflowerGold);
      soup.position.y = 0.07;
      group.add(soup);

      const toastPoint = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.08), materials.toastGolden);
      toastPoint.position.set(0.04, 0.08, 0);
      toastPoint.rotation.y = 0.3;
      group.add(toastPoint);
      break;
    }

    default: {
      const genericCup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.09, 10), materials.ceramicWhite);
      genericCup.position.y = 0.045;
      group.add(genericCup);
      break;
    }
  }

  return group;
}

function resolveVariantMaterials(variantId?: string) {
  if (!variantId || variantId === 'default') return null;
  const opt = FURNITURE_VARIANTS.find((v) => v.id === variantId);
  if (!opt) return null;
  return {
    wood: new THREE.MeshStandardMaterial({ color: opt.woodHex, roughness: 0.65, metalness: 0.05 }),
    accent: new THREE.MeshStandardMaterial({ color: opt.accentHex, roughness: 0.7, metalness: 0.05 }),
    fabric: new THREE.MeshStandardMaterial({ color: opt.fabricHex, roughness: 0.85, metalness: 0.0 }),
  };
}

/**
 * Creates cute 3-12 part procedural models for any shop decoration (supports finish variants)
 */
export function createItemModel(itemId: string, variant?: string): THREE.Group {
  const group = new THREE.Group();
  group.name = `prop_${itemId}`;
  const vMats = resolveVariantMaterials(variant);
  const pickWood = (fallback: THREE.Material) => vMats?.wood ?? fallback;
  const pickAccent = (fallback: THREE.Material) => vMats?.accent ?? fallback;
  const pickFabric = (fallback: THREE.Material) => vMats?.fabric ?? fallback;

  switch (itemId) {
    // ---------------- EXTERIOR TOWN ITEMS ----------------
    case 'flower_pot': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.35, 12), materials.terracotta);
      pot.position.y = 0.175;
      pot.castShadow = true;
      group.add(pot);

      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.05, 12), materials.dirt);
      soil.position.y = 0.33;
      group.add(soil);

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 6), materials.leavesLight);
      stem.position.y = 0.45;
      group.add(stem);

      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 8), materials.flowerPink);
      petal.position.y = 0.62;
      group.add(petal);
      break;
    }

    case 'garden_flowers': {
      const mound = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.08, 12), materials.grass);
      mound.position.y = 0.04;
      group.add(mound);

      const offsets = [
        { x: -0.16, z: -0.1, mat: materials.flowerPink, h: 0.36 },
        { x: 0.14, z: 0.12, mat: materials.flowerYellow, h: 0.42 },
        { x: -0.06, z: 0.18, mat: materials.flowerWhite, h: 0.32 },
      ];
      offsets.forEach((o) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, o.h, 6), materials.leaves);
        stem.position.set(o.x, o.h / 2 + 0.06, o.z);
        group.add(stem);

        const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), o.mat);
        bloom.position.set(o.x, o.h + 0.06, o.z);
        bloom.scale.y = 0.65;
        group.add(bloom);
      });
      break;
    }

    case 'flower_bed': {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.3, 0.7), materials.woodCedar);
      box.position.y = 0.15;
      box.castShadow = true;
      group.add(box);

      const dirt = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 0.55), materials.dirt);
      dirt.position.y = 0.28;
      group.add(dirt);

      for (let i = -0.45; i <= 0.45; i += 0.3) {
        const f1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), i < 0 ? materials.flowerPink : materials.flowerYellow);
        f1.position.set(i, 0.38, -0.12);
        group.add(f1);

        const f2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), materials.flowerWhite);
        f2.position.set(i + 0.1, 0.38, 0.12);
        group.add(f2);
      }
      break;
    }

    case 'small_tree': {
      // Curved organic trunk
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.22, 1.2, 8), materials.woodCedar);
      trunk.position.y = 0.6;
      trunk.rotation.z = 0.05;
      trunk.castShadow = true;
      group.add(trunk);

      // Cute fluffy overlapping foliage clouds
      const f1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), materials.leaves);
      f1.position.set(0, 1.45, 0);
      f1.castShadow = true;
      group.add(f1);

      const f2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6, 1), materials.leavesLight);
      f2.position.set(0.2, 1.9, -0.1);
      f2.castShadow = true;
      group.add(f2);

      const f3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 1), materials.leavesLight);
      f3.position.set(-0.25, 1.7, 0.2);
      f3.castShadow = true;
      group.add(f3);

      // Little red apples
      const apple1 = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), materials.roofBurgundy);
      apple1.position.set(-0.35, 1.35, 0.4);
      group.add(apple1);

      const apple2 = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), materials.roofBurgundy);
      apple2.position.set(0.42, 1.5, -0.2);
      group.add(apple2);
      break;
    }

    case 'flowering_shrub': {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 1), materials.leaves);
      bush.position.y = 0.42;
      bush.scale.set(1.15, 0.9, 1.15);
      bush.castShadow = true;
      group.add(bush);

      const bloom1 = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), materials.flowerWhite);
      bloom1.position.set(0.22, 0.62, 0.22);
      group.add(bloom1);
      break;
    }

    case 'wooden_bench': {
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.4), materials.ironBlack);
      leg1.position.set(-0.5, 0.225, 0);
      group.add(leg1);

      const leg2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.4), materials.ironBlack);
      leg2.position.set(0.5, 0.225, 0);
      group.add(leg2);

      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.44), pickWood(materials.woodOak));
      seat.position.set(0, 0.46, 0);
      seat.castShadow = true;
      group.add(seat);

      const back = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.32, 0.06), pickWood(materials.woodOak));
      back.position.set(0, 0.74, -0.19);
      back.castShadow = true;
      group.add(back);
      break;
    }

    case 'street_lamp': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.2, 8), materials.ironBlack);
      base.position.y = 0.1;
      group.add(base);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.8, 8), materials.ironBlack);
      pole.position.y = 1.1;
      pole.castShadow = true;
      group.add(pole);

      const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), materials.ironBlack);
      lantern.position.y = 2.05;
      group.add(lantern);

      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), materials.warmGlow);
      bulb.position.y = 2.05;
      group.add(bulb);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.16, 4), materials.ironBlack);
      cap.position.y = 2.3;
      cap.rotation.y = Math.PI / 4;
      group.add(cap);
      break;
    }

    case 'wooden_fence': {
      const post1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.72, 0.11), materials.woodCedar);
      post1.position.set(-0.45, 0.36, 0);
      group.add(post1);

      const post2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.72, 0.11), materials.woodCedar);
      post2.position.set(0.45, 0.36, 0);
      group.add(post2);

      const rail1 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.05), materials.woodOak);
      rail1.position.set(0, 0.52, 0);
      group.add(rail1);

      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.05), materials.woodOak);
      rail2.position.set(0, 0.26, 0);
      group.add(rail2);
      break;
    }

    case 'stone_fence': {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.45, 0.28), materials.stonePath);
      wall.position.y = 0.225;
      wall.castShadow = true;
      group.add(wall);

      const coping = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.32), materials.stoneDark);
      coping.position.y = 0.48;
      group.add(coping);
      break;
    }

    case 'pathway_tile': {
      const tile = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.04, 0.85), materials.stonePath);
      tile.position.y = 0.02;
      group.add(tile);
      break;
    }

    case 'garden_pond': {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.12, 16), materials.stonePath);
      ring.position.y = 0.06;
      ring.castShadow = true;
      group.add(ring);

      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.13, 16), materials.water);
      water.position.y = 0.07;
      group.add(water);

      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 8), materials.leaves);
      pad.position.set(-0.2, 0.14, 0.15);
      group.add(pad);

      const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.08, 8), materials.flowerPink);
      lotus.position.set(-0.2, 0.19, 0.15);
      group.add(lotus);
      break;
    }

    case 'decorative_rock': {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 1), materials.stonePath);
      rock.position.y = 0.28;
      rock.scale.set(1.2, 0.85, 1.0);
      rock.castShadow = true;
      group.add(rock);

      const moss = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), materials.leaves);
      moss.position.set(-0.1, 0.45, 0.05);
      moss.scale.set(1.0, 0.4, 0.9);
      group.add(moss);
      break;
    }

    case 'mailbox': {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 6), materials.woodCedar);
      post.position.y = 0.425;
      group.add(post);

      const box = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.38), materials.woodOak);
      box.position.set(0, 0.9, 0);
      box.castShadow = true;
      group.add(box);

      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.05), materials.terracotta);
      flag.position.set(0.14, 0.95, 0.08);
      group.add(flag);
      break;
    }

    case 'wooden_sign':
    case 'town_sign': {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.95, 8), materials.woodCedar);
      post.position.y = 0.475;
      post.castShadow = true;
      group.add(post);

      const board = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.35, 0.08), materials.woodLight);
      board.position.set(0, 0.82, 0);
      board.castShadow = true;
      group.add(board);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.06, 0.12), materials.woodDark);
      cap.position.set(0, 1.01, 0);
      group.add(cap);
      break;
    }

    case 'outdoor_table': {
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 16), pickWood(materials.woodOak));
      table.position.y = 0.56;
      table.castShadow = true;
      group.add(table);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.56, 8), materials.ironBlack);
      pole.position.y = 0.28;
      group.add(pole);
      break;
    }

    case 'outdoor_chair': {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.055, 0.44), pickWood(materials.woodOak));
      seat.position.y = 0.40;
      seat.castShadow = true;
      group.add(seat);

      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.05, 0.38), pickFabric(materials.cushionSage));
      cushion.position.y = 0.445;
      group.add(cushion);

      [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.40, 0.045), pickAccent(materials.woodCedar));
        leg.position.set(x, 0.20, z);
        leg.castShadow = true;
        group.add(leg);
      });

      const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.38, 0.05), pickWood(materials.woodOak));
      back.position.set(0, 0.68, -0.19);
      back.castShadow = true;
      group.add(back);

      [-0.22, 0.22].forEach((ax) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.38), pickAccent(materials.woodCedar));
        arm.position.set(ax, 0.58, 0.01);
        group.add(arm);
      });
      break;
    }

    case 'outdoor_lantern': {
      const stoneBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.12, 8), materials.stoneDark);
      stoneBase.position.y = 0.06;
      group.add(stoneBase);

      const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.85, 0.09), pickWood(materials.woodCedar));
      post.position.y = 0.52;
      post.castShadow = true;
      group.add(post);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.26), materials.ironBlack);
      arm.position.set(0, 0.92, 0.1);
      group.add(arm);

      const cage = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.26, 0.20), materials.ironBlack);
      cage.position.set(0, 0.76, 0.20);
      group.add(cage);

      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), materials.warmGlow);
      glow.position.set(0, 0.76, 0.20);
      group.add(glow);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.11, 4), materials.ironBlack);
      cap.position.set(0, 0.92, 0.20);
      cap.rotation.y = Math.PI / 4;
      group.add(cap);
      break;
    }

    case 'flower_arch': {
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.7, 0.1), pickWood(materials.woodCedar));
      p1.position.set(-0.65, 0.85, 0);
      group.add(p1);

      const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.7, 0.1), pickWood(materials.woodCedar));
      p2.position.set(0.65, 0.85, 0);
      group.add(p2);

      const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.22), pickWood(materials.woodCedar));
      top.position.set(0, 1.75, 0);
      group.add(top);

      const rose1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), materials.flowerPink);
      rose1.position.set(-0.35, 1.65, 0.08);
      group.add(rose1);

      const rose2 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), materials.flowerPink);
      rose2.position.set(0.3, 1.7, -0.06);
      group.add(rose2);
      break;
    }

    // ---------------- INTERIOR CAFÉ ITEMS ----------------
    case 'cafe_wood_table': {
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.07, 0.82), pickWood(materials.woodOak));
      top.position.y = 0.62;
      top.castShadow = true;
      group.add(top);

      const legGeo = new THREE.BoxGeometry(0.065, 0.62, 0.065);
      [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(legGeo, pickAccent(materials.woodDark));
        leg.position.set(x, 0.31, z);
        group.add(leg);
      });
      break;
    }

    case 'cafe_round_table': {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.06, 16), pickWood(materials.woodOak));
      top.position.y = 0.62;
      top.castShadow = true;
      group.add(top);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.6, 8), materials.ironBlack);
      post.position.y = 0.31;
      group.add(post);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 12), materials.ironBlack);
      base.position.y = 0.015;
      group.add(base);
      break;
    }

    case 'cafe_small_table': {
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.52), pickWood(materials.woodLight));
      top.position.y = 0.46;
      group.add(top);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.46, 8), pickAccent(materials.woodCedar));
      post.position.y = 0.23;
      group.add(post);
      break;
    }

    case 'cafe_large_table': {
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.08, 1.56), pickWood(materials.woodOak));
      top.position.y = 0.64;
      top.castShadow = true;
      group.add(top);

      const apron = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.09, 1.42), pickAccent(materials.woodCedar));
      apron.position.y = 0.57;
      group.add(apron);

      [[-0.70, -0.64], [0.70, -0.64], [-0.70, 0.64], [0.70, 0.64]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.60, 0.085), pickAccent(materials.woodDark));
        leg.position.set(x, 0.30, z);
        leg.castShadow = true;
        group.add(leg);
      });

      const runner = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.015, 0.34), pickFabric(materials.cushionSage));
      runner.position.y = 0.685;
      group.add(runner);

      const centerPot = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.12, 10), materials.ceramicWhite);
      centerPot.position.y = 0.74;
      group.add(centerPot);

      const centerBloom = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), materials.leavesLight);
      centerBloom.position.y = 0.84;
      group.add(centerBloom);
      break;
    }

    case 'cafe_rect_table': {
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.07, 0.78), pickWood(materials.woodOak));
      top.position.y = 0.62;
      top.castShadow = true;
      group.add(top);

      const apron = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.07, 0.66), pickAccent(materials.woodCedar));
      apron.position.y = 0.56;
      group.add(apron);

      [[-0.70, -0.28], [0.70, -0.28], [-0.70, 0.28], [0.70, 0.28]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.58, 0.07), pickAccent(materials.woodDark));
        leg.position.set(x, 0.29, z);
        leg.castShadow = true;
        group.add(leg);
      });

      const runner = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.015, 0.72), pickFabric(materials.fabricCream));
      runner.position.y = 0.66;
      group.add(runner);
      break;
    }

    case 'cafe_wooden_bench': {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.06, 0.44), pickWood(materials.woodOak));
      seat.position.y = 0.40;
      seat.castShadow = true;
      group.add(seat);

      const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.05, 0.36), pickFabric(materials.cushionSage));
      cushion.position.y = 0.445;
      group.add(cushion);

      const back = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.30, 0.05), pickWood(materials.woodOak));
      back.position.set(0, 0.68, -0.19);
      back.castShadow = true;
      group.add(back);

      [-0.66, 0.66].forEach((x) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.40, 0.38), pickAccent(materials.woodDark));
        leg.position.set(x, 0.20, 0);
        group.add(leg);

        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.05), pickAccent(materials.woodDark));
        post.position.set(x, 0.60, -0.19);
        group.add(post);
      });
      break;
    }

    case 'cafe_wood_chair': {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.4), pickWood(materials.woodLight));
      seat.position.y = 0.38;
      seat.castShadow = true;
      group.add(seat);

      [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.38, 6), pickAccent(materials.woodOak));
        leg.position.set(x, 0.19, z);
        group.add(leg);
      });

      const back = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.04), pickWood(materials.woodOak));
      back.position.set(0, 0.68, -0.17);
      group.add(back);
      break;
    }

    case 'cafe_cushion_chair': {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.13, 0.5), pickFabric(materials.cushionSage));
      seat.position.y = 0.35;
      seat.castShadow = true;
      group.add(seat);

      const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.12), pickFabric(materials.cushionSage));
      back.position.set(0, 0.56, -0.19);
      group.add(back);

      [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.3, 6), pickWood(materials.woodOak));
        leg.position.set(x, 0.15, z);
        group.add(leg);
      });
      break;
    }

    case 'cafe_cozy_sofa': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.22, 0.65), pickFabric(materials.cushionRose));
      base.position.y = 0.26;
      base.castShadow = true;
      group.add(base);

      const back = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.46, 0.18), pickFabric(materials.cushionRose));
      back.position.set(0, 0.52, -0.23);
      group.add(back);

      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.32, 0.65), pickFabric(materials.cushionRose));
      armL.position.set(-0.54, 0.44, 0);
      group.add(armL);

      const armR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.32, 0.65), pickFabric(materials.cushionRose));
      armR.position.set(0.54, 0.44, 0);
      group.add(armR);

      [[-0.52, -0.24], [0.52, -0.24], [-0.52, 0.24], [0.52, 0.24]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.15, 6), pickWood(materials.woodDark));
        leg.position.set(x, 0.075, z);
        group.add(leg);
      });
      break;
    }

    case 'cafe_bar_stool': {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.06, 12), pickWood(materials.woodOak));
      seat.position.y = 0.76;
      group.add(seat);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.76, 8), materials.ironBlack);
      post.position.y = 0.38;
      group.add(post);

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.015, 6, 12), materials.ironBlack);
      ring.position.y = 0.32;
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
      break;
    }

    case 'cafe_service_counter': {
      const counter = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.88, 0.6), pickAccent(materials.woodCedar));
      counter.position.y = 0.44;
      counter.castShadow = true;
      group.add(counter);

      const top = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.06, 0.66), pickWood(materials.woodLight));
      top.position.y = 0.89;
      group.add(top);
      break;
    }

    case 'cafe_cabinet': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.86, 0.52), pickWood(materials.woodOak));
      body.position.y = 0.43;
      body.castShadow = true;
      group.add(body);

      const top = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.06, 0.58), pickAccent(materials.woodLight));
      top.position.y = 0.88;
      group.add(top);

      [-0.20, 0.20].forEach((dx) => {
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.68, 0.03), pickAccent(materials.woodCedar));
        door.position.set(dx, 0.43, 0.265);
        group.add(door);

        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), materials.brassGold);
        knob.position.set(dx > 0 ? dx - 0.12 : dx + 0.12, 0.48, 0.29);
        group.add(knob);
      });

      const canister = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 10), materials.ceramicWhite);
      canister.position.set(-0.2, 1.0, 0);
      group.add(canister);
      break;
    }

    case 'cafe_storage_cabinet': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.56, 0.44), pickWood(materials.woodCedar));
      body.position.y = 0.78;
      body.castShadow = true;
      group.add(body);

      const upperBacking = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.36), pickAccent(materials.fabricCream));
      upperBacking.position.set(0, 1.12, 0.05);
      group.add(upperBacking);

      const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.03), materials.glass);
      glassDoor.position.set(0, 1.12, 0.235);
      group.add(glassDoor);

      // Plates & ceramic bowls inside upper glass compartment
      [-0.2, 0.18].forEach((px) => {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.04, 10), materials.ceramicWhite);
        plate.position.set(px, 0.98, 0.12);
        group.add(plate);
      });

      [-0.20, 0.20].forEach((dx) => {
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.62, 0.03), pickWood(materials.woodOak));
        door.position.set(dx, 0.36, 0.23);
        group.add(door);

        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), materials.brassGold);
        knob.position.set(dx > 0 ? dx - 0.12 : dx + 0.12, 0.44, 0.255);
        group.add(knob);
      });
      break;
    }

    case 'cafe_refrigerator': {
      const shell = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.56, 0.62), pickFabric(materials.creamPlaster));
      shell.position.y = 0.78;
      shell.castShadow = true;
      group.add(shell);

      const upperDoor = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.94, 0.05), pickFabric(materials.porcelainAqua));
      upperDoor.position.set(0, 1.04, 0.32);
      group.add(upperDoor);

      const lowerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.50, 0.05), pickFabric(materials.porcelainAqua));
      lowerDoor.position.set(0, 0.29, 0.32);
      group.add(lowerDoor);

      [1.02, 0.34].forEach((hy) => {
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 6), materials.chrome);
        handle.position.set(-0.26, hy, 0.37);
        group.add(handle);
      });

      const note = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.01), materials.flowerYellow);
      note.position.set(0.14, 1.18, 0.35);
      note.rotation.z = 0.12;
      group.add(note);
      break;
    }

    case 'cafe_food_display': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.56, 0.56), pickWood(materials.woodOak));
      base.position.y = 0.28;
      base.castShadow = true;
      group.add(base);

      const glassHood = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.56, 0.50), materials.glass);
      glassHood.position.y = 0.84;
      group.add(glassHood);

      const midShelf = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.02, 0.42), materials.glass);
      midShelf.position.y = 0.82;
      group.add(midShelf);

      [-0.48, 0, 0.48].forEach((px, idx) => {
        const pastry = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 0.08, 12),
          idx === 0 ? materials.cheesecakeCream : idx === 1 ? materials.chocolateBrown : materials.toastGolden
        );
        pastry.position.set(px, 0.88, 0);
        group.add(pastry);
      });
      break;
    }

    case 'cafe_espresso_machine': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.46, 0.4), materials.chrome);
      base.position.y = 0.23;
      base.castShadow = true;
      group.add(base);

      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 8), materials.brassGold);
      handle.position.set(0, 0.18, 0.24);
      handle.rotation.x = Math.PI / 2;
      group.add(handle);
      break;
    }

    case 'cafe_display_cabinet': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.46, 0.52), pickWood(materials.woodOak));
      base.position.y = 0.23;
      group.add(base);

      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.42, 0.48), materials.glass);
      glass.position.y = 0.67;
      group.add(glass);
      break;
    }

    case 'cafe_storage_shelf': {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.45, 0.36), pickWood(materials.woodCedar));
      shelf.position.y = 0.725;
      shelf.castShadow = true;
      group.add(shelf);
      break;
    }

    case 'cafe_bookcase': {
      const caseBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.65, 0.34), pickWood(materials.woodOak));
      caseBody.position.y = 0.825;
      caseBody.castShadow = true;
      group.add(caseBody);
      break;
    }

    case 'floor_lamp': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.04, 12), materials.brassGold);
      base.position.y = 0.02;
      group.add(base);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.4, 8), materials.brassGold);
      pole.position.y = 0.72;
      group.add(pole);

      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.34, 12), pickFabric(materials.warmGlow));
      shade.position.y = 1.48;
      group.add(shade);
      break;
    }

    case 'cafe_rug': {
      const rug = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.015, 1.25), pickAccent(materials.fabricCream));
      rug.position.y = 0.008;
      group.add(rug);

      const pattern = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.018, 0.95), pickFabric(materials.cushionSage));
      pattern.position.y = 0.009;
      group.add(pattern);
      break;
    }

    case 'wall_art_framed': {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.72, 0.04), pickWood(materials.woodDark));
      frame.position.y = 0.9;
      group.add(frame);

      const canvas = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.64, 0.045), pickFabric(materials.flowerPink));
      canvas.position.y = 0.9;
      group.add(canvas);
      break;
    }

    case 'wall_shelf_decor': {
      const plank1 = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.24), pickWood(materials.woodOak));
      plank1.position.set(0, 0.88, -0.10);
      plank1.castShadow = true;
      group.add(plank1);

      const plank2 = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.24), pickWood(materials.woodOak));
      plank2.position.set(0, 1.26, -0.10);
      plank2.castShadow = true;
      group.add(plank2);

      [-0.28, 0.28].forEach((bx) => {
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.18), materials.ironBlack);
        bracket.position.set(bx, 0.80, -0.10);
        group.add(bracket);
      });

      const miniPot = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.10, 8), materials.terracotta);
      miniPot.position.set(-0.18, 0.96, -0.09);
      group.add(miniPot);

      const miniSucculent = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), materials.leavesLight);
      miniSucculent.position.set(-0.18, 1.03, -0.09);
      group.add(miniSucculent);

      const mug1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.09, 8), materials.ceramicWhite);
      mug1.position.set(0.16, 0.95, -0.09);
      group.add(mug1);

      const bookStack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.16), pickFabric(materials.cushionRose));
      bookStack.position.set(0.05, 1.36, -0.09);
      group.add(bookStack);
      break;
    }

    case 'interior_wall_clock': {
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 20), pickWood(materials.woodDark));
      rim.rotation.x = Math.PI / 2;
      rim.position.set(0, 1.15, -0.04);
      group.add(rim);

      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 20), materials.creamPlaster);
      dial.rotation.x = Math.PI / 2;
      dial.position.set(0, 1.15, -0.035);
      group.add(dial);

      const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.13, 0.02), materials.ironBlack);
      hourHand.position.set(0, 1.20, 0.01);
      group.add(hourHand);

      const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.17, 0.02), materials.brassGold);
      minHand.position.set(0.06, 1.15, 0.015);
      minHand.rotation.z = -Math.PI / 3;
      group.add(minHand);
      break;
    }

    case 'window_curtains': {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.82, 8), materials.brassGold);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, 1.72, -0.10);
      group.add(rod);

      [-0.92, 0.92].forEach((fx) => {
        const finial = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), materials.brassGold);
        finial.position.set(fx, 1.72, -0.10);
        group.add(finial);
      });

      [-0.64, 0.64].forEach((dx) => {
        const drape = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.48, 0.08), pickFabric(materials.fabricCream));
        drape.position.set(dx, 0.98, -0.08);
        drape.castShadow = true;
        group.add(drape);

        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.06, 0.10), pickAccent(materials.cushionSage));
        tie.position.set(dx, 0.72, -0.08);
        group.add(tie);
      });
      break;
    }

    case 'decorative_vase': {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.36, 10), pickWood(materials.woodOak));
      stand.position.y = 0.18;
      stand.castShadow = true;
      group.add(stand);

      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.34, 14), pickFabric(materials.porcelainAqua));
      vase.position.y = 0.53;
      vase.castShadow = true;
      group.add(vase);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.10, 0.10, 12), pickFabric(materials.porcelainAqua));
      neck.position.y = 0.73;
      group.add(neck);

      [-0.06, 0.06].forEach((sx, i) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6), materials.leaves);
        stem.position.set(sx, 0.88, 0);
        stem.rotation.z = i === 0 ? 0.18 : -0.18;
        group.add(stem);

        const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), i === 0 ? materials.flowerPink : materials.flowerYellow);
        bloom.position.set(sx * 1.6, 1.02, 0);
        group.add(bloom);
      });
      break;
    }

    case 'potted_monstera': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.36, 12), materials.creamPlaster);
      pot.position.y = 0.18;
      pot.castShadow = true;
      group.add(pot);

      const leaf1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.46, 0.02), materials.leaves);
      leaf1.position.set(0.09, 0.56, 0.09);
      leaf1.rotation.set(0.3, 0.4, -0.2);
      group.add(leaf1);

      const leaf2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.42, 0.02), materials.leavesLight);
      leaf2.position.set(-0.09, 0.52, -0.07);
      leaf2.rotation.set(-0.2, -0.3, 0.3);
      group.add(leaf2);
      break;
    }

    // ---------------- CAFÉ EXTERIOR SPECIAL ITEMS ----------------
    case 'cafe_patio_umbrella': {
      // Cast iron heavy round base
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.08, 12), materials.ironBlack);
      base.position.y = 0.04;
      base.castShadow = true;
      group.add(base);

      // Wooden mast
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 8), materials.woodCedar);
      pole.position.y = 1.05;
      pole.castShadow = true;
      group.add(pole);

      // Striped bistro canopy
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.45, 8), materials.terracotta);
      canopy.position.y = 2.05;
      canopy.castShadow = true;
      group.add(canopy);

      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), materials.brassGold);
      finial.position.y = 2.32;
      group.add(finial);
      break;
    }

    case 'cafe_menu_board': {
      // A-frame chalkboard easel
      const easel1 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.75, 0.04), materials.woodOak);
      easel1.position.set(0, 0.4, 0.08);
      easel1.rotation.x = 0.18;
      easel1.castShadow = true;
      group.add(easel1);

      const board = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.58, 0.02), materials.ironBlack);
      board.position.set(0, 0.42, 0.1);
      board.rotation.x = 0.18;
      group.add(board);

      const chalkMark = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.025, 0.01), materials.creamPlaster);
      chalkMark.position.set(0, 0.52, 0.12);
      chalkMark.rotation.x = 0.18;
      group.add(chalkMark);

      const easel2 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.75, 0.04), materials.woodOak);
      easel2.position.set(0, 0.4, -0.08);
      easel2.rotation.x = -0.18;
      easel2.castShadow = true;
      group.add(easel2);
      break;
    }

    // ---------------- PET HOME ITEMS ----------------
    case 'pet_bed_basket': {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.08, 8, 16), materials.woodCedar);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.1;
      rim.castShadow = true;
      group.add(rim);

      const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.09, 16), materials.cushionSage);
      cushion.position.y = 0.055;
      group.add(cushion);
      break;
    }

    case 'pet_bed_chalet': {
      const walls = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.56), materials.woodOak);
      walls.position.y = 0.23;
      walls.castShadow = true;
      group.add(walls);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.32, 4), materials.terracotta);
      roof.position.y = 0.58;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      group.add(roof);

      const door = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.05), materials.woodDark);
      door.position.set(0, 0.14, 0.28);
      group.add(door);
      break;
    }

    case 'pet_bed_cushion': {
      const donut = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.11, 10, 20), materials.cushionRose);
      donut.rotation.x = Math.PI / 2;
      donut.position.y = 0.11;
      donut.castShadow = true;
      group.add(donut);

      const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 16), materials.fabricCream);
      inner.position.y = 0.05;
      group.add(inner);
      break;
    }

    case 'pet_bed_nest': {
      const nestRim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 6, 14), materials.woodDark);
      nestRim.rotation.x = Math.PI / 2;
      nestRim.position.y = 0.09;
      nestRim.castShadow = true;
      group.add(nestRim);

      const lining = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.07, 12), materials.woodLight);
      lining.position.y = 0.04;
      group.add(lining);
      break;
    }

    case 'pet_food_bowl': {
      // Dual ceramic feeder bowls
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.3), materials.woodOak);
      tray.position.y = 0.02;
      group.add(tray);

      const bowlFood = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.09, 12), materials.creamPlaster);
      bowlFood.position.set(-0.14, 0.07, 0);
      group.add(bowlFood);

      const food = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.03, 10), materials.woodCedar);
      food.position.set(-0.14, 0.1, 0);
      group.add(food);

      const bowlWater = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.09, 12), materials.creamPlaster);
      bowlWater.position.set(0.14, 0.07, 0);
      group.add(bowlWater);

      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.025, 10), materials.water);
      water.position.set(0.14, 0.095, 0);
      group.add(water);
      break;
    }

    case 'pet_toy_ball': {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), materials.flowerPink);
      ball.position.y = 0.14;
      ball.castShadow = true;
      group.add(ball);

      const thread = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 6, 12), materials.warmGlow);
      thread.position.set(0.08, 0.07, 0.08);
      group.add(thread);
      break;
    }

    case 'pet_scratching_post': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), materials.woodOak);
      base.position.y = 0.025;
      base.castShadow = true;
      group.add(base);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.85, 10), materials.woodLight);
      post.position.y = 0.46;
      post.castShadow = true;
      group.add(post);

      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10), materials.woodCedar);
      top.position.y = 0.9;
      group.add(top);

      const toy = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), materials.brassGold);
      toy.position.set(0.1, 0.78, 0);
      group.add(toy);
      break;
    }

    // ================= NEW OUTDOOR & NATURE 3D MODELS =================
    case 'stepping_stones': {
      // 3 natural rounded river stepping stones
      const stone1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.04, 10), materials.stonePath);
      stone1.position.set(-0.18, 0.02, -0.16);
      stone1.scale.set(1.1, 1, 0.85);
      group.add(stone1);

      const stone2 = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.04, 10), materials.stoneDark);
      stone2.position.set(0.16, 0.02, 0.08);
      stone2.scale.set(0.9, 1, 1.15);
      group.add(stone2);

      const stone3 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.035, 8), materials.stonePath);
      stone3.position.set(-0.06, 0.018, 0.26);
      group.add(stone3);

      const moss = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), materials.leavesLight);
      moss.position.set(0.02, 0.03, -0.05);
      moss.scale.set(1.4, 0.3, 1.2);
      group.add(moss);
      break;
    }

    case 'fairy_mushrooms': {
      // Little patch of mossy earth
      const earth = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.04, 12), materials.dirt);
      earth.position.y = 0.02;
      group.add(earth);

      const mossPuff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), materials.leavesLight);
      mossPuff.position.set(0.05, 0.04, -0.02);
      mossPuff.scale.set(1.2, 0.35, 1.1);
      group.add(mossPuff);

      // Large toadstool
      const stem1 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.22, 8), materials.fabricCream);
      stem1.position.set(-0.08, 0.12, 0.02);
      stem1.castShadow = true;
      group.add(stem1);

      const cap1 = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), materials.mushroomRed);
      cap1.position.set(-0.08, 0.22, 0.02);
      cap1.castShadow = true;
      group.add(cap1);

      // White spots on cap 1
      [[-0.12, 0.28, 0.05], [-0.04, 0.29, -0.04], [-0.09, 0.32, 0.02]].forEach(([x, y, z]) => {
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), materials.flowerWhite);
        spot.position.set(x, y, z);
        group.add(spot);
      });

      // Medium toadstool
      const stem2 = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.16, 8), materials.fabricCream);
      stem2.position.set(0.11, 0.09, -0.06);
      stem2.rotation.z = -0.15;
      group.add(stem2);

      const cap2 = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), materials.mushroomRed);
      cap2.position.set(0.13, 0.16, -0.06);
      cap2.castShadow = true;
      group.add(cap2);

      // Tiny toadstool
      const stem3 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.1, 8), materials.fabricCream);
      stem3.position.set(0.05, 0.06, 0.12);
      group.add(stem3);

      const cap3 = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2), materials.mushroomRed);
      cap3.position.set(0.05, 0.11, 0.12);
      group.add(cap3);
      break;
    }

    case 'cherry_blossom_tree': {
      // Slender natural curved trunk
      const trunkLower = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.8, 8), materials.woodCedar);
      trunkLower.position.y = 0.4;
      trunkLower.castShadow = true;
      group.add(trunkLower);

      const branchL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.6, 6), materials.woodCedar);
      branchL.position.set(-0.2, 0.9, 0.05);
      branchL.rotation.z = 0.55;
      branchL.castShadow = true;
      group.add(branchL);

      const branchR = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.55, 6), materials.woodCedar);
      branchR.position.set(0.18, 0.88, -0.08);
      branchR.rotation.z = -0.45;
      branchR.castShadow = true;
      group.add(branchR);

      // Fluffy pastel pink sakura blossom canopies
      const canopyCenter = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 1), materials.sakuraPink);
      canopyCenter.position.set(0, 1.45, 0);
      canopyCenter.scale.set(1.2, 0.95, 1.2);
      canopyCenter.castShadow = true;
      group.add(canopyCenter);

      const canopyL = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), materials.flowerPink);
      canopyL.position.set(-0.42, 1.3, 0.1);
      canopyL.scale.set(1.1, 0.9, 1.1);
      canopyL.castShadow = true;
      group.add(canopyL);

      const canopyR = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 1), materials.sakuraPink);
      canopyR.position.set(0.38, 1.25, -0.15);
      canopyR.scale.set(1.1, 0.9, 1.1);
      canopyR.castShadow = true;
      group.add(canopyR);

      // Soft fallen petals on ground
      const petalDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.02, 12), materials.flowerPink);
      petalDisc.position.y = 0.01;
      group.add(petalDisc);
      break;
    }

    case 'wooden_birdhouse': {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.045, 1.05, 8), materials.woodCedar);
      post.position.y = 0.525;
      post.castShadow = true;
      group.add(post);

      const platform = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.3), materials.woodOak);
      platform.position.y = 1.05;
      group.add(platform);

      const house = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.24), materials.woodLight);
      house.position.y = 1.2;
      house.castShadow = true;
      group.add(house);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.18, 4), materials.terracotta);
      roof.position.y = 1.42;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      group.add(roof);

      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), materials.woodDark);
      hole.position.set(0, 1.24, 0.125);
      group.add(hole);

      const perch = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 4), materials.woodCedar);
      perch.position.set(0, 1.17, 0.15);
      perch.rotation.x = Math.PI / 2;
      group.add(perch);
      break;
    }

    case 'village_bulletin_board': {
      // 2 timber support posts
      [[-0.32, 0.5], [0.32, 0.5]].forEach(([x, y]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.0, 8), materials.woodCedar);
        post.position.set(x, y, 0);
        post.castShadow = true;
        group.add(post);
      });

      // Cork notice board
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.44, 0.05), materials.woodLight);
      board.position.set(0, 0.72, 0);
      board.castShadow = true;
      group.add(board);

      // Pitch roof hood
      const roofPeak = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.06, 0.18), materials.woodOak);
      roofPeak.position.set(0, 0.96, 0);
      group.add(roofPeak);

      // Pinned notices
      const note1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.01), materials.fabricCream);
      note1.position.set(-0.18, 0.74, 0.03);
      group.add(note1);

      const note2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.01), materials.flowerYellow);
      note2.position.set(0.02, 0.68, 0.03);
      note2.rotation.z = -0.1;
      group.add(note2);

      const note3 = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.15, 0.01), materials.flowerPink);
      note3.position.set(0.18, 0.76, 0.03);
      note3.rotation.z = 0.08;
      group.add(note3);
      break;
    }

    case 'garden_hedge': {
      const hedge = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.46, 0.38), materials.leaves);
      hedge.position.y = 0.23;
      hedge.castShadow = true;
      group.add(hedge);

      // Foliage rounded top puffs
      [-0.3, 0, 0.3].forEach((x) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), materials.leavesLight);
        puff.position.set(x, 0.46, 0);
        puff.scale.set(1.1, 0.4, 0.9);
        group.add(puff);
      });
      break;
    }

    case 'garden_swing': {
      // A-frame side posts
      const frameMat = materials.woodOak;
      const legGeo = new THREE.CylinderGeometry(0.035, 0.04, 1.35, 8);

      // Left A-frame
      const leftFront = new THREE.Mesh(legGeo, frameMat);
      leftFront.position.set(-0.65, 0.65, 0.26);
      leftFront.rotation.x = -0.22;
      group.add(leftFront);
      const leftBack = new THREE.Mesh(legGeo, frameMat);
      leftBack.position.set(-0.65, 0.65, -0.26);
      leftBack.rotation.x = 0.22;
      group.add(leftBack);

      // Right A-frame
      const rightFront = new THREE.Mesh(legGeo, frameMat);
      rightFront.position.set(0.65, 0.65, 0.26);
      rightFront.rotation.x = -0.22;
      group.add(rightFront);
      const rightBack = new THREE.Mesh(legGeo, frameMat);
      rightBack.position.set(0.65, 0.65, -0.26);
      rightBack.rotation.x = 0.22;
      group.add(rightBack);

      // Top crossbeam
      const topBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8), frameMat);
      topBeam.position.set(0, 1.28, 0);
      topBeam.rotation.z = Math.PI / 2;
      topBeam.castShadow = true;
      group.add(topBeam);

      // Hanging ropes
      const ropeGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.85, 6);
      const ropeL = new THREE.Mesh(ropeGeo, materials.woodLight);
      ropeL.position.set(-0.35, 0.78, 0);
      group.add(ropeL);
      const ropeR = new THREE.Mesh(ropeGeo, materials.woodLight);
      ropeR.position.set(0.35, 0.78, 0);
      group.add(ropeR);

      // Suspended wooden bench
      const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.28), materials.woodCedar);
      benchSeat.position.set(0, 0.35, 0);
      benchSeat.castShadow = true;
      group.add(benchSeat);

      const benchBack = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.24, 0.04), materials.woodCedar);
      benchBack.position.set(0, 0.48, -0.12);
      group.add(benchBack);
      break;
    }

    case 'split_rail_fence': {
      // 2 rough upright timber posts
      [[-0.42, 0], [0.42, 0]].forEach(([x, z]) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.68, 0.09), materials.woodOak);
        post.position.set(x, 0.34, z);
        post.castShadow = true;
        group.add(post);
      });

      // 2 horizontal split rails
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.065, 0.065), materials.woodCedar);
      railTop.position.set(0, 0.52, 0);
      railTop.rotation.y = 0.03;
      group.add(railTop);

      const railBottom = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.065, 0.065), materials.woodCedar);
      railBottom.position.set(0, 0.24, 0);
      railBottom.rotation.y = -0.02;
      group.add(railBottom);
      break;
    }

    case 'stone_birdbath': {
      // Carved fluted stone pedestal
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.06, 12), materials.stoneDark);
      base.position.y = 0.03;
      group.add(base);

      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.52, 10), materials.stonePath);
      pedestal.position.y = 0.32;
      pedestal.castShadow = true;
      group.add(pedestal);

      // Shallow birdbath basin
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.1, 16), materials.stonePath);
      basin.position.y = 0.62;
      basin.castShadow = true;
      group.add(basin);

      // Water pool
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 16), materials.water);
      water.position.y = 0.66;
      group.add(water);

      // Miniature sculpted bluebird on rim
      const bird = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), materials.water);
      bird.position.set(0.32, 0.7, 0);
      group.add(bird);
      break;
    }

    case 'wild_sunflowers': {
      // 3 tall stems
      const stemData = [
        { x: -0.16, z: 0.05, height: 0.85, rotZ: 0.08 },
        { x: 0.12, z: -0.08, height: 0.98, rotZ: -0.06 },
        { x: 0.02, z: 0.18, height: 0.72, rotZ: 0.04 },
      ];

      stemData.forEach(({ x, z, height, rotZ }) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, height, 6), materials.leaves);
        stem.position.set(x, height / 2, z);
        stem.rotation.z = rotZ;
        stem.castShadow = true;
        group.add(stem);

        // Big golden flower disk
        const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 14), materials.sunflowerGold);
        disk.position.set(x, height, z);
        disk.rotation.x = 0.25;
        group.add(disk);

        // Dark seed center
        const center = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.045, 12), materials.woodDark);
        center.position.set(x, height, z + 0.01);
        center.rotation.x = 0.25;
        group.add(center);

        // Leaf
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.2), materials.leaves);
        leaf.position.set(x + 0.08, height * 0.4, z);
        leaf.rotation.y = 0.4;
        group.add(leaf);
      });
      break;
    }

    case 'sun_lounger': {
      // Reclining wooden lounger frame
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.9), materials.woodOak);
      frame.position.set(0, 0.14, 0.1);
      group.add(frame);

      // Reclined backrest
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.6), materials.woodOak);
      backrest.position.set(0, 0.32, -0.42);
      backrest.rotation.x = 0.55;
      backrest.castShadow = true;
      group.add(backrest);

      // 4 wooden feet
      [[-0.23, 0.45], [0.23, 0.45], [-0.23, -0.2], [0.23, -0.2]].forEach(([x, z]) => {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.06), materials.woodDark);
        foot.position.set(x, 0.06, z);
        group.add(foot);
      });

      // Striped cushion
      const cushionFlat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.85), materials.fabricCream);
      cushionFlat.position.set(0, 0.19, 0.1);
      group.add(cushionFlat);

      const cushionBack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.55), materials.terracotta);
      cushionBack.position.set(0, 0.34, -0.42);
      cushionBack.rotation.x = 0.55;
      group.add(cushionBack);
      break;
    }

    case 'wooden_bridge': {
      // Arched wooden footbridge
      const archL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 1.4), materials.woodDark);
      archL.position.set(-0.45, 0.16, 0);
      group.add(archL);

      const archR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 1.4), materials.woodDark);
      archR.position.set(0.45, 0.16, 0);
      group.add(archR);

      // Bridge deck planks
      for (let i = -6; i <= 6; i++) {
        const z = i * 0.1;
        const archY = 0.18 + Math.cos((z / 0.7) * (Math.PI / 3)) * 0.1;
        const plank = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.04, 0.08), materials.woodOak);
        plank.position.set(0, archY, z);
        plank.castShadow = true;
        group.add(plank);
      }

      // Handrails
      [[-0.42, 'left'], [0.42, 'right']].forEach(([x]) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 1.4), materials.woodCedar);
        rail.position.set(x as number, 0.48, 0);
        group.add(rail);

        // Posts
        [-0.5, 0, 0.5].forEach((pz) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 6), materials.woodDark);
          post.position.set(x as number, 0.32, pz);
          group.add(post);
        });
      });
      break;
    }

    case 'stone_fountain': {
      // Lower outer basin
      const outerBasin = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.95, 0.28, 20), materials.stonePath);
      outerBasin.position.y = 0.14;
      outerBasin.castShadow = true;
      group.add(outerBasin);

      // Lower water pool
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.22, 20), materials.water);
      pool.position.y = 0.18;
      group.add(pool);

      // Central carved pedestal
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.5, 12), materials.stoneDark);
      pedestal.position.y = 0.48;
      pedestal.castShadow = true;
      group.add(pedestal);

      // Upper spillway tier
      const upperTier = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 0.12, 16), materials.stonePath);
      upperTier.position.y = 0.78;
      upperTier.castShadow = true;
      group.add(upperTier);

      const upperWater = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 16), materials.water);
      upperWater.position.y = 0.82;
      group.add(upperWater);

      // Finial geyser dome
      const fountainSpout = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), materials.water);
      fountainSpout.position.y = 0.94;
      fountainSpout.scale.set(0.9, 1.4, 0.9);
      group.add(fountainSpout);
      break;
    }

    case 'street_clock': {
      // Pedestal base
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.2, 12), materials.ironBlack);
      base.position.y = 0.1;
      group.add(base);

      // Fluted iron pillar
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 1.2, 10), materials.ironBlack);
      column.position.y = 0.8;
      column.castShadow = true;
      group.add(column);

      // Brass ring accents
      [0.35, 1.25].forEach((y) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.02, 6, 16), materials.brassGold);
        ring.position.y = y;
        ring.rotation.x = Math.PI / 2;
        group.add(ring);
      });

      // Dual-sided clock head
      const headCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 20), materials.ironBlack);
      headCylinder.position.set(0, 1.55, 0);
      headCylinder.rotation.x = Math.PI / 2;
      headCylinder.castShadow = true;
      group.add(headCylinder);

      // Clock faces (front & back)
      [0.085, -0.085].forEach((z) => {
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.24, 16), materials.creamPlaster);
        face.position.set(0, 1.55, z);
        if (z < 0) face.rotation.y = Math.PI;
        group.add(face);

        const hub = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), materials.brassGold);
        hub.position.set(0, 1.55, z + (z > 0 ? 0.01 : -0.01));
        group.add(hub);
      });

      // Spire ornament
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 8), materials.brassGold);
      spire.position.y = 1.82;
      group.add(spire);
      break;
    }

    // ================= NEW CAFÉ EXTERIOR 3D MODELS =================
    case 'window_flower_box': {
      // Planter box
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.18, 0.24), materials.woodOak);
      box.position.y = 0.1;
      box.castShadow = true;
      group.add(box);

      // Dark potting soil
      const soil = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.05, 0.18), materials.dirt);
      soil.position.y = 0.18;
      group.add(soil);

      // Blooming petunias and ivy
      const flowersMat = [materials.flowerPink, materials.flowerYellow, materials.flowerWhite];
      [-0.3, -0.15, 0, 0.15, 0.3].forEach((x, i) => {
        const foliage = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), materials.leaves);
        foliage.position.set(x, 0.24, (i % 2 === 0 ? 0.03 : -0.03));
        foliage.scale.set(1.1, 0.8, 1);
        group.add(foliage);

        const flower = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.05, 6), flowersMat[i % 3]);
        flower.position.set(x, 0.32, (i % 2 === 0 ? 0.04 : -0.02));
        flower.rotation.x = Math.PI;
        group.add(flower);
      });
      break;
    }

    case 'striped_awning': {
      // Sloped canvas canopy
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.04, 0.65), materials.cushionSage);
      canopy.position.set(0, 0.55, 0.15);
      canopy.rotation.x = 0.35;
      canopy.castShadow = true;
      group.add(canopy);

      // Scalloped fringe
      const fringe = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 0.03), materials.fabricCream);
      fringe.position.set(0, 0.44, 0.43);
      group.add(fringe);

      // Wrought iron wall brackets
      [[-0.58], [0.58]].forEach(([x]) => {
        const bracket = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6), materials.ironBlack);
        bracket.position.set(x, 0.48, 0);
        bracket.rotation.x = 0.75;
        group.add(bracket);
      });
      break;
    }

    case 'pastry_cart': {
      // Cart base body
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.45, 0.55), materials.woodLight);
      body.position.y = 0.38;
      body.castShadow = true;
      group.add(body);

      // Counter top
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.62), materials.woodOak);
      top.position.y = 0.62;
      group.add(top);

      // 2 large spoked wheels
      [-0.24, 0.24].forEach((x) => {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 6, 16), materials.woodCedar);
        rim.position.set(x, 0.2, 0.3);
        group.add(rim);

        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8), materials.brassGold);
        hub.position.set(x, 0.2, 0.3);
        hub.rotation.x = Math.PI / 2;
        group.add(hub);
      });

      // Canopy posts
      [[-0.38, -0.24], [0.38, -0.24], [-0.38, 0.24], [0.38, 0.24]].forEach(([x, z]) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 6), materials.ironBlack);
        pole.position.set(x, 0.95, z);
        group.add(pole);
      });

      // Striped cloth awning over cart
      const cartRoof = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.68), materials.cushionRose);
      cartRoof.position.set(0, 1.32, 0);
      cartRoof.castShadow = true;
      group.add(cartRoof);

      // Fresh pastries on display
      [-0.2, 0, 0.2].forEach((x) => {
        const pastry = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), materials.terracotta);
        pastry.position.set(x, 0.68, 0);
        pastry.scale.set(1.2, 0.6, 0.9);
        group.add(pastry);
      });
      break;
    }

    // ================= NEW CAFÉ INTERIOR 3D MODELS =================
    case 'pendant_light': {
      // Ceiling mount disc
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 12), materials.ironBlack);
      mount.position.y = 1.4;
      group.add(mount);

      // Hanging braided cord
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.6, 6), materials.ironBlack);
      cord.position.y = 1.1;
      group.add(cord);

      // Spun brass dome shade
      const shade = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        materials.brassGold
      );
      shade.position.y = 0.8;
      shade.rotation.x = Math.PI;
      shade.castShadow = true;
      group.add(shade);

      // Warm glowing exposed bulb
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), materials.warmGlow);
      bulb.position.y = 0.76;
      group.add(bulb);
      break;
    }

    case 'hanging_tapestry': {
      // Hanging rod
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 8), materials.woodDark);
      rod.position.set(0, 1.1, 0);
      rod.rotation.z = Math.PI / 2;
      group.add(rod);

      // Finial brass ends
      [-0.43, 0.43].forEach((x) => {
        const finial = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), materials.brassGold);
        finial.position.set(x, 1.1, 0);
        group.add(finial);
      });

      // Woven meadow textile
      const fabric = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.8, 0.02), materials.cushionSage);
      fabric.position.set(0, 0.65, 0.01);
      fabric.castShadow = true;
      group.add(fabric);

      // Sunrise applique panel
      const sun = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), materials.warmGlow);
      sun.position.set(0, 0.8, 0.022);
      group.add(sun);
      break;
    }

    case 'vinyl_record_player': {
      // Mid-century walnut cabinet
      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.32, 0.48), materials.woodDark);
      cabinet.position.y = 0.42;
      cabinet.castShadow = true;
      group.add(cabinet);

      // 4 flared tapered legs
      [[-0.28, -0.18], [0.28, -0.18], [-0.28, 0.18], [0.28, 0.18]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.28, 6), materials.woodOak);
        leg.position.set(x, 0.14, z);
        leg.rotation.z = x > 0 ? -0.15 : 0.15;
        group.add(leg);
      });

      // Turntable platter
      const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 16), materials.chrome);
      platter.position.set(-0.14, 0.59, 0);
      group.add(platter);

      // Black vinyl record with yellow label
      const vinyl = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.015, 16), materials.ironBlack);
      vinyl.position.set(-0.14, 0.605, 0);
      group.add(vinyl);

      const label = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 12), materials.flowerYellow);
      label.position.set(-0.14, 0.615, 0);
      group.add(label);

      // Silver tonearm
      const tonearm = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6), materials.chrome);
      tonearm.position.set(0.06, 0.62, 0.04);
      tonearm.rotation.z = 0.3;
      group.add(tonearm);

      // Fabric speaker grille
      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.02), materials.fabricCream);
      grille.position.set(0.18, 0.42, 0.245);
      group.add(grille);
      break;
    }

    case 'cozy_fireplace': {
      // Stone hearth surround
      const hearthBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.6), materials.stoneDark);
      hearthBase.position.y = 0.04;
      group.add(hearthBase);

      const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.85, 0.45), materials.stonePath);
      chimney.position.set(0, 0.48, 0);
      chimney.castShadow = true;
      group.add(chimney);

      // Firebox opening
      const firebox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.32), materials.ironBlack);
      firebox.position.set(0, 0.36, 0.1);
      group.add(firebox);

      // Polished oak mantel shelf
      const mantel = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.52), materials.woodOak);
      mantel.position.set(0, 0.94, 0.02);
      mantel.castShadow = true;
      group.add(mantel);

      // Glowing logs and embers
      const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.35, 6), materials.woodDark);
      log1.position.set(0, 0.16, 0.12);
      log1.rotation.z = Math.PI / 2;
      group.add(log1);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 8), materials.warmGlow);
      flame.position.set(0, 0.28, 0.12);
      group.add(flame);
      break;
    }

    // ================= NEW PET HOME 3D MODELS =================
    case 'pet_tunnel': {
      // Cylindrical fabric play tunnel
      const tunnel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.26, 0.85, 16, 1, true),
        materials.cushionSage
      );
      tunnel.position.set(0, 0.26, 0);
      tunnel.rotation.z = Math.PI / 2;
      tunnel.castShadow = true;
      group.add(tunnel);

      // Entrance hoops
      [-0.42, 0.42].forEach((x) => {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.03, 8, 16), materials.terracotta);
        hoop.position.set(x, 0.26, 0);
        hoop.rotation.y = Math.PI / 2;
        group.add(hoop);
      });
      break;
    }

    case 'pet_water_fountain': {
      // Ceramic base tier
      const baseTier = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.14, 16), materials.creamPlaster);
      baseTier.position.y = 0.07;
      baseTier.castShadow = true;
      group.add(baseTier);

      // Lower water bowl
      const lowerWater = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 16), materials.water);
      lowerWater.position.y = 0.12;
      group.add(lowerWater);

      // Upper dome dome
      const upperDome = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), materials.creamPlaster);
      upperDome.position.y = 0.14;
      group.add(upperDome);

      // Bubbling water crest
      const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), materials.water);
      bubble.position.y = 0.28;
      group.add(bubble);
      break;
    }

    case 'pet_cat_tree': {
      // Heavy stable base
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.05, 0.65), materials.fabricCream);
      base.position.y = 0.025;
      base.castShadow = true;
      group.add(base);

      // Main sisal post
      const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 10), materials.woodLight);
      post1.position.set(-0.16, 0.4, -0.16);
      post1.castShadow = true;
      group.add(post1);

      // Mid platform
      const midPlate = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.48), materials.fabricCream);
      midPlate.position.set(0, 0.78, 0);
      midPlate.castShadow = true;
      group.add(midPlate);

      // Upper post
      const post2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.5, 10), materials.woodLight);
      post2.position.set(0.12, 1.05, 0.12);
      post2.castShadow = true;
      group.add(post2);

      // Crow's nest lookout bed
      const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 16), materials.cushionSage);
      topRim.position.set(0.12, 1.34, 0.12);
      topRim.rotation.x = Math.PI / 2;
      topRim.castShadow = true;
      group.add(topRim);

      const topCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 14), materials.fabricCream);
      topCushion.position.set(0.12, 1.32, 0.12);
      group.add(topCushion);

      // Dangling fuzzy toy puff
      const string = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.18, 4), materials.woodDark);
      string.position.set(-0.1, 0.68, 0);
      group.add(string);

      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), materials.flowerPink);
      puff.position.set(-0.1, 0.58, 0);
      group.add(puff);
      break;
    }

    default: {
      const placeholder = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), materials.woodOak);
      placeholder.position.y = 0.2;
      group.add(placeholder);
      break;
    }
  }

  return group;
}

/**
 * Creates a translucent holographic 3D preview model with ground footprint indicator.
 * Accurately sizes the ground tile marker to the item's rotated multi-tile span!
 */
export function createTranslucentPreview(
  itemId: string,
  isValid: boolean,
  spanX: number = 1,
  spanY: number = 1,
  spacing: number = 1.0
): THREE.Group {
  const model = createItemModel(itemId);

  // Soft glowing tint color based on validity
  const tintColor = isValid ? 0x47a33b : 0xe04848;
  const emissiveColor = isValid ? 0x228822 : 0xaa2222;

  // Make all sub-meshes translucent with validity tint
  model.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = false;
      child.receiveShadow = false;
      child.material = new THREE.MeshStandardMaterial({
        color: tintColor,
        emissive: emissiveColor,
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.1,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      });
    }
  });

  // Add ground marker / footprint sized to exact spanX * spacing by spanY * spacing
  const footGroup = new THREE.Group();
  footGroup.name = 'placement_footprint';

  const footW = Math.max(0.85, spanX * spacing - 0.06);
  const footD = Math.max(0.85, spanY * spacing - 0.06);

  const planeGeo = new THREE.PlaneGeometry(footW, footD);
  const planeMat = new THREE.MeshBasicMaterial({
    color: tintColor,
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const plane = new THREE.Mesh(planeGeo, planeMat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = 0.02;
  footGroup.add(plane);

  // Footprint border lines
  const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(footW, 0.03, footD));
  const lineMat = new THREE.LineBasicMaterial({
    color: isValid ? 0x66ee66 : 0xff4444,
  });
  const border = new THREE.LineSegments(edges, lineMat);
  border.position.y = 0.025;
  footGroup.add(border);

  // Status indicator glyph on ground
  if (isValid) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.26, 16),
      new THREE.MeshBasicMaterial({ color: 0x47a33b, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    footGroup.add(ring);
  } else {
    const x1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.015, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xe04848 })
    );
    x1.rotation.y = Math.PI / 4;
    x1.position.y = 0.03;
    footGroup.add(x1);

    const x2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.015, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xe04848 })
    );
    x2.rotation.y = -Math.PI / 4;
    x2.position.y = 0.03;
    footGroup.add(x2);
  }

  model.add(footGroup);
  return model;
}

/**
 * Procedural 3D Pet Companion Model
 * Styled with cute chibi proportions, species-specific ears/tails,
 * growth stages, and customizable accessories.
 */
export function createPetModel(
  pet: PetData,
  breedOverride?: PetBreedVariant,
  isSleeping: boolean = false
): THREE.Group {
  const group = new THREE.Group();
  group.name = `pet_${pet.id}`;

  const breed =
    breedOverride ||
    PET_BREEDS.find((b) => b.id === pet.breedId) ||
    PET_BREEDS.find((b) => b.species === pet.species) ||
    PET_BREEDS[0];

  const baseCol = new THREE.Color(breed.baseColor);
  const secCol = new THREE.Color(breed.secondaryColor || '#FFFFFF');
  const accentCol = new THREE.Color(breed.accentColor || '#333333');

  const baseMat = new THREE.MeshStandardMaterial({
    color: baseCol,
    roughness: 0.65,
    metalness: 0.05,
  });

  const secMat = new THREE.MeshStandardMaterial({
    color: secCol,
    roughness: 0.7,
    metalness: 0.05,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: accentCol,
    roughness: 0.6,
    metalness: 0.1,
  });

  const noseMat = new THREE.MeshStandardMaterial({
    color: pet.species === 'duck' ? 0xff7b1c : 0x221a16,
    roughness: 0.5,
  });

  const pinkInnerMat = new THREE.MeshStandardMaterial({
    color: 0xffa8b8,
    roughness: 0.8,
  });

  // Scale based on growth stage
  let stageScale = 1.0;
  if (pet.stage === 'baby') stageScale = 0.65;
  else if (pet.stage === 'young') stageScale = 0.85;
  else stageScale = 1.05;

  const root = new THREE.Group();
  root.scale.set(stageScale, stageScale, stageScale);

  if (pet.species === 'duck') {
    // --- DUCK ANATOMY ---
    // Body: rounded plump egg
    const duckBodyGeo = new THREE.SphereGeometry(0.2, 16, 14);
    duckBodyGeo.scale(1.0, 0.85, 1.2);
    const duckBody = new THREE.Mesh(duckBodyGeo, baseMat);
    duckBody.position.set(0, 0.22, 0);
    duckBody.castShadow = true;
    root.add(duckBody);

    // Wings
    const wingGeo = new THREE.SphereGeometry(0.12, 10, 8);
    wingGeo.scale(0.3, 0.8, 1.1);
    const wingL = new THREE.Mesh(wingGeo, secMat);
    wingL.position.set(0.18, 0.23, 0);
    wingL.rotation.z = -0.2;
    wingL.castShadow = true;
    root.add(wingL);

    const wingR = new THREE.Mesh(wingGeo, secMat);
    wingR.position.set(-0.18, 0.23, 0);
    wingR.rotation.z = 0.2;
    wingR.castShadow = true;
    root.add(wingR);

    // Head
    const headGroup = new THREE.Group();
    headGroup.name = 'pet_head';
    headGroup.position.set(0, 0.38, 0.12);

    const duckHead = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), baseMat);
    duckHead.castShadow = true;
    headGroup.add(duckHead);

    // Bill
    const billGeo = new THREE.CylinderGeometry(0.045, 0.07, 0.12, 10);
    billGeo.scale(1.2, 0.4, 1.0);
    const bill = new THREE.Mesh(billGeo, noseMat);
    bill.position.set(0, -0.02, 0.14);
    bill.rotation.x = Math.PI / 2;
    headGroup.add(bill);

    // Eyes
    [-0.09, 0.09].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), materials.eyeBlack);
      eye.position.set(ex, 0.04, 0.11);
      headGroup.add(eye);
      const shine = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), materials.eyeShine);
      shine.position.set(ex + 0.008, 0.052, 0.13);
      headGroup.add(shine);
    });

    // Cheeks
    [-0.12, 0.12].forEach((cx) => {
      const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.028, 8), materials.blushPink);
      cheek.position.set(cx, 0.0, 0.1);
      cheek.rotation.y = cx > 0 ? 0.6 : -0.6;
      headGroup.add(cheek);
    });

    root.add(headGroup);

    // Tail Feathers
    const tailGeo = new THREE.ConeGeometry(0.06, 0.14, 6);
    const tail = new THREE.Mesh(tailGeo, baseMat);
    tail.name = 'pet_tail';
    tail.position.set(0, 0.28, -0.22);
    tail.rotation.x = -Math.PI / 3;
    tail.castShadow = true;
    root.add(tail);

    // Webbed feet
    [-0.08, 0.08].forEach((fx) => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.02, 0.12), noseMat);
      foot.position.set(fx, 0.02, 0.04);
      foot.castShadow = true;
      root.add(foot);
    });
  } else {
    // --- QUADRUPED MAMMALS (Cat, Dog, Rabbit, Hamster, Fox, Bear) ---
    // Body: cute chubby oval
    const bodyGeo = new THREE.SphereGeometry(0.2, 16, 14);
    const isHamster = pet.species === 'hamster';
    bodyGeo.scale(isHamster ? 1.05 : 0.95, isHamster ? 0.95 : 0.9, 1.25);
    const body = new THREE.Mesh(bodyGeo, baseMat);
    body.position.set(0, 0.22, 0);
    body.castShadow = true;
    root.add(body);

    // Soft Cream Belly Patch
    const bellyGeo = new THREE.SphereGeometry(0.18, 12, 12);
    bellyGeo.scale(0.85, 0.8, 1.1);
    const belly = new THREE.Mesh(bellyGeo, secMat);
    belly.position.set(0, 0.19, 0.04);
    root.add(belly);

    // 4 Stubby Paws
    const pawGeo = new THREE.SphereGeometry(0.065, 8, 8);
    pawGeo.scale(0.85, 0.65, 1.1);
    const pawPositions = [
      [0.12, 0.05, 0.14],
      [-0.12, 0.05, 0.14],
      [0.13, 0.05, -0.12],
      [-0.13, 0.05, -0.12],
    ];
    pawPositions.forEach(([px, py, pz]) => {
      const paw = new THREE.Mesh(pawGeo, secMat);
      paw.position.set(px, py, pz);
      paw.castShadow = true;
      root.add(paw);
    });

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.name = 'pet_head';
    headGroup.position.set(0, isHamster ? 0.32 : 0.36, 0.16);

    // Head Sphere
    const headRadius = isHamster ? 0.17 : pet.stage === 'baby' ? 0.2 : 0.18;
    const headGeo = new THREE.SphereGeometry(headRadius, 16, 14);
    if (isHamster) {
      headGeo.scale(1.15, 0.95, 1.0); // Chubby cheeks
    }
    const head = new THREE.Mesh(headGeo, baseMat);
    head.castShadow = true;
    headGroup.add(head);

    // Snout / Muzzle
    const snoutGeo = new THREE.SphereGeometry(0.08, 10, 8);
    snoutGeo.scale(1.1, 0.75, 1.0);
    const snout = new THREE.Mesh(snoutGeo, secMat);
    snout.position.set(0, -0.04, headRadius * 0.75);
    headGroup.add(snout);

    // Button Nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), noseMat);
    nose.position.set(0, -0.01, headRadius * 0.75 + 0.075);
    headGroup.add(nose);

    // Eyes
    [-0.085, 0.085].forEach((ex) => {
      if (isSleeping) {
        // Closed cozy eye arc
        const sleepRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.025, 0.007, 6, 8, Math.PI),
          materials.eyeBlack
        );
        sleepRing.position.set(ex, 0.02, headRadius * 0.88);
        sleepRing.rotation.z = Math.PI;
        headGroup.add(sleepRing);
      } else {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), materials.eyeBlack);
        eye.position.set(ex, 0.03, headRadius * 0.88);
        headGroup.add(eye);
        const shine = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), materials.eyeShine);
        shine.position.set(ex + 0.008, 0.045, headRadius * 0.88 + 0.022);
        headGroup.add(shine);
      }
    });

    // Blush Cheeks
    [-0.12, 0.12].forEach((cx) => {
      const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.032, 8), materials.blushPink);
      cheek.position.set(cx, -0.03, headRadius * 0.78);
      cheek.rotation.y = cx > 0 ? 0.6 : -0.6;
      headGroup.add(cheek);
    });

    // SPECIES EARS
    if (pet.species === 'cat') {
      // Pointy cat ears
      [-0.11, 0.11].forEach((ex) => {
        const ear = new THREE.Group();
        const earMesh = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.13, 5), baseMat);
        earMesh.rotation.z = ex > 0 ? -0.3 : 0.3;
        earMesh.castShadow = true;
        ear.add(earMesh);
        const innerMesh = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.09, 4), pinkInnerMat);
        innerMesh.position.set(0, -0.01, 0.015);
        innerMesh.rotation.z = ex > 0 ? -0.3 : 0.3;
        ear.add(innerMesh);
        ear.position.set(ex, headRadius * 0.8, 0.02);
        headGroup.add(ear);
      });
    } else if (pet.species === 'dog') {
      const isCorgiOrShiba = pet.breedId.includes('corgi') || pet.breedId.includes('shiba');
      if (isCorgiOrShiba) {
        // Upright perky ears
        [-0.12, 0.12].forEach((ex) => {
          const ear = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.15, 6), baseMat);
          ear.position.set(ex, headRadius * 0.85, 0.01);
          ear.rotation.z = ex > 0 ? -0.4 : 0.4;
          ear.castShadow = true;
          headGroup.add(ear);
        });
      } else {
        // Floppy drop ears
        [-0.14, 0.14].forEach((ex) => {
          const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.12, 6, 8), baseMat);
          ear.position.set(ex, headRadius * 0.45, 0.02);
          ear.rotation.z = ex > 0 ? -0.4 : 0.4;
          ear.rotation.x = 0.2;
          ear.castShadow = true;
          headGroup.add(ear);
        });
      }
    } else if (pet.species === 'rabbit') {
      // Long tall bunny ears
      [-0.08, 0.08].forEach((ex) => {
        const earGroup = new THREE.Group();
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.24, 6, 8), baseMat);
        ear.castShadow = true;
        earGroup.add(ear);
        const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.18, 4, 6), pinkInnerMat);
        inner.position.z = 0.02;
        earGroup.add(inner);
        earGroup.position.set(ex, headRadius * 0.95 + 0.1, -0.02);
        earGroup.rotation.z = ex > 0 ? -0.18 : 0.18;
        headGroup.add(earGroup);
      });
    } else if (pet.species === 'fox') {
      // Fox grand upright ears with dark tips
      [-0.12, 0.12].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 5), accentMat);
        ear.position.set(ex, headRadius * 0.85, 0.02);
        ear.rotation.z = ex > 0 ? -0.35 : 0.35;
        ear.castShadow = true;
        headGroup.add(ear);
      });
    } else if (pet.species === 'bear') {
      // Round teddy bear ears
      [-0.14, 0.14].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), baseMat);
        ear.position.set(ex, headRadius * 0.85, -0.02);
        headGroup.add(ear);
        const inner = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), secMat);
        inner.position.set(ex * 0.92, headRadius * 0.85, 0.02);
        headGroup.add(inner);
      });
    } else if (pet.species === 'hamster') {
      // Mini button ears
      [-0.14, 0.14].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), pinkInnerMat);
        ear.position.set(ex, headRadius * 0.75, 0.0);
        headGroup.add(ear);
      });
    }

    root.add(headGroup);

    // SPECIES TAIL
    const tailGroup = new THREE.Group();
    tailGroup.name = 'pet_tail';

    if (pet.species === 'fox') {
      // Grand bushy plume tail
      const tailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 8), baseMat);
      tailMesh.position.set(0, 0.16, -0.18);
      tailMesh.rotation.x = -Math.PI / 3;
      tailMesh.castShadow = true;
      tailGroup.add(tailMesh);
      // White tip
      const tipMesh = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 8), secMat);
      tipMesh.position.set(0, 0.3, -0.27);
      tipMesh.rotation.x = -Math.PI / 3;
      tailGroup.add(tipMesh);
      tailGroup.position.set(0, 0.18, -0.16);
      root.add(tailGroup);
    } else if (pet.species === 'cat') {
      // Curved arching tail
      const catTail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.035, 0.28, 8),
        baseMat
      );
      catTail.position.set(0, 0.14, -0.12);
      catTail.rotation.x = -Math.PI / 4;
      catTail.castShadow = true;
      tailGroup.add(catTail);
      tailGroup.position.set(0, 0.2, -0.18);
      root.add(tailGroup);
    } else if (pet.species === 'dog') {
      // Wagging perky dog tail
      const dogTail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.04, 0.2, 8),
        baseMat
      );
      dogTail.position.set(0, 0.1, -0.08);
      dogTail.rotation.x = -Math.PI / 4;
      dogTail.castShadow = true;
      tailGroup.add(dogTail);
      tailGroup.position.set(0, 0.2, -0.18);
      root.add(tailGroup);
    } else if (pet.species === 'rabbit') {
      // Fluffy cotton puff ball tail
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), secMat);
      puff.position.set(0, 0.2, -0.24);
      puff.castShadow = true;
      root.add(puff);
    } else if (pet.species === 'bear') {
      // Cute round stub tail
      const bearTail = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), baseMat);
      bearTail.position.set(0, 0.2, -0.23);
      root.add(bearTail);
    } else if (pet.species === 'hamster') {
      // Tiny dot tail
      const hamTail = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), pinkInnerMat);
      hamTail.position.set(0, 0.15, -0.21);
      root.add(hamTail);
    }

    // ACCESSORIES
    if (pet.accessoryId) {
      if (pet.accessoryId === 'bell_collar') {
        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(0.14, 0.025, 8, 16),
          new THREE.MeshStandardMaterial({ color: 0xd93838, roughness: 0.5 })
        );
        collar.position.set(0, 0.27, 0.1);
        collar.rotation.x = Math.PI / 2.5;
        root.add(collar);

        const bell = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), materials.brassGold);
        bell.position.set(0, 0.22, 0.22);
        root.add(bell);
      } else if (pet.accessoryId === 'red_bowtie') {
        const bowGroup = new THREE.Group();
        const bowL = new THREE.Mesh(
          new THREE.ConeGeometry(0.045, 0.09, 4),
          new THREE.MeshStandardMaterial({ color: 0xc92a2a })
        );
        bowL.rotation.z = Math.PI / 2;
        bowL.position.x = -0.045;
        bowGroup.add(bowL);

        const bowR = new THREE.Mesh(
          new THREE.ConeGeometry(0.045, 0.09, 4),
          new THREE.MeshStandardMaterial({ color: 0xc92a2a })
        );
        bowR.rotation.z = -Math.PI / 2;
        bowR.position.x = 0.045;
        bowGroup.add(bowR);

        const centerKnot = new THREE.Mesh(
          new THREE.SphereGeometry(0.025, 6, 6),
          materials.brassGold
        );
        bowGroup.add(centerKnot);

        bowGroup.position.set(0, 0.24, 0.22);
        root.add(bowGroup);
      } else if (pet.accessoryId === 'flower_crown') {
        const garland = new THREE.Group();
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const flowerMat = i % 2 === 0 ? materials.flowerPink : materials.flowerYellow;
          const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.03, 0), flowerMat);
          fl.position.set(Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13);
          garland.add(fl);
        }
        garland.position.set(0, headRadius * 0.95 + 0.35, 0.16);
        root.add(garland);
      } else if (pet.accessoryId === 'pastel_bandana') {
        const bandana = new THREE.Mesh(
          new THREE.ConeGeometry(0.09, 0.12, 3),
          new THREE.MeshStandardMaterial({ color: 0x4da378, roughness: 0.7 })
        );
        bandana.position.set(0, 0.23, 0.22);
        bandana.rotation.z = Math.PI;
        root.add(bandana);
      } else if (pet.accessoryId === 'star_pendant') {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), materials.warmGlow);
        star.position.set(0, 0.21, 0.22);
        root.add(star);
      }
    }
  }

  group.add(root);
  group.userData = {
    petId: pet.id,
    species: pet.species,
    stage: pet.stage,
    baseY: 0,
  };

  return group;
}

/**
 * Procedural 3D Pet Home & Accessories Model
 * Creates cozy pet bed (Basket, Chalet, Cushion, Nest) plus food & water dishes.
 */
export function createPetHomeModel(home: PetHomeCustomization): THREE.Group {
  const group = new THREE.Group();
  group.name = 'pet_home_station';

  // Base carpet / ground mat
  const rugGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.02, 16);
  const rugMat = new THREE.MeshStandardMaterial({
    color: 0xedd6b4,
    roughness: 0.9,
  });
  const rug = new THREE.Mesh(rugGeo, rugMat);
  rug.position.y = 0.01;
  rug.receiveShadow = true;
  group.add(rug);

  // 1. Bed Style
  if (home.bedStyle === 'basket') {
    // Wicker basket bed
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.07, 8, 16),
      materials.woodCedar
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.09;
    rim.castShadow = true;
    group.add(rim);

    const cushion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.08, 16),
      materials.cushionSage
    );
    cushion.position.y = 0.05;
    group.add(cushion);
  } else if (home.bedStyle === 'chalet') {
    // Wooden mini chalet doghouse
    const houseGroup = new THREE.Group();
    // Walls
    const walls = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.45, 0.52), materials.woodOak);
    walls.position.y = 0.24;
    walls.castShadow = true;
    houseGroup.add(walls);

    // Gabled Roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.28, 4), materials.terracotta);
    roof.position.y = 0.56;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    houseGroup.add(roof);

    // Arched Doorway (dark interior hole)
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.04), materials.woodDark);
    door.position.set(0, 0.14, 0.26);
    houseGroup.add(door);

    houseGroup.position.set(0, 0, -0.05);
    group.add(houseGroup);
  } else if (home.bedStyle === 'cushion') {
    // Plush donut cushion bed
    const donut = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.1, 10, 20),
      materials.cushionRose
    );
    donut.rotation.x = Math.PI / 2;
    donut.position.y = 0.1;
    donut.castShadow = true;
    group.add(donut);

    const inner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.06, 16),
      materials.fabricCream
    );
    inner.position.y = 0.04;
    group.add(inner);
  } else {
    // Rustic Twig Nest
    const nestRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.08, 6, 14),
      materials.woodDark
    );
    nestRim.rotation.x = Math.PI / 2;
    nestRim.position.y = 0.08;
    nestRim.castShadow = true;
    group.add(nestRim);

    const strawMat = new THREE.MeshStandardMaterial({ color: 0xdec890, roughness: 0.9 });
    const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.06, 14), strawMat);
    straw.position.y = 0.04;
    group.add(straw);
  }

  // 2. Food & Water Dishes
  const bowlColorMap = {
    cream: materials.fabricCream,
    brass: materials.brassGold,
    mint: materials.cushionSage,
    terracotta: materials.terracotta,
  };
  const bowlMat = bowlColorMap[home.bowlColor] || materials.fabricCream;

  // Food dish (left front)
  const foodDish = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.05, 12), bowlMat);
  foodDish.position.set(-0.35, 0.03, 0.32);
  foodDish.castShadow = true;
  group.add(foodDish);

  const kibble = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.065, 0),
    new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.8 })
  );
  kibble.position.set(-0.35, 0.06, 0.32);
  group.add(kibble);

  // Water dish (right front)
  const waterDish = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.05, 12), bowlMat);
  waterDish.position.set(-0.14, 0.03, 0.35);
  waterDish.castShadow = true;
  group.add(waterDish);

  const waterSurface = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 10), materials.water);
  waterSurface.position.set(-0.14, 0.05, 0.35);
  group.add(waterSurface);

  // 3. Favorite Toy
  const toyGroup = new THREE.Group();
  if (home.favoriteToy === 'ball') {
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 10, 10),
      materials.flowerPink
    );
    ball.position.set(0.32, 0.07, 0.28);
    ball.castShadow = true;
    toyGroup.add(ball);
  } else if (home.favoriteToy === 'bone') {
    const bone = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.1, 6, 8), materials.fabricCream);
    bone.rotation.z = Math.PI / 3;
    bone.position.set(0.3, 0.04, 0.26);
    bone.castShadow = true;
    toyGroup.add(bone);
  } else if (home.favoriteToy === 'duck') {
    const miniDuck = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), materials.flowerYellow);
    miniDuck.position.set(0.3, 0.06, 0.28);
    toyGroup.add(miniDuck);
  } else {
    // Feather toy
    const wand = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.16, 4), materials.woodCedar);
    wand.rotation.z = Math.PI / 4;
    wand.position.set(0.3, 0.05, 0.25);
    toyGroup.add(wand);
  }
  group.add(toyGroup);

  return group;
}

/**
 * Creates an authentic Philippine Coconut Palm Tree (Niyog)
 * Slender ringed trunk with natural organic curvature, drooping tropical fronds, and coconuts
 */
export function createCoconutPalm(
  scale: number = 1.0,
  leanAngle: number = 0.14,
  leanDir: number = 0
): THREE.Group {
  const palm = new THREE.Group();
  palm.name = 'tree_coconut_palm';

  // 1. Slender ringed trunk with natural graceful arch
  const trunkGroup = new THREE.Group();
  const segmentCount = 6;
  const segHeight = 0.52;
  let currX = 0;
  let currZ = 0;
  let currY = 0;

  for (let s = 0; s < segmentCount; s++) {
    const bottomR = 0.17 - s * 0.012;
    const topR = 0.155 - s * 0.012;
    const segGeo = new THREE.CylinderGeometry(topR, bottomR, segHeight, 8);
    const segMesh = new THREE.Mesh(segGeo, materials.palmTrunk);
    segMesh.castShadow = true;
    segMesh.receiveShadow = true;

    // Organic progressive lean
    const stepLean = (s / segmentCount) * leanAngle;
    segMesh.position.set(currX, currY + segHeight / 2, currZ);
    segMesh.rotation.z = Math.cos(leanDir) * stepLean;
    segMesh.rotation.x = Math.sin(leanDir) * stepLean;
    trunkGroup.add(segMesh);

    // Ring node detail
    const ringGeo = new THREE.TorusGeometry(bottomR + 0.012, 0.012, 4, 8);
    const ring = new THREE.Mesh(ringGeo, materials.palmTrunk);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(currX, currY, currZ);
    trunkGroup.add(ring);

    currX += Math.sin(leanDir) * (0.05 + s * 0.02);
    currZ += Math.cos(leanDir) * (0.05 + s * 0.02);
    currY += segHeight * Math.cos(stepLean);
  }
  palm.add(trunkGroup);

  // 2. Crown of 8 gracefully drooping tropical palm fronds radiating in 360 deg
  const crownGroup = new THREE.Group();
  crownGroup.position.set(currX, currY, currZ);

  const frondCount = 8;
  for (let f = 0; f < frondCount; f++) {
    const angle = (f / frondCount) * Math.PI * 2 + (f % 2 === 0 ? 0 : 0.2);
    const frondGroup = new THREE.Group();
    frondGroup.rotation.y = angle;

    // Arching rib with 3 tiered drooping leaflet planes
    const rib = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.028, 1.4, 4),
      materials.palmTrunk
    );
    rib.position.set(0.65, 0.05, 0);
    rib.rotation.z = -Math.PI / 2.6 - (f % 3) * 0.08;
    frondGroup.add(rib);

    // Leaflet blades
    const bladeColor = f % 2 === 0 ? materials.palmFrond : materials.palmFrondLight;
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.42), bladeColor);
    blade1.position.set(0.48, 0.12, 0);
    blade1.rotation.z = -0.32;
    blade1.rotation.x = 0.12;
    blade1.userData = { isTreeCrown: true };
    frondGroup.add(blade1);

    const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.02, 0.35), bladeColor);
    blade2.position.set(0.95, -0.06, 0);
    blade2.rotation.z = -0.72;
    blade2.userData = { isTreeCrown: true };
    frondGroup.add(blade2);

    const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 4), bladeColor);
    bladeTip.position.set(1.22, -0.28, 0);
    bladeTip.rotation.z = -Math.PI / 1.9;
    bladeTip.userData = { isTreeCrown: true };
    frondGroup.add(bladeTip);

    crownGroup.add(frondGroup);
  }

  // 3. Cluster of 4 Coconuts nestled right under the fronds
  const coconutPositions = [
    [-0.1, -0.08, 0.08],
    [0.1, -0.06, -0.09],
    [-0.08, -0.09, -0.1],
    [0.11, -0.1, 0.07],
  ];
  coconutPositions.forEach(([cx, cy, cz]) => {
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), materials.coconut);
    nut.scale.set(0.95, 1.15, 0.95);
    nut.position.set(cx, cy, cz);
    nut.castShadow = true;
    crownGroup.add(nut);
  });

  palm.add(crownGroup);
  palm.scale.set(scale, scale, scale);
  palm.userData = { isTree: true, type: 'palm' };
  return palm;
}

/**
 * Creates a lush Tropical Shade Tree (Mango / Acacia / Narra style)
 * Broad, tiered umbrella-shaped rounded canopy providing peaceful dappled shade
 */
export function createTropicalShadeTree(
  scale: number = 1.0,
  type: 'mango' | 'acacia' = 'mango'
): THREE.Group {
  const tree = new THREE.Group();
  tree.name = `tree_shade_${type}`;

  // 1. Sturdy warm timber trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.28, 1.3, 8),
    materials.woodCedar
  );
  trunk.position.y = 0.65;
  trunk.castShadow = true;
  tree.add(trunk);

  // Spreading primary branches
  const branchL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.13, 0.85, 6),
    materials.woodCedar
  );
  branchL.position.set(-0.25, 1.25, 0.1);
  branchL.rotation.z = 0.55;
  tree.add(branchL);

  const branchR = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 0.8, 6),
    materials.woodCedar
  );
  branchR.position.set(0.28, 1.22, -0.12);
  branchR.rotation.z = -0.52;
  tree.add(branchR);

  // 2. Broad umbrella-like tiered lush green canopy
  const canopyClumps = [
    { x: 0, y: 1.85, z: 0, r: 1.05, sY: 0.82, mat: materials.tropicalCanopy },
    { x: -0.65, y: 1.75, z: 0.2, r: 0.85, sY: 0.75, mat: materials.tropicalCanopyLight },
    { x: 0.68, y: 1.72, z: -0.22, r: 0.88, sY: 0.75, mat: materials.tropicalCanopy },
    { x: 0.15, y: 2.15, z: 0.1, r: 0.92, sY: 0.72, mat: materials.tropicalCanopyLight },
    { x: -0.2, y: 1.7, z: -0.55, r: 0.78, sY: 0.72, mat: materials.tropicalCanopy },
    { x: 0.25, y: 1.68, z: 0.52, r: 0.75, sY: 0.7, mat: materials.tropicalCanopyLight },
  ];

  canopyClumps.forEach((clump) => {
    const fol = new THREE.Mesh(
      new THREE.DodecahedronGeometry(clump.r, 1),
      clump.mat
    );
    fol.position.set(clump.x, clump.y, clump.z);
    fol.scale.set(1.15, clump.sY, 1.15);
    fol.castShadow = true;
    fol.userData = { isTreeCrown: true };
    tree.add(fol);
  });

  tree.scale.set(scale, scale, scale);
  tree.userData = { isTree: true, type: 'shade' };
  return tree;
}

/**
 * Creates a blooming Calachuchi / Plumeria Tree
 * Sculptural branches with clusters of fragrant creamy white & yellow tropical blossoms
 */
export function createPlumeriaTree(scale: number = 1.0): THREE.Group {
  const plumeria = new THREE.Group();
  plumeria.name = 'tree_plumeria';

  // 1. Sculptural pale bark trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.18, 1.15, 8),
    materials.creamPlaster
  );
  trunk.position.y = 0.58;
  trunk.castShadow = true;
  plumeria.add(trunk);

  // Distinctive angled branches
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.09, 0.75, 6), materials.creamPlaster);
  b1.position.set(-0.24, 1.1, 0.08);
  b1.rotation.z = 0.65;
  plumeria.add(b1);

  const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.7, 6), materials.creamPlaster);
  b2.position.set(0.22, 1.05, -0.1);
  b2.rotation.z = -0.62;
  plumeria.add(b2);

  // 2. Glossy dark green leaves & clusters of 5-petal creamy white plumeria blossoms
  const clusters = [
    { x: -0.45, y: 1.45, z: 0.15 },
    { x: 0.42, y: 1.4, z: -0.18 },
    { x: 0.02, y: 1.6, z: 0.05 },
  ];

  clusters.forEach((cl) => {
    // Leaf crown clump
    const leafClump = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.48, 1),
      materials.tropicalCanopy
    );
    leafClump.position.set(cl.x, cl.y, cl.z);
    leafClump.scale.set(1.2, 0.75, 1.2);
    leafClump.userData = { isTreeCrown: true };
    plumeria.add(leafClump);

    // Creamy white plumeria blossoms with golden center
    [-0.15, 0.12].forEach((bx) => {
      const bloom = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.09, 0),
        materials.plumeriaCream
      );
      bloom.position.set(cl.x + bx, cl.y + 0.22, cl.z + (bx > 0 ? 0.1 : -0.1));
      bloom.userData = { isTreeCrown: true };
      plumeria.add(bloom);

      const center = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 6, 6),
        materials.plumeriaCenter
      );
      center.position.set(cl.x + bx, cl.y + 0.26, cl.z + (bx > 0 ? 0.1 : -0.1));
      center.userData = { isTreeCrown: true };
      plumeria.add(center);
    });
  });

  plumeria.scale.set(scale, scale, scale);
  plumeria.userData = { isTree: true, type: 'plumeria' };
  return plumeria;
}

/**
 * Creates a peaceful Philippine Bamboo Cluster (Kawayan)
 * Slender golden-green segmented stalks with delicate drooping plumes
 */
export function createBambooCluster(scale: number = 1.0): THREE.Group {
  const bamboo = new THREE.Group();
  bamboo.name = 'tree_bamboo_cluster';

  const stalkData = [
    { x: -0.18, z: -0.12, h: 2.4, r: 0.042 },
    { x: 0.14, z: 0.1, h: 2.7, r: 0.045 },
    { x: -0.06, z: 0.2, h: 2.2, r: 0.038 },
    { x: 0.22, z: -0.15, h: 2.5, r: 0.04 },
  ];

  stalkData.forEach((st) => {
    // Segmented stalk
    const stalkMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(st.r * 0.88, st.r, st.h, 6),
      materials.bamboo
    );
    stalkMesh.position.set(st.x, st.h / 2, st.z);
    stalkMesh.castShadow = true;
    bamboo.add(stalkMesh);

    // Nodes
    const nodeCount = 5;
    for (let n = 1; n < nodeCount; n++) {
      const ny = (st.h / nodeCount) * n;
      const node = new THREE.Mesh(
        new THREE.TorusGeometry(st.r + 0.008, 0.007, 4, 8),
        materials.bamboo
      );
      node.rotation.x = Math.PI / 2;
      node.position.set(st.x, ny, st.z);
      bamboo.add(node);
    }

    // Leafy plume at the top
    const plume = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.32, 1),
      materials.bambooLeaf
    );
    plume.position.set(st.x + 0.05, st.h + 0.08, st.z);
    plume.scale.set(1.1, 0.8, 1.1);
    plume.userData = { isTreeCrown: true };
    bamboo.add(plume);
  });

  bamboo.scale.set(scale, scale, scale);
  bamboo.userData = { isTree: true, type: 'bamboo' };
  return bamboo;
}

/**
 * Helper: Creates a Philippine-style capiz/jalousie shuttered window assembly
 */
function createProvincialWindow(width: number = 0.48, height: number = 0.52): THREE.Group {
  const win = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.06), materials.woodDark);
  win.add(frame);

  const pane = new THREE.Mesh(new THREE.BoxGeometry(width - 0.08, height - 0.08, 0.07), materials.warmGlow);
  win.add(pane);

  // Horizontal jalousie / capiz slats
  for (let i = -1; i <= 1; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(width - 0.06, 0.022, 0.08), materials.woodOak);
    bar.position.y = i * (height * 0.24);
    win.add(bar);
  }

  // Sill ledge
  const sill = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.04, 0.10), materials.woodCedar);
  sill.position.set(0, -height / 2 - 0.015, 0.02);
  win.add(sill);

  return win;
}

/**
 * Helper: Creates a pitched corrugated GI roof with overhanging eaves and ridge cap
 */
function createGabledCorrugatedRoof(
  width: number,
  depth: number,
  ridgeHeight: number,
  roofMat: THREE.Material,
  gableMat: THREE.Material
): THREE.Group {
  const roof = new THREE.Group();
  const halfW = width / 2;
  const slopeRun = depth / 2 + 0.18;
  const slopeLen = Math.hypot(slopeRun, ridgeHeight);
  const slopeAngle = Math.atan2(ridgeHeight, slopeRun);

  // Front & back pitched roof planes
  [-1, 1].forEach((dir) => {
    const plane = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.32, 0.06, slopeLen),
      roofMat
    );
    plane.position.set(0, ridgeHeight / 2, (dir * slopeRun) / 2);
    plane.rotation.x = dir * slopeAngle;
    plane.castShadow = true;
    plane.receiveShadow = true;
    roof.add(plane);
  });

  // Left & right triangular gable end walls (ExtrudeGeometry)
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-depth / 2, 0);
  gableShape.lineTo(depth / 2, 0);
  gableShape.lineTo(0, ridgeHeight - 0.02);
  gableShape.closePath();

  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: width - 0.04, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  gableGeo.translate(-(width - 0.04) / 2, 0, 0);
  const gableMesh = new THREE.Mesh(gableGeo, gableMat);
  gableMesh.castShadow = true;
  roof.add(gableMesh);

  // Ridge cap bar
  const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(width + 0.34, 0.065, 0.14), roofMat);
  ridgeCap.position.set(0, ridgeHeight + 0.01, 0);
  roof.add(ridgeCap);

  // Subtle fascia beams along eaves
  [-1, 1].forEach((dir) => {
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(width + 0.34, 0.055, 0.04), materials.woodLight);
    fascia.position.set(0, -0.02, dir * (halfW > 0 ? slopeRun : 0.8));
    roof.add(fascia);
  });

  return roof;
}

/**
 * Creates a modest Philippine Provincial House (concrete/stucco walls, dado trim,
 * front porch/veranda with steps, capiz/jalousie windows, corrugated gabled roof, potted plant)
 */
export function createProvincialHouseModel(
  variant: 'cream_terracotta' | 'mint_green' | 'sand_blue' = 'cream_terracotta'
): THREE.Group {
  const group = new THREE.Group();
  group.name = `provincial_house_${variant}`;

  const wallMat =
    variant === 'mint_green'
      ? materials.houseStuccoMint
      : variant === 'sand_blue'
      ? materials.houseStuccoSand
      : materials.houseStuccoCream;

  const roofMat =
    variant === 'mint_green'
      ? materials.roofGableGreen
      : variant === 'sand_blue'
      ? materials.roofGableBlue
      : materials.roofGableRed;

  const trimMat =
    variant === 'mint_green'
      ? materials.houseTrimTeal
      : variant === 'sand_blue'
      ? materials.woodCedar
      : materials.houseTrimTerracotta;

  // 1. Concrete foundation plinth (extends slightly below y=0 for flush terrain grounding)
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.28, 1.82), materials.stonePath);
  plinth.position.set(0, 0.04, 0.05);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // Porch front steps (+Z front)
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.10, 0.24), materials.roadConcrete);
  step1.position.set(0, 0.05, 1.04);
  step1.receiveShadow = true;
  group.add(step1);

  // 2. Main house walls & lower dado skirt
  const walls = new THREE.Mesh(new THREE.BoxGeometry(2.22, 1.32, 1.46), wallMat);
  walls.position.set(0, 0.84, -0.08);
  walls.castShadow = true;
  walls.receiveShadow = true;
  group.add(walls);

  const dado = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.36, 1.49), trimMat);
  dado.position.set(0, 0.36, -0.08);
  dado.receiveShadow = true;
  group.add(dado);

  // 3. Front Porch Awning & Support Columns
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.07, 0.62), roofMat);
  porchRoof.position.set(0, 1.42, 0.88);
  porchRoof.rotation.x = 0.16;
  porchRoof.castShadow = true;
  group.add(porchRoof);

  [-0.95, 0.95].forEach((px) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.24, 0.09), materials.woodLight);
    col.position.set(px, 0.78, 0.90);
    col.castShadow = true;
    group.add(col);
  });

  // 4. Front Door & Porch Lantern
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.94, 0.06), materials.woodCedar);
  door.position.set(0, 0.65, 0.66);
  group.add(door);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), materials.brassGold);
  knob.position.set(0.16, 0.63, 0.70);
  group.add(knob);

  const porchLamp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), materials.warmGlow);
  porchLamp.position.set(0, 1.24, 0.72);
  group.add(porchLamp);

  // 5. Shuttered Front & Side Windows
  [-0.68, 0.68].forEach((wx) => {
    const fWin = createProvincialWindow(0.48, 0.50);
    fWin.position.set(wx, 0.90, 0.66);
    group.add(fWin);
  });

  [-1, 1].forEach((side) => {
    const sWin = createProvincialWindow(0.52, 0.48);
    sWin.rotation.y = (side * Math.PI) / 2;
    sWin.position.set(side * 1.12, 0.90, -0.08);
    group.add(sWin);
  });

  // 6. Corrugated Gabled Roof
  const roof = createGabledCorrugatedRoof(2.26, 1.50, 0.72, roofMat, wallMat);
  roof.position.set(0, 1.50, -0.08);
  group.add(roof);

  // 7. Potted Bougainvillea / Porch Fern accent
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.18, 8), materials.terracotta);
  pot.position.set(-0.72, 0.27, 0.84);
  group.add(pot);
  const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), materials.tropicalCanopy);
  shrub.position.set(-0.72, 0.42, 0.84);
  group.add(shrub);
  const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), materials.flowerPink);
  bloom.position.set(-0.68, 0.50, 0.88);
  group.add(bloom);

  return group;
}

/**
 * Creates a compact Philippine Sari-Sari Store / Neighborhood Variety Shop
 * Features: open front counter window with glass snack jars, striped awning, signage board, and wooden waiting bench
 */
export function createSariSariStoreModel(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'provincial_sari_sari_store';

  // 1. Concrete shop pad & step
  const pad = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.22, 1.56), materials.stonePath);
  pad.position.set(0, 0.03, 0.06);
  pad.receiveShadow = true;
  pad.castShadow = true;
  group.add(pad);

  // 2. Main shop walls (warm pastel cream & teal lower band)
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.90, 1.34, 1.24), materials.houseStuccoCream);
  body.position.set(0, 0.81, -0.04);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const lowerBand = new THREE.Mesh(new THREE.BoxGeometry(1.93, 0.55, 1.27), materials.houseTrimTeal);
  lowerBand.position.set(0, 0.42, -0.04);
  group.add(lowerBand);

  // 3. Recessed Display Counter Window (+Z face, left-center)
  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.62, 0.08), materials.woodDark);
  windowFrame.position.set(-0.22, 1.00, 0.58);
  group.add(windowFrame);

  const interiorBacking = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.52, 0.04), materials.warmGlow);
  interiorBacking.position.set(-0.22, 1.00, 0.59);
  group.add(interiorBacking);

  // Counter ledge protruding toward street
  const counterLedge = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.06, 0.24), materials.woodOak);
  counterLedge.position.set(-0.22, 0.70, 0.66);
  counterLedge.castShadow = true;
  group.add(counterLedge);

  // Colorful glass candy / snack jars on the counter
  const jarMats = [materials.flowerPink, materials.flowerYellow, materials.terracotta, materials.porcelainAqua];
  jarMats.forEach((mat, idx) => {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 8), mat);
    jar.position.set(-0.56 + idx * 0.18, 0.78, 0.67);
    group.add(jar);
  });

  // Side wooden shop door (right side)
  const sideDoor = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.94, 0.06), materials.woodCedar);
  sideDoor.position.set(0.62, 0.61, 0.58);
  group.add(sideDoor);

  // 4. Striped Blue-and-Cream Awning
  const awning = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.06, 0.54), materials.sariAwningBlue);
  awning.position.set(0, 1.40, 0.78);
  awning.rotation.x = 0.26;
  awning.castShadow = true;
  group.add(awning);

  [-0.58, 0, 0.58].forEach((sx) => {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.068, 0.55), materials.fabricCream);
    stripe.position.set(sx, 1.405, 0.78);
    stripe.rotation.x = 0.26;
    group.add(stripe);
  });

  // 5. Painted Wooden Shop Signboard above awning
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.06), materials.woodOak);
  signBoard.position.set(-0.1, 1.62, 0.62);
  group.add(signBoard);
  const signFace = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.17, 0.07), materials.creamPlaster);
  signFace.position.set(-0.1, 1.62, 0.62);
  group.add(signFace);

  // 6. Corrugated Sloped Roof
  const roof = createGabledCorrugatedRoof(1.94, 1.28, 0.58, materials.roofGableBlue, materials.houseStuccoCream);
  roof.position.set(0, 1.48, -0.04);
  group.add(roof);

  // 7. Cozy Wooden Waiting Bench (Bangko) along front right
  const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.045, 0.24), materials.woodOak);
  benchSeat.position.set(-0.35, 0.34, 0.72);
  benchSeat.castShadow = true;
  group.add(benchSeat);
  [-0.62, -0.08].forEach((bx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.20), materials.woodDark);
    leg.position.set(bx, 0.22, 0.72);
    group.add(leg);
  });

  return group;
}

/**
 * Creates a Philippine barangay utility pole with crossarm, ceramic insulators, and optional streetlamp
 */
export function createUtilityPoleAndLamp(includeLamp: boolean = true): THREE.Group {
  const group = new THREE.Group();
  group.name = 'barangay_utility_pole';

  // Concrete utility pole
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.082, 3.65, 8),
    materials.utilityConcrete
  );
  pole.position.y = 1.78;
  pole.castShadow = true;
  group.add(pole);

  // Steel/timber crossarm at top
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.06), materials.woodDark);
  arm.position.set(0, 3.36, 0);
  group.add(arm);

  // Ceramic insulators at ends (wires connect here)
  [-0.30, 0.30].forEach((ix) => {
    const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.09, 6), materials.ceramicWhite);
    ins.position.set(ix, 3.43, 0);
    group.add(ins);
  });

  if (includeLamp) {
    // Streetlamp arm extending toward road (+Z)
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.44), materials.ironBlack);
    bracket.position.set(0, 2.55, 0.22);
    bracket.rotation.x = -0.15;
    group.add(bracket);

    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.07, 8), materials.ironBlack);
    hood.position.set(0, 2.55, 0.44);
    group.add(hood);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), materials.warmGlow);
    bulb.position.set(0, 2.49, 0.44);
    group.add(bulb);
  }

  return group;
}

/**
 * Creates a gently sagging overhead electrical wire between two world coordinates
 */
export function createOverheadWireSegment(
  start: THREE.Vector3,
  end: THREE.Vector3,
  sag: number = 0.20
): THREE.Mesh {
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const geo = new THREE.TubeGeometry(curve, 12, 0.011, 5, false);
  return new THREE.Mesh(geo, materials.wireBlack);
}

/**
 * Creates a low Philippine concrete hollow-block yard fence (optionally with an open gate gap)
 */
export function createYardFenceSegment(totalWidth: number, hasGateGap: boolean = false): THREE.Group {
  const group = new THREE.Group();
  group.name = 'provincial_yard_fence';

  const makeWing = (w: number, centerX: number) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, 0.12), materials.hollowBlockWall);
    wall.position.set(centerX, 0.21, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.05, 0.16), materials.roadConcrete);
    cap.position.set(centerX, 0.44, 0);
    group.add(cap);
  };

  if (hasGateGap) {
    const gateGap = 1.08;
    const wingW = Math.max(0.4, (totalWidth - gateGap) / 2);
    const wingOffset = gateGap / 2 + wingW / 2;
    makeWing(wingW, -wingOffset);
    makeWing(wingW, wingOffset);

    // Gate pillars
    [-gateGap / 2, gateGap / 2, -totalWidth / 2, totalWidth / 2].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.18), materials.hollowBlockWall);
      pillar.position.set(px, 0.28, 0);
      pillar.castShadow = true;
      group.add(pillar);
    });
  } else {
    makeWing(totalWidth, 0);
    [-totalWidth / 2, totalWidth / 2].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.18), materials.hollowBlockWall);
      pillar.position.set(px, 0.28, 0);
      pillar.castShadow = true;
      group.add(pillar);
    });
  }

  return group;
}

/**
 * Creates a cultivated Philippine rice paddy plot (pilapil earthen dikes, shallow water, and rice stalk rows)
 */
export function createRicePaddyPlot(
  width: number,
  depth: number,
  stage: 'emerald' | 'ripening' | 'young' = 'emerald'
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'rice_paddy_plot';

  const riceMat =
    stage === 'ripening'
      ? materials.farmlandGolden
      : stage === 'young'
      ? materials.leavesLight
      : materials.farmlandGreen;

  // Shallow flooded paddy floor
  const waterGeo = new THREE.PlaneGeometry(width - 0.35, depth - 0.35);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeo, materials.paddyWater);
  waterMesh.position.y = 0.03;
  waterMesh.receiveShadow = true;
  group.add(waterMesh);

  // Raised earthen dikes (pilapil) around the four edges
  const dikeN = new THREE.Mesh(new THREE.BoxGeometry(width, 0.14, 0.28), materials.paddyBund);
  dikeN.position.set(0, 0.06, -depth / 2);
  group.add(dikeN);

  const dikeS = new THREE.Mesh(new THREE.BoxGeometry(width, 0.14, 0.28), materials.paddyBund);
  dikeS.position.set(0, 0.06, depth / 2);
  group.add(dikeS);

  const dikeW = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, depth), materials.paddyBund);
  dikeW.position.set(-width / 2, 0.06, 0);
  group.add(dikeW);

  const dikeE = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, depth), materials.paddyBund);
  dikeE.position.set(width / 2, 0.06, 0);
  group.add(dikeE);

  // Cultivated rice rows using InstancedMesh for crisp visual density & low draw calls
  const cols = Math.max(4, Math.floor((width - 0.8) / 0.95));
  const rows = Math.max(3, Math.floor((depth - 0.8) / 0.95));
  const tuftGeo = new THREE.ConeGeometry(0.20, 0.34, 5);
  const totalTufts = cols * rows;
  const instanced = new THREE.InstancedMesh(tuftGeo, riceMat, totalTufts);
  const dummy = new THREE.Object3D();
  let idx = 0;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const tx = -((cols - 1) * 0.9) / 2 + c * 0.9;
      const tz = -((rows - 1) * 0.9) / 2 + r * 0.9;
      dummy.position.set(tx, 0.17, tz);
      dummy.rotation.y = (c * 1.1 + r * 0.7) % Math.PI;
      dummy.scale.set(1.0, 0.85 + ((c + r) % 3) * 0.12, 1.0);
      dummy.updateMatrix();
      instanced.setMatrixAt(idx++, dummy.matrix);
    }
  }
  instanced.instanceMatrix.needsUpdate = true;
  group.add(instanced);

  return group;
}


