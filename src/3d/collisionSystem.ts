/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PlacedDecoration } from '../types/game';
import { SHOP_ITEM_MAP } from '../data/shopCatalog';

export interface CollisionObstacle {
  id: string;
  type: 'circle' | 'box';
  x: number;
  z: number;
  radius?: number;
  halfW?: number;
  halfD?: number;
  rotation?: number; // radians
  isDoorClearance?: boolean; // if true, allows passage near threshold
  topY?: number; // optional standable top height above ground
}

export function getObstacleTopHeight(obs: CollisionObstacle): number {
  if (typeof obs.topY === 'number') return obs.topY;
  const id = obs.id.toLowerCase();
  // Tall structures/trees/walls cannot be jumped onto
  if (
    id.includes('house') ||
    id.includes('cafe') ||
    id.includes('cottage') ||
    id.includes('store') ||
    id.includes('wall') ||
    id.includes('tree') ||
    id.includes('bamboo') ||
    id.includes('pole') ||
    id.includes('arch') ||
    id.includes('pergola') ||
    id.includes('gazebo') ||
    id.includes('lamp')
  ) {
    return 3.0;
  }
  if (id.includes('table') || id.includes('counter') || id.includes('bar') || id.includes('espresso') || id.includes('display')) {
    return 0.58;
  }
  if (id.includes('bench') || id.includes('chair') || id.includes('stool') || id.includes('sofa') || id.includes('seat')) {
    return 0.36;
  }
  if (id.includes('rock') || id.includes('planter') || id.includes('shrub') || id.includes('flower') || id.includes('crate')) {
    return 0.38;
  }
  return 0.44;
}

export function getStandableSurfaceHeight(
  x: number,
  z: number,
  playerRelY: number,
  baseGroundY: number,
  obstacles: CollisionObstacle[]
): number {
  let highest = baseGroundY;
  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const topH = getObstacleTopHeight(obs);
    if (topH > 1.5) continue;
    if (playerRelY >= topH - 0.22 && checkCircleObstacleCollision(x, z, 0.14, obs)) {
      highest = Math.max(highest, baseGroundY + topH);
    }
  }
  return highest;
}

export interface TownBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export const TOWN_GRID_COLS = 24;
export const TOWN_GRID_ROWS = 18;
export const TOWN_GRID_SPACING = 1.15;

export const INT_GRID_COLS = 9;
export const INT_GRID_ROWS = 7;
export const INT_GRID_SPACING = 1.0;

// Outer safety bounding box enclosing the expanded irregular countryside clearing
export const TOWN_BOUNDS: TownBounds = {
  minX: -14.2,
  maxX: 14.8,
  minZ: -11.2,
  maxZ: 11.6,
};

// Expanded 9x7 Café Interior walkable room bounds (walls at x=±4.65, z=±3.65)
export const INTERIOR_BOUNDS: TownBounds = {
  minX: -4.25,
  maxX: 4.25,
  minZ: -3.25,
  maxZ: 3.25,
};

// Organic, irregular countryside property perimeter centered over the expanded neighborhood clearing
export const PERIMETER_CENTER_X = 0.4;
export const PERIMETER_CENTER_Z = 0.35;
export const PERIMETER_RX = 13.4;
export const PERIMETER_RZ = 10.6;
export const MAX_PLAYABLE_NORM_DIST = 0.97;

export function getBoundaryContourFactor(angle: number): number {
  return (
    1.0 +
    0.045 * Math.cos(angle * 2.0 - 0.3) +
    0.040 * Math.sin(angle * 3.0 + 0.8) +
    0.030 * Math.cos(angle * 5.0 - 0.5)
  );
}

/**
 * Returns normalized radial distance relative to the irregular countryside boundary.
 * <= 1.0 lies inside the walkable grassy clearing; > 1.0 rises into perimeter slopes & groves.
 */
export function getBoundaryNormDist(x: number, z: number): number {
  const dx = x - PERIMETER_CENTER_X;
  const dz = z - PERIMETER_CENTER_Z;
  const angle = Math.atan2(dz, dx);
  const ellDist = Math.hypot(dx / PERIMETER_RX, dz / PERIMETER_RZ);
  return ellDist / getBoundaryContourFactor(angle);
}

export function getBoundaryWorldPointAtAngle(angle: number, normDist: number = 1.0): [number, number] {
  const contour = getBoundaryContourFactor(angle);
  return [
    PERIMETER_CENTER_X + Math.cos(angle) * PERIMETER_RX * contour * normDist,
    PERIMETER_CENTER_Z + Math.sin(angle) * PERIMETER_RZ * contour * normDist,
  ];
}

export interface SceneryTreeDef {
  x: number;
  z: number;
  type: 'coconut' | 'mango' | 'acacia' | 'plumeria' | 'bamboo';
  scale: number;
  trunkRadius: number;
  leanAngle?: number;
  leanDir?: number;
}

export interface SceneryRockDef {
  x: number;
  z: number;
  radius: number;
  height: number;
}

export interface SceneryShrubDef {
  x: number;
  z: number;
  radius: number;
}

// Restrained shade trees tucked thoughtfully around neighborhood structures so open land stays clear for building
export const TOWN_SHADE_TREES: SceneryTreeDef[] = [
  { x: -5.4, z: -2.9, type: 'mango', scale: 1.22, trunkRadius: 0.24 },
  { x: 1.8, z: 4.1, type: 'coconut', scale: 1.08, trunkRadius: 0.20, leanAngle: 0.12, leanDir: 0.7 },
  { x: -6.2, z: 1.1, type: 'plumeria', scale: 1.12, trunkRadius: 0.20 },
  { x: 7.4, z: -4.2, type: 'acacia', scale: 1.18, trunkRadius: 0.22 },
];

// Irregular perimeter tree clusters placed organically along the expanded hillside slopes (leaving road passes clear)
export const TOWN_PERIMETER_TREES: SceneryTreeDef[] = [
  // North-West wooded knoll cluster
  { x: -12.0, z: -4.6, type: 'mango', scale: 1.28, trunkRadius: 0.24 },
  { x: -10.5, z: -6.8, type: 'bamboo', scale: 1.20, trunkRadius: 0.26 },
  { x: -8.0, z: -8.4, type: 'acacia', scale: 1.24, trunkRadius: 0.24 },
  { x: -4.8, z: -9.5, type: 'coconut', scale: 1.16, trunkRadius: 0.20, leanAngle: 0.10, leanDir: 0.4 },
  // North hillside edge
  { x: -1.6, z: -10.1, type: 'mango', scale: 1.25, trunkRadius: 0.24 },
  { x: 1.8, z: -10.2, type: 'bamboo', scale: 1.22, trunkRadius: 0.26 },
  { x: 5.2, z: -9.8, type: 'acacia', scale: 1.24, trunkRadius: 0.24 },
  { x: 8.8, z: -8.6, type: 'coconut', scale: 1.18, trunkRadius: 0.20, leanAngle: 0.11, leanDir: -0.5 },
  // East pasture slope (framing road pass north & south sides)
  { x: 11.6, z: -6.4, type: 'mango', scale: 1.22, trunkRadius: 0.24 },
  { x: 13.0, z: -3.2, type: 'bamboo', scale: 1.20, trunkRadius: 0.26 },
  { x: 13.6, z: 0.4, type: 'acacia', scale: 1.18, trunkRadius: 0.24 },
  { x: 13.6, z: 1.8, type: 'coconut', scale: 1.12, trunkRadius: 0.20, leanAngle: 0.12, leanDir: -0.2 },
  // South-East cluster framing road exit south side
  { x: 13.3, z: 5.4, type: 'coconut', scale: 1.16, trunkRadius: 0.20, leanAngle: 0.10, leanDir: 0.3 },
  { x: 11.4, z: 8.1, type: 'acacia', scale: 1.24, trunkRadius: 0.24 },
  { x: 8.4, z: 9.8, type: 'bamboo', scale: 1.18, trunkRadius: 0.26 },
  // South grassy slope
  { x: 4.5, z: 10.6, type: 'mango', scale: 1.22, trunkRadius: 0.24 },
  { x: 0.4, z: 10.8, type: 'coconut', scale: 1.14, trunkRadius: 0.20, leanAngle: 0.09, leanDir: -0.4 },
  { x: -3.8, z: 10.4, type: 'acacia', scale: 1.20, trunkRadius: 0.24 },
  { x: -7.5, z: 9.2, type: 'coconut', scale: 1.15, trunkRadius: 0.20, leanAngle: 0.11, leanDir: 0.5 },
  // South-West & West hillside framing western road exit & meadow
  { x: -10.8, z: 7.2, type: 'bamboo', scale: 1.22, trunkRadius: 0.26 },
  { x: -12.4, z: 1.4, type: 'acacia', scale: 1.20, trunkRadius: 0.24 },
  { x: -12.5, z: -1.6, type: 'plumeria', scale: 1.18, trunkRadius: 0.22 },
];

// Selective natural hillside rock outcrops along expanded outer slopes
export const TOWN_BOUNDARY_ROCKS: SceneryRockDef[] = [
  { x: -12.2, z: -3.1, radius: 0.78, height: 0.50 },
  { x: -9.4, z: -7.6, radius: 0.82, height: 0.54 },
  { x: 0.2, z: -10.3, radius: 0.78, height: 0.50 },
  { x: 10.6, z: -7.5, radius: 0.80, height: 0.52 },
  { x: 13.4, z: -1.5, radius: 0.72, height: 0.46 },
  { x: 10.2, z: 9.0, radius: 0.78, height: 0.50 },
  { x: -5.6, z: 9.9, radius: 0.76, height: 0.48 },
  { x: -12.3, z: 0.1, radius: 0.70, height: 0.44 },
];

// Irregular boundary flowering thickets tucked between perimeter trees
export const TOWN_BOUNDARY_SHRUBS: SceneryShrubDef[] = [
  { x: -11.3, z: -5.7, radius: 0.58 },
  { x: -6.4, z: -9.0, radius: 0.58 },
  { x: -3.2, z: -9.9, radius: 0.54 },
  { x: 3.5, z: -10.0, radius: 0.58 },
  { x: 7.0, z: -9.3, radius: 0.56 },
  { x: 12.4, z: -4.8, radius: 0.56 },
  { x: 13.5, z: 1.1, radius: 0.52 },
  { x: 12.4, z: 6.8, radius: 0.56 },
  { x: 6.5, z: 10.2, radius: 0.56 },
  { x: -1.6, z: 10.6, radius: 0.56 },
  { x: -9.2, z: 8.2, radius: 0.58 },
  { x: -12.2, z: 5.5, radius: 0.54 },
];

/**
 * Converts grid coordinate to world coordinate
 */
export function gridToWorld(
  gx: number,
  gy: number,
  cols: number = TOWN_GRID_COLS,
  rows: number = TOWN_GRID_ROWS,
  spacing?: number
): [number, number] {
  const effectiveSpacing = spacing ?? (cols >= 16 ? TOWN_GRID_SPACING : INT_GRID_SPACING);
  return [(gx - (cols - 1) / 2) * effectiveSpacing, (gy - (rows - 1) / 2) * effectiveSpacing];
}

export const EXT_COLS = TOWN_GRID_COLS;
export const EXT_ROWS = TOWN_GRID_ROWS;
export const INT_COLS = INT_GRID_COLS;
export const INT_ROWS = INT_GRID_ROWS;

/**
 * Converts world coordinate back to clamped grid coordinate
 */
export function worldToGrid(wx: number, wz: number, cols: number, rows: number): [number, number] {
  const spacing = cols >= 16 ? TOWN_GRID_SPACING : INT_GRID_SPACING;
  const gx = Math.round(wx / spacing + (cols - 1) / 2);
  const gy = Math.round(wz / spacing + (rows - 1) / 2);
  return [Math.max(0, Math.min(cols - 1, gx)), Math.max(0, Math.min(rows - 1, gy))];
}

/**
 * Returns [width, height] in grid cells for any catalog item ID
 */
export function getItemDimensions(itemId: string): { width: number; height: number } {
  const found = SHOP_ITEM_MAP.get(itemId);
  if (found) {
    return { width: found.width || 1, height: found.height || 1 };
  }
  return { width: 1, height: 1 };
}

/**
 * Returns rotated grid cell span [spanX, spanY] for an item placed at rotationDeg
 */
export function getItemSpan(itemId: string, rotationDeg: number = 0): { spanX: number; spanY: number } {
  const { width, height } = getItemDimensions(itemId);
  const normRot = (((rotationDeg || 0) % 360) + 360) % 360;
  const isRotated = normRot === 90 || normRot === 270;
  return {
    spanX: isRotated ? height : width,
    spanY: isRotated ? width : height,
  };
}

/**
 * Returns exact world center coordinates of a single-tile or multi-tile item whose top-left anchor is (gx, gy).
 */
export function getItemWorldCenter(
  gx: number,
  gy: number,
  cols: number,
  rows: number,
  itemId: string,
  rotationDeg: number = 0,
  spacing?: number
): [number, number] {
  const { spanX, spanY } = getItemSpan(itemId, rotationDeg);
  return gridToWorld(gx + (spanX - 1) / 2, gy + (spanY - 1) / 2, cols, rows, spacing);
}

/**
 * Calculates continuous natural ground elevation for any world coordinate (x, z).
 * - Expanded neighborhood clearing, Café yard, nearby homes, open buildable land, and access road are level (y = 0.0).
 * - Outside the irregular perimeter (normDist > 0.96), grassy hills rise unevenly in selected sectors
 *   and blend seamlessly into rolling countryside hills toward the misty horizon.
 * - Gentle valley passes carry the narrow access road out smoothly behind trees.
 */
export function getGroundHeightAt(x: number, z: number): number {
  const dx = x - PERIMETER_CENTER_X;
  const dz = z - PERIMETER_CENTER_Z;
  const angle = Math.atan2(dz, dx);
  const normDist = getBoundaryNormDist(x, z);

  // Comfortable level neighborhood clearing & open buildable meadows
  if (normDist <= 0.96) {
    return 0.0;
  }

  const extra = normDist - 0.96;

  // Varied hillside height by sector (gentle natural knolls in selected directions, never a uniform ring)
  const hillMod =
    0.88 +
    0.24 * Math.sin(angle * 2.0 + 0.9) +
    0.18 * Math.cos(angle * 3.0 - 0.4);

  // Keep a smooth valley pass along the curved East & West access road exits
  const expectedRoadZ =
    x > 12.2
      ? 2.85 + Math.min(2.2, (x - 12.2) * 0.14)
      : x < -11.4
      ? 2.85 + Math.min(2.2, (-11.4 - x) * 0.14)
      : 2.85;
  const distFromRoadAxis = Math.abs(z - expectedRoadAxisClamped(expectedRoadZ));
  const roadPassFactor =
    Math.abs(x) > 9.5 && distFromRoadAxis < 2.2
      ? Math.max(0.06, Math.min(1.0, (distFromRoadAxis - 0.85) / 1.35))
      : 1.0;

  const perimeterRise = Math.min(3.5, extra * 2.4 * hillMod) * roadPassFactor;

  // Rolling distant countryside swells beyond the hillside rim (radius > 19m)
  const radialDist = Math.hypot(x, z);
  const countrysideRolling =
    radialDist > 19
      ? Math.min(
          5.0,
          Math.max(
            0,
            (Math.sin(x * 0.085) * Math.cos(z * 0.085) * 0.9 +
              Math.sin((x - z) * 0.055) * 0.7 +
              0.85) *
              Math.min(1.0, (radialDist - 19) / 18)
          )
        ) * roadPassFactor
      : 0.0;

  // Soft horizon rim far out (radius > 42m) so distant countryside wraps the horizon completely
  const horizonSwell =
    radialDist > 42
      ? Math.min(4.5, (radialDist - 42) * 0.10) * (0.75 + 0.25 * Math.sin(angle * 4.0))
      : 0.0;

  return Math.max(0.0, perimeterRise + countrysideRolling + horizonSwell);
}

function expectedRoadAxisClamped(z: number): number {
  return z;
}

/**
 * Returns physical collision footprint for any catalog item ID
 */
export function getItemFootprint(itemId: string): { type: 'circle' | 'box' | 'walkable'; radius?: number; halfW?: number; halfD?: number } {
  // Walkable pathways, stepping stones, and floor rugs must never block movement
  if (
    itemId.includes('path') ||
    itemId.includes('stepping') ||
    itemId.includes('rug') ||
    itemId.includes('mat') ||
    itemId.includes('tile')
  ) {
    return { type: 'walkable' };
  }

  // Trees and natural foliage
  if (itemId.includes('tree') || itemId.includes('cypress') || itemId.includes('birch')) {
    return { type: 'circle', radius: 0.42 };
  }
  // Fountains and ponds
  if (itemId.includes('fountain') || itemId.includes('pond')) {
    return { type: 'circle', radius: 0.75 };
  }
  // Multi-tile and single-tile Tables and Counters
  if (itemId.includes('table') || itemId.includes('counter') || itemId.includes('bar')) {
    if (itemId.includes('round') || itemId.includes('outdoor_table')) {
      return { type: 'circle', radius: 0.32 };
    }
    if (itemId.includes('large_table') || itemId.includes('rect_table')) {
      return { type: 'box', halfW: 0.82, halfD: 0.38 };
    }
    if (itemId.includes('small') || itemId.includes('cafe_wood_table')) {
      return { type: 'box', halfW: 0.30, halfD: 0.30 };
    }
    if (itemId.includes('counter')) {
      return { type: 'box', halfW: 0.82, halfD: 0.32 };
    }
    return { type: 'box', halfW: 0.38, halfD: 0.35 };
  }
  // Sofas and long benches
  if (itemId.includes('sofa') || itemId.includes('bench') || itemId.includes('couch')) {
    if (itemId.includes('sofa')) {
      return { type: 'box', halfW: 0.76, halfD: 0.32 };
    }
    if (itemId.includes('wooden_bench') && itemId.startsWith('cafe_')) {
      return { type: 'box', halfW: 0.72, halfD: 0.24 };
    }
    return { type: 'box', halfW: 0.55, halfD: 0.22 };
  }
  // Beds
  if (itemId.includes('bed')) {
    return { type: 'box', halfW: 0.55, halfD: 0.65 };
  }
  // Refrigerators, food displays, cabinets, wardrobes, bookshelves
  if (
    itemId.includes('refrigerator') ||
    itemId.includes('food_display') ||
    itemId.includes('wardrobe') ||
    itemId.includes('cabinet') ||
    itemId.includes('shelf') ||
    itemId.includes('display') ||
    itemId.includes('bookcase') ||
    itemId.includes('curtains')
  ) {
    if (itemId.includes('wall_shelf') || itemId.includes('curtains')) {
      return { type: 'box', halfW: 0.38, halfD: 0.16 };
    }
    return { type: 'box', halfW: 0.38, halfD: 0.28 };
  }
  // Chairs, stools, outdoor chairs
  if (itemId.includes('chair') || itemId.includes('stool')) {
    if (itemId.includes('stool')) {
      return { type: 'circle', radius: 0.18 };
    }
    return { type: 'circle', radius: 0.22 };
  }
  // Lamps, lanterns, signs, clocks, vases
  if (
    itemId.includes('lamp') ||
    itemId.includes('lantern') ||
    itemId.includes('sign') ||
    itemId.includes('clock') ||
    itemId.includes('vase')
  ) {
    return { type: 'circle', radius: 0.20 };
  }
  // Pet beds and chalets
  if (itemId.includes('pet_bed') || itemId.includes('chalet') || itemId.includes('scratching')) {
    return { type: 'circle', radius: 0.38 };
  }
  // Fences
  if (itemId.includes('fence')) {
    return { type: 'box', halfW: 0.50, halfD: 0.16 };
  }

  // Large stones, rocks, and boulders (when placed as decorations)
  if (itemId.includes('rock') || itemId.includes('boulder') || itemId.includes('stone_lantern')) {
    return { type: 'circle', radius: 0.48 };
  }

  // Default cozy prop footprint
  return { type: 'circle', radius: 0.30 };
}

/**
 * Gathers all active physical obstacles in the Town environment
 */
export function getTownObstacles(
  placedDecorations: PlacedDecoration[],
  exteriorPhase: number,
  petUnlocked: boolean,
  cafeCenterWx: number,
  cafeCenterWz: number
): CollisionObstacle[] {
  const obstacles: CollisionObstacle[] = [];

  // 1. Café Exterior Building footprint
  if (exteriorPhase >= 2) {
    obstacles.push({
      id: 'cafe_building',
      type: 'box',
      x: cafeCenterWx,
      z: cafeCenterWz,
      halfW: 1.35,
      halfD: 1.35,
    });
  } else {
    obstacles.push({
      id: 'cafe_crate',
      type: 'box',
      x: cafeCenterWx,
      z: cafeCenterWz,
      halfW: 0.75,
      halfD: 0.75,
    });
  }

  // 2. Placed Furniture Items with multi-tile centered grid-to-world conversion (24x18 grid)
  placedDecorations.forEach((item) => {
    const footprint = getItemFootprint(item.itemId);
    if (footprint.type === 'walkable') return;

    const [worldX, worldZ] = getItemWorldCenter(
      item.gridX,
      item.gridY,
      TOWN_GRID_COLS,
      TOWN_GRID_ROWS,
      item.itemId,
      item.rotation || 0,
      TOWN_GRID_SPACING
    );
    obstacles.push({
      id: `placed_${item.instanceId}`,
      type: footprint.type,
      x: worldX,
      z: worldZ,
      radius: footprint.radius,
      halfW: footprint.halfW,
      halfD: footprint.halfD,
      rotation: item.rotation ? (item.rotation * Math.PI) / 180 : 0,
    });
  });

  // 3. Compact Neighborhood Buildings & Front Yard Borders:
  // Small Sari-Sari Store at [-1.15, 4.45] facing North onto the narrow access road
  obstacles.push({
    id: 'env_sari_sari_store',
    type: 'box',
    x: -1.15,
    z: 4.45,
    halfW: 1.04,
    halfD: 0.80,
  });

  // Modest House #1 (South-East across the access road from Café) at [4.4, 4.85] facing North
  obstacles.push({
    id: 'env_house_1',
    type: 'box',
    x: 4.4,
    z: 4.85,
    halfW: 1.20,
    halfD: 0.94,
  });
  obstacles.push({
    id: 'env_house_1_fence_l',
    type: 'box',
    x: 3.42,
    z: 3.50,
    halfW: 0.44,
    halfD: 0.09,
  });
  obstacles.push({
    id: 'env_house_1_fence_r',
    type: 'box',
    x: 5.38,
    z: 3.50,
    halfW: 0.44,
    halfD: 0.09,
  });

  // Modest House #2 (North-West neighbor near Café) at [-2.35, -2.85] facing South
  obstacles.push({
    id: 'env_house_2',
    type: 'box',
    x: -2.35,
    z: -2.85,
    halfW: 1.20,
    halfD: 0.94,
  });
  obstacles.push({
    id: 'env_house_2_fence_l',
    type: 'box',
    x: -3.33,
    z: -1.48,
    halfW: 0.44,
    halfD: 0.09,
  });
  obstacles.push({
    id: 'env_house_2_fence_r',
    type: 'box',
    x: -1.37,
    z: -1.48,
    halfW: 0.44,
    halfD: 0.09,
  });

  // Pet Sanctuary Home Station at [-2.8, 1.3] (when unlocked, perfectly matching 3D model)
  if (petUnlocked) {
    obstacles.push({
      id: 'env_pet_home',
      type: 'box',
      x: -2.8,
      z: 1.3,
      halfW: 0.52,
      halfD: 0.44,
    });
  }

  // 4. Natural Hillside Rock Outcrops (synced 1:1 with visible rock meshes)
  TOWN_BOUNDARY_ROCKS.forEach((rk, idx) => {
    obstacles.push({
      id: `rock_boulder_${idx}`,
      type: 'circle',
      x: rk.x,
      z: rk.z,
      radius: rk.radius,
    });
  });

  // 5. All Yard Shade Trees & Perimeter Tree Trunks (synced 1:1 with visible tree meshes)
  [...TOWN_SHADE_TREES, ...TOWN_PERIMETER_TREES].forEach((tree, idx) => {
    obstacles.push({
      id: `forest_tree_${idx}`,
      type: 'circle',
      x: tree.x,
      z: tree.z,
      radius: tree.trunkRadius,
    });
  });

  // 6. Irregular Boundary Shrub & Thicket Colliders (synced 1:1 with visible shrub clusters)
  TOWN_BOUNDARY_SHRUBS.forEach((sh, idx) => {
    obstacles.push({
      id: `boundary_hedge_${idx}`,
      type: 'circle',
      x: sh.x,
      z: sh.z,
      radius: sh.radius,
    });
  });

  return obstacles;
}

/**
 * Gathers obstacles for the expanded 9x7 Café Interior
 * Room spans x: [-4.25..4.25], z: [-3.25..3.25].
 * Service counter sits at [x: 2.05, z: -1.5] leaving wide walkable staff workspace behind (x: 2.45..4.25)
 * and a clear >= 1.5m staff entrance opening at its south end (z > -0.45).
 */
export function getInteriorObstacles(
  interiorDecorations: PlacedDecoration[],
  interiorPhase: number = 8
): CollisionObstacle[] {
  const obstacles: CollisionObstacle[] = [];

  // 1. Service Ordering Counter [x: 2.05, z: -1.5] (spanning z = -2.55 to -0.45, width 0.68m)
  // Leaves South staff passage (z = -0.45 to 3.25) and Back staff workspace (x = 2.40 to 4.25) open!
  obstacles.push({
    id: 'interior_counter',
    type: 'box',
    x: 2.05,
    z: -1.5,
    halfW: 0.35,
    halfD: 1.05,
  });

  // 2. Kitchen Butcher-Block Prep Table flush against North-East wall (interiorPhase >= 3)
  if (interiorPhase >= 3) {
    obstacles.push({
      id: 'interior_prep_table',
      type: 'box',
      x: 3.25,
      z: -3.15,
      halfW: 0.45,
      halfD: 0.30,
    });
  }

  // 3. Dessert Showcase flush against North wall (interiorPhase >= 4)
  if (interiorPhase >= 4) {
    obstacles.push({
      id: 'interior_dessert_case',
      type: 'box',
      x: 0.45,
      z: -3.15,
      halfW: 0.52,
      halfD: 0.28,
    });
  }

  // 4. Communal Bookcase flush against West wall (interiorPhase >= 6)
  if (interiorPhase >= 6) {
    obstacles.push({
      id: 'interior_bookcase',
      type: 'box',
      x: -4.22,
      z: 1.5,
      halfW: 0.20,
      halfD: 0.55,
    });
  }

  // 5. Hearth Fireplace flush against North-West wall (interiorPhase >= 8)
  if (interiorPhase >= 8) {
    obstacles.push({
      id: 'interior_fireplace',
      type: 'box',
      x: -3.15,
      z: -3.15,
      halfW: 0.55,
      halfD: 0.30,
    });
  }

  // 6. Placed Interior items with multi-tile centered grid-to-world conversion (9x7 grid)
  interiorDecorations.forEach((item) => {
    const footprint = getItemFootprint(item.itemId);
    if (footprint.type === 'walkable') return;
    const [wx, wz] = getItemWorldCenter(
      item.gridX,
      item.gridY,
      INT_GRID_COLS,
      INT_GRID_ROWS,
      item.itemId,
      item.rotation || 0,
      INT_GRID_SPACING
    );
    obstacles.push({
      id: `int_placed_${item.instanceId}`,
      type: footprint.type,
      x: wx,
      z: wz,
      radius: footprint.radius,
      halfW: footprint.halfW,
      halfD: footprint.halfD,
      rotation: item.rotation ? (item.rotation * Math.PI) / 180 : 0,
    });
  });

  return obstacles;
}

/**
 * Verifies via BFS that placing an interior item at (gx, gy) with span (spanX, spanY)
 * leaves unobstructed walkable paths from the Café entrance (4, 6) to:
 * 1) the main dining hall & ordering counter front (5, 2)
 * 2) the staff workspace behind the counter (7, 1) via an open staff entrance
 */
export function wouldPlacementBlockCafeAccess(
  gx: number,
  gy: number,
  spanX: number,
  spanY: number,
  itemId: string,
  interiorDecorations: PlacedDecoration[],
  movingInstanceId?: string | null
): { blocked: boolean; reason?: string } {
  // Walkable floor items like rugs never block navigation
  if (getItemFootprint(itemId).type === 'walkable') {
    return { blocked: false };
  }

  // Mark blocked grid cells on the 9x7 layout
  const grid: boolean[][] = Array.from({ length: INT_GRID_COLS }, () =>
    Array(INT_GRID_ROWS).fill(false)
  );

  // Built-in main counter (col 6, rows 1..2) & North wall galley (col 7, row 0) & Showcase (col 4, row 0)
  grid[6][1] = true;
  grid[6][2] = true;

  // Add existing solid interior items
  for (const placed of interiorDecorations) {
    if (placed.instanceId === movingInstanceId) continue;
    if (getItemFootprint(placed.itemId).type === 'walkable') continue;
    const pSpan = getItemSpan(placed.itemId, placed.rotation || 0);
    for (let dx = 0; dx < pSpan.spanX; dx++) {
      for (let dy = 0; dy < pSpan.spanY; dy++) {
        const px = placed.gridX + dx;
        const py = placed.gridY + dy;
        if (px >= 0 && px < INT_GRID_COLS && py >= 0 && py < INT_GRID_ROWS) {
          grid[px][py] = true;
        }
      }
    }
  }

  // Tentatively place candidate item
  for (let dx = 0; dx < spanX; dx++) {
    for (let dy = 0; dy < spanY; dy++) {
      const px = gx + dx;
      const py = gy + dy;
      if (px >= 0 && px < INT_GRID_COLS && py >= 0 && py < INT_GRID_ROWS) {
        grid[px][py] = true;
      }
    }
  }

  // Start at interior entrance threshold (col 4, row 5 — just inside the door)
  if (grid[4][5]) {
    return { blocked: true, reason: 'Blocks café entrance doorway' };
  }
  if (grid[5][2]) {
    return { blocked: true, reason: 'Blocks ordering counter front' };
  }
  if (grid[7][1]) {
    return { blocked: true, reason: 'Blocks staff workspace behind counter' };
  }

  // BFS flood fill from entrance landing (4, 5)
  const visited: boolean[][] = Array.from({ length: INT_GRID_COLS }, () =>
    Array(INT_GRID_ROWS).fill(false)
  );
  const queue: Array<[number, number]> = [[4, 5]];
  visited[4][5] = true;

  const dirs: Array<[number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    const [cx, cy] = queue.shift()!;
    for (const [ox, oy] of dirs) {
      const nx = cx + ox;
      const ny = cy + oy;
      if (
        nx >= 0 &&
        nx < INT_GRID_COLS &&
        ny >= 0 &&
        ny < INT_GRID_ROWS &&
        !visited[nx][ny] &&
        !grid[nx][ny]
      ) {
        visited[nx][ny] = true;
        queue.push([nx, ny]);
      }
    }
  }

  if (!visited[5][2]) {
    return { blocked: true, reason: 'Blocks path to ordering counter' };
  }
  if (!visited[7][1]) {
    return { blocked: true, reason: 'Blocks staff passage behind counter' };
  }

  return { blocked: false };
}

/**
 * Validates whether an item can be placed at (gx, gy), returning validity and a friendly reason if blocked.
 */
export function getPlacementValidation(
  gx: number,
  gy: number,
  currentLocation: 'town' | 'cafe_interior',
  placedDecorations: PlacedDecoration[],
  interiorDecorations: PlacedDecoration[],
  movingInstanceId?: string | null,
  activeItem?: { id: string; width?: number; height?: number } | null,
  activeRotation: number = 0
): { valid: boolean; reason?: string } {
  let itemW = 1;
  let itemH = 1;
  if (activeItem) {
    itemW = activeItem.width || 1;
    itemH = activeItem.height || 1;
  }
  const isRotated = activeRotation % 180 !== 0;
  const spanX = isRotated ? itemH : itemW;
  const spanY = isRotated ? itemW : itemH;

  const cols = currentLocation === 'town' ? EXT_COLS : INT_COLS;
  const rows = currentLocation === 'town' ? EXT_ROWS : INT_ROWS;

  if (gx < 0 || gx + spanX > cols || gy < 0 || gy + spanY > rows) {
    return { valid: false, reason: 'Outside buildable bounds' };
  }

  for (let dx = 0; dx < spanX; dx++) {
    for (let dy = 0; dy < spanY; dy++) {
      const cx = gx + dx;
      const cy = gy + dy;

      if (currentLocation === 'town') {
        if (cx >= 14 && cx <= 16 && cy >= 5 && cy <= 7) {
          return { valid: false, reason: 'Occupied by café building' };
        }
        if (cx === 15 && cy === 8) {
          return { valid: false, reason: 'Keep café entrance clear' };
        }
        if (cy === 11) {
          return { valid: false, reason: 'Cannot block access road' };
        }
        if (cx >= 10 && cx <= 11 && cy >= 12 && cy <= 13) {
          return { valid: false, reason: 'Occupied by sari-sari store' };
        }
        if (cx >= 14 && cx <= 16 && cy >= 12 && cy <= 13) {
          return { valid: false, reason: 'Occupied by house lot' };
        }
        if (cx >= 8 && cx <= 10 && cy >= 5 && cy <= 7) {
          return { valid: false, reason: 'Occupied by house lot' };
        }
        const [wx, wz] = gridToWorld(cx, cy, EXT_COLS, EXT_ROWS);
        if (getBoundaryNormDist(wx, wz) > 0.94) {
          return { valid: false, reason: 'Beyond hillside clearing' };
        }
      } else {
        if (cx === 6 && (cy === 1 || cy === 2)) {
          return { valid: false, reason: 'Occupied by service counter' };
        }
        if (cx === 4 && cy === 6) {
          return { valid: false, reason: 'Keep café doorway clear' };
        }
        if (cy === 0 && (cx === 1 || cx === 4 || cx === 7)) {
          return { valid: false, reason: 'Occupied by café fixture' };
        }
      }
    }
  }

  const list = currentLocation === 'town' ? placedDecorations : interiorDecorations;
  const candidateIsRug = activeItem?.id === 'cafe_rug';
  for (let i = 0; i < list.length; i++) {
    const placed = list[i];
    if (placed.instanceId === movingInstanceId) continue;
    if (currentLocation === 'cafe_interior' && placed.itemId === 'cafe_rug' && !candidateIsRug) {
      continue;
    }
    const shopItem = SHOP_ITEM_MAP.get(placed.itemId);
    const pW = shopItem?.width || 1;
    const pH = shopItem?.height || 1;
    const pRotated = (placed.rotation || 0) % 180 !== 0;
    const pSpanX = pRotated ? pH : pW;
    const pSpanY = pRotated ? pW : pH;

    const overlapX = gx < placed.gridX + pSpanX && gx + spanX > placed.gridX;
    const overlapY = gy < placed.gridY + pSpanY && gy + spanY > placed.gridY;

    if (overlapX && overlapY) {
      return { valid: false, reason: `Overlaps ${shopItem?.name || 'existing item'}` };
    }
  }

  if (currentLocation === 'cafe_interior' && activeItem) {
    const accessCheck = wouldPlacementBlockCafeAccess(
      gx,
      gy,
      spanX,
      spanY,
      activeItem.id,
      interiorDecorations,
      movingInstanceId
    );
    if (accessCheck.blocked) {
      return { valid: false, reason: accessCheck.reason };
    }
  }

  return { valid: true };
}

export function isPlacementValid(
  gx: number,
  gy: number,
  currentLocation: 'town' | 'cafe_interior',
  placedDecorations: PlacedDecoration[],
  interiorDecorations: PlacedDecoration[],
  movingInstanceId?: string | null,
  activeItem?: { id: string; width?: number; height?: number } | null,
  activeRotation: number = 0
): boolean {
  return getPlacementValidation(
    gx,
    gy,
    currentLocation,
    placedDecorations,
    interiorDecorations,
    movingInstanceId,
    activeItem,
    activeRotation
  ).valid;
}

/**
 * Checks if a circle at (x, z) with given radius intersects an obstacle
 */
export function checkCircleObstacleCollision(
  x: number,
  z: number,
  radius: number,
  obs: CollisionObstacle
): boolean {
  if (obs.type === 'circle') {
    const r = (obs.radius || 0.4) + radius;
    const distSq = (x - obs.x) * (x - obs.x) + (z - obs.z) * (z - obs.z);
    return distSq < r * r;
  } else {
    // Box collision (AABB or rotated OBB)
    const rot = obs.rotation || 0;
    const hw = (obs.halfW || 0.5) + radius;
    const hd = (obs.halfD || 0.5) + radius;

    if (Math.abs(rot) < 0.01) {
      // Fast AABB
      return (
        x >= obs.x - hw &&
        x <= obs.x + hw &&
        z >= obs.z - hd &&
        z <= obs.z + hd
      );
    } else {
      // Rotated OBB
      const cos = Math.cos(-rot);
      const sin = Math.sin(-rot);
      const localX = cos * (x - obs.x) - sin * (z - obs.z);
      const localZ = sin * (x - obs.x) + cos * (z - obs.z);
      return Math.abs(localX) <= hw && Math.abs(localZ) <= hd;
    }
  }
}

function isWithinPlayablePerimeter(x: number, z: number, bounds: TownBounds, bodyRadius: number): boolean {
  if (
    x < bounds.minX + bodyRadius ||
    x > bounds.maxX - bodyRadius ||
    z < bounds.minZ + bodyRadius ||
    z > bounds.maxZ - bodyRadius
  ) {
    return false;
  }
  // Enforce irregular hillside boundary in the outer town environment
  if (bounds.maxX > 5.0) {
    return getBoundaryNormDist(x, z) <= MAX_PLAYABLE_NORM_DIST;
  }
  return true;
}

function clampToIrregularPerimeter(x: number, z: number, bounds: TownBounds, bodyRadius: number): { x: number; z: number } {
  const cx = Math.max(bounds.minX + bodyRadius, Math.min(bounds.maxX - bodyRadius, x));
  const cz = Math.max(bounds.minZ + bodyRadius, Math.min(bounds.maxZ - bodyRadius, z));
  if (bounds.maxX <= 5.0) {
    return { x: cx, z: cz };
  }
  const nd = getBoundaryNormDist(cx, cz);
  if (nd <= MAX_PLAYABLE_NORM_DIST) {
    return { x: cx, z: cz };
  }
  const dx = cx - PERIMETER_CENTER_X;
  const dz = cz - PERIMETER_CENTER_Z;
  const angle = Math.atan2(dz, dx);
  const [bx, bz] = getBoundaryWorldPointAtAngle(angle, MAX_PLAYABLE_NORM_DIST);
  return {
    x: Math.max(bounds.minX + bodyRadius, Math.min(bounds.maxX - bodyRadius, bx)),
    z: Math.max(bounds.minZ + bodyRadius, Math.min(bounds.maxZ - bodyRadius, bz)),
  };
}

/**
 * Resolves movement with independent axis sliding against obstacles and the irregular countryside boundary.
 * Prevents getting stuck on corners or walking up solid hillside boundaries.
 */
export function resolveMovement(
  currentX: number,
  currentZ: number,
  targetX: number,
  targetZ: number,
  bodyRadius: number,
  obstacles: CollisionObstacle[],
  bounds: TownBounds,
  playerRelY: number = 0
): { x: number; z: number } {
  const activeObstacles =
    playerRelY > 0.05
      ? obstacles.filter((obs) => getObstacleTopHeight(obs) > playerRelY + 0.08)
      : obstacles;

  // Step 1: Clamp within rectangular safety limits & irregular natural perimeter
  const perimeterClamped = clampToIrregularPerimeter(targetX, targetZ, bounds, bodyRadius);
  const clampedTargetX = perimeterClamped.x;
  const clampedTargetZ = perimeterClamped.z;

  // Step 2: Try move on X axis first
  let newX = clampedTargetX;
  let collidesX = !isWithinPlayablePerimeter(newX, currentZ, bounds, bodyRadius);
  if (!collidesX) {
    for (let i = 0; i < activeObstacles.length; i++) {
      if (checkCircleObstacleCollision(newX, currentZ, bodyRadius, activeObstacles[i])) {
        collidesX = true;
        break;
      }
    }
  }
  if (collidesX) {
    newX = currentX; // Cannot move on X, keep current X
  }

  // Step 3: Try move on Z axis
  let newZ = clampedTargetZ;
  let collidesZ = !isWithinPlayablePerimeter(newX, newZ, bounds, bodyRadius);
  if (!collidesZ) {
    for (let i = 0; i < activeObstacles.length; i++) {
      if (checkCircleObstacleCollision(newX, newZ, bodyRadius, activeObstacles[i])) {
        collidesZ = true;
        break;
      }
    }
  }
  if (collidesZ) {
    newZ = currentZ; // Cannot move on Z, keep current Z
  }

  // Step 4: Smooth tangent slide along curved hillside boundary or obstacle corners
  if (newX === currentX && newZ === currentZ && (targetX !== currentX || targetZ !== currentZ)) {
    const projected = clampToIrregularPerimeter(targetX, targetZ, bounds, bodyRadius);
    let projBlocked = false;
    for (let i = 0; i < activeObstacles.length; i++) {
      if (checkCircleObstacleCollision(projected.x, projected.z, bodyRadius, activeObstacles[i])) {
        projBlocked = true;
        break;
      }
    }
    if (!projBlocked && isWithinPlayablePerimeter(projected.x, projected.z, bounds, bodyRadius)) {
      return projected;
    }

    const halfStepX = currentX + (clampedTargetX - currentX) * 0.5;
    let halfBlockedX = !isWithinPlayablePerimeter(halfStepX, currentZ, bounds, bodyRadius);
    if (!halfBlockedX) {
      for (let i = 0; i < activeObstacles.length; i++) {
        if (checkCircleObstacleCollision(halfStepX, currentZ, bodyRadius, activeObstacles[i])) {
          halfBlockedX = true;
          break;
        }
      }
    }
    if (!halfBlockedX) newX = halfStepX;

    const halfStepZ = currentZ + (clampedTargetZ - currentZ) * 0.5;
    let halfBlockedZ = !isWithinPlayablePerimeter(newX, halfStepZ, bounds, bodyRadius);
    if (!halfBlockedZ) {
      for (let i = 0; i < activeObstacles.length; i++) {
        if (checkCircleObstacleCollision(newX, halfStepZ, bodyRadius, activeObstacles[i])) {
          halfBlockedZ = true;
          break;
        }
      }
    }
    if (!halfBlockedZ) newZ = halfStepZ;
  }

  return { x: newX, z: newZ };
}

/**
 * Calculates obstacle and character avoidance steering vector for NPCs
 */
export function getNpcSteering(
  npcX: number,
  npcZ: number,
  targetX: number,
  targetZ: number,
  obstacles: CollisionObstacle[],
  playerX: number,
  playerZ: number,
  otherNpcs: Array<{ x: number; z: number }>
): { dirX: number; dirZ: number; isBlocked: boolean } {
  // Desired direction to target waypoint
  let toTargetX = targetX - npcX;
  let toTargetZ = targetZ - npcZ;
  const distToTarget = Math.hypot(toTargetX, toTargetZ);
  if (distToTarget > 0.001) {
    toTargetX /= distToTarget;
    toTargetZ /= distToTarget;
  }

  let steerX = toTargetX;
  let steerZ = toTargetZ;

  // 1. Avoid Player
  const pDist = Math.hypot(npcX - playerX, npcZ - playerZ);
  if (pDist < 1.4 && pDist > 0.01) {
    const pStrength = ((1.4 - pDist) * 2.5) / pDist;
    steerX += (npcX - playerX) * pStrength;
    steerZ += (npcZ - playerZ) * pStrength;
  }

  // 2. Avoid other NPCs
  for (let i = 0; i < otherNpcs.length; i++) {
    const o = otherNpcs[i];
    const oDist = Math.hypot(npcX - o.x, npcZ - o.z);
    if (oDist < 1.1 && oDist > 0.01) {
      const oStrength = ((1.1 - oDist) * 2.2) / oDist;
      steerX += (npcX - o.x) * oStrength;
      steerZ += (npcZ - o.z) * oStrength;
    }
  }

  // 3. Avoid static physical obstacles
  let obstacleCloseCount = 0;
  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    const obsDist = Math.hypot(npcX - obs.x, npcZ - obs.z);
    const safeRadius = (obs.radius || Math.max(obs.halfW || 0.5, obs.halfD || 0.5)) + 0.65;
    if (obsDist < safeRadius && obsDist > 0.01) {
      obstacleCloseCount++;
      const repulse = ((safeRadius - obsDist) * 2.8) / obsDist;
      steerX += (npcX - obs.x) * repulse;
      steerZ += (npcZ - obs.z) * repulse;
    }
  }

  const steerLen = Math.hypot(steerX, steerZ);
  if (steerLen > 0.001) {
    steerX /= steerLen;
    steerZ /= steerLen;
  }

  return {
    dirX: steerX,
    dirZ: steerZ,
    isBlocked: obstacleCloseCount >= 3,
  };
}

/**
 * Calculates a guaranteed safe, unobstructed standing position when getting up from a seat.
 * Tests candidate positions in priority order (front, front-angles, lateral sides, back) against all obstacles and boundaries.
 */
export function findSafeStandingPosition(
  seatX: number,
  seatZ: number,
  seatAngle: number,
  obstacles: CollisionObstacle[],
  bounds: TownBounds,
  bodyRadius: number = 0.28
): { x: number; z: number } {
  // Generate ordered list of candidate standing positions
  const candidates: Array<{ x: number; z: number }> = [];

  // 1. Direct front (standard exit direction facing outward from seat)
  const frontDistances = [0.65, 0.85, 1.05];
  for (const d of frontDistances) {
    candidates.push({
      x: seatX + Math.sin(seatAngle) * d,
      z: seatZ + Math.cos(seatAngle) * d,
    });
  }

  // 2. Front-right and front-left angles (45 deg and 30 deg exit)
  const angleOffsets = [Math.PI / 4, -Math.PI / 4, Math.PI / 6, -Math.PI / 6];
  for (const aOff of angleOffsets) {
    const a = seatAngle + aOff;
    candidates.push({
      x: seatX + Math.sin(a) * 0.70,
      z: seatZ + Math.cos(a) * 0.70,
    });
  }

  // 3. Lateral steps (right side and left side of seat)
  candidates.push({
    x: seatX + Math.sin(seatAngle + Math.PI / 2) * 0.65,
    z: seatZ + Math.cos(seatAngle + Math.PI / 2) * 0.65,
  });
  candidates.push({
    x: seatX + Math.sin(seatAngle - Math.PI / 2) * 0.65,
    z: seatZ + Math.cos(seatAngle - Math.PI / 2) * 0.65,
  });

  // 4. Back steps (if seat was placed facing a counter or wall)
  candidates.push({
    x: seatX - Math.sin(seatAngle) * 0.65,
    z: seatZ - Math.cos(seatAngle) * 0.65,
  });

  // 5. Radial search ring (16 evenly distributed angles at expanding radii)
  const radii = [0.60, 0.85, 1.15, 1.45];
  for (const r of radii) {
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI * 2) / 16;
      candidates.push({
        x: seatX + Math.sin(ang) * r,
        z: seatZ + Math.cos(ang) * r,
      });
    }
  }

  // Find the first candidate that is free of collisions and inside bounds
  for (const cand of candidates) {
    if (
      cand.x < bounds.minX + bodyRadius ||
      cand.x > bounds.maxX - bodyRadius ||
      cand.z < bounds.minZ + bodyRadius ||
      cand.z > bounds.maxZ - bodyRadius
    ) {
      continue;
    }

    let collides = false;
    for (let j = 0; j < obstacles.length; j++) {
      if (checkCircleObstacleCollision(cand.x, cand.z, bodyRadius, obstacles[j])) {
        collides = true;
        break;
      }
    }

    if (!collides) {
      return cand;
    }
  }

  // Fallback: safe forward nudge clamped inside boundary limits
  return {
    x: Math.max(bounds.minX + bodyRadius, Math.min(bounds.maxX - bodyRadius, seatX + Math.sin(seatAngle) * 0.65)),
    z: Math.max(bounds.minZ + bodyRadius, Math.min(bounds.maxZ - bodyRadius, seatZ + Math.cos(seatAngle) * 0.65)),
  };
}

/**
 * Recovery system helper: Finds the nearest valid, unobstructed position if an actor
 * ever gets stuck or overlaps solid geometry.
 */
export function findNearestSafePosition(
  currentX: number,
  currentZ: number,
  obstacles: CollisionObstacle[],
  bounds: TownBounds,
  bodyRadius: number = 0.28
): { x: number; z: number } {
  // Test if current position is already completely valid
  let isColliding = !isWithinPlayablePerimeter(currentX, currentZ, bounds, bodyRadius);
  if (!isColliding) {
    for (let i = 0; i < obstacles.length; i++) {
      if (checkCircleObstacleCollision(currentX, currentZ, bodyRadius, obstacles[i])) {
        isColliding = true;
        break;
      }
    }
  }
  if (!isColliding) return { x: currentX, z: currentZ };

  // Search in expanding rings of 16 rays to find the closest escape point
  const searchRadii = [0.35, 0.55, 0.80, 1.10, 1.50];
  for (const r of searchRadii) {
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI * 2) / 16;
      const testX = currentX + Math.cos(ang) * r;
      const testZ = currentZ + Math.sin(ang) * r;

      if (!isWithinPlayablePerimeter(testX, testZ, bounds, bodyRadius)) {
        continue;
      }

      let blocked = false;
      for (let j = 0; j < obstacles.length; j++) {
        if (checkCircleObstacleCollision(testX, testZ, bodyRadius, obstacles[j])) {
          blocked = true;
          break;
        }
      }

      if (!blocked) {
        return { x: testX, z: testZ };
      }
    }
  }

  return clampToIrregularPerimeter(currentX, currentZ, bounds, bodyRadius);
}

/**
 * Checks for line-of-sight intersection from camera target to desired camera position
 * against solid obstacles (buildings, large rock outcrops, and terrain ground).
 * Returns the maximum safe camera distance before obstruction.
 */
export function calculateCameraClearance(
  targetX: number,
  targetY: number,
  targetZ: number,
  desiredDist: number,
  theta: number,
  phi: number,
  obstacles: CollisionObstacle[],
  cafeCenterWx: number,
  cafeCenterWz: number,
  isTown: boolean
): number {
  let safeDist = desiredDist;
  const dirX = Math.sin(phi) * Math.sin(theta);
  const dirY = Math.cos(phi);
  const dirZ = Math.sin(phi) * Math.cos(theta);

  // 1. Check intersection with Café & Neighborhood Buildings in town
  if (isTown) {
    const buildings = [
      {
        minX: cafeCenterWx - 1.45,
        maxX: cafeCenterWx + 1.45,
        minZ: cafeCenterWz - 1.45,
        maxZ: cafeCenterWz + 1.45,
        maxY: 3.6,
      },
      ...obstacles
        .filter((o) =>
          o.id === 'env_house_1' ||
          o.id === 'env_house_2' ||
          o.id === 'env_sari_sari_store'
        )
        .map((o) => ({
          minX: o.x - (o.halfW || 1.1) - 0.1,
          maxX: o.x + (o.halfW || 1.1) + 0.1,
          minZ: o.z - (o.halfD || 0.9) - 0.1,
          maxZ: o.z + (o.halfD || 0.9) + 0.1,
          maxY: 2.5,
        })),
    ];

    const numSteps = 24;
    for (const b of buildings) {
      for (let s = 1; s <= numSteps; s++) {
        const d = (s / numSteps) * safeDist;
        const testX = targetX + dirX * d;
        const testY = targetY + dirY * d;
        const testZ = targetZ + dirZ * d;

        if (
          testX >= b.minX &&
          testX <= b.maxX &&
          testZ >= b.minZ &&
          testZ <= b.maxZ &&
          testY >= 0.0 &&
          testY <= b.maxY
        ) {
          safeDist = Math.min(safeDist, Math.max(1.8, d - 0.40));
          break;
        }
      }
    }
  }

  // 2. Check intersection with solid large rocks and boulders
  for (const obs of obstacles) {
    if (obs.id.startsWith('rock_boulder_')) {
      const rockRadius = (obs.radius || 0.8) + 0.35;
      const numSteps = 16;
      for (let s = 1; s <= numSteps; s++) {
        const d = (s / numSteps) * safeDist;
        const testX = targetX + dirX * d;
        const testZ = targetZ + dirZ * d;
        const distSq = (testX - obs.x) ** 2 + (testZ - obs.z) ** 2;
        if (distSq < rockRadius * rockRadius) {
          safeDist = Math.min(safeDist, Math.max(1.8, d - 0.35));
          break;
        }
      }
    }
  }

  // 3. Ground elevation clearance check along the line of sight
  if (isTown) {
    const groundSteps = 16;
    for (let s = 1; s <= groundSteps; s++) {
      const d = (s / groundSteps) * safeDist;
      const rx = targetX + dirX * d;
      const rz = targetZ + dirZ * d;
      const ry = targetY + dirY * d;
      const gh = getGroundHeightAt(rx, rz);
      if (ry < gh + 0.45) {
        safeDist = Math.min(safeDist, Math.max(1.8, d - 0.35));
        break;
      }
    }
  }

  return safeDist;
}

export interface SeatAnchorDetails {
  isSeat: boolean;
  name: string;
  pos: { x: number; y: number; z: number };
  angle: number;
  standOffset: { x: number; z: number };
}

/**
 * Calculates exact 3D seating anchors and safe standing offsets for all chair/bench/stool/sofa types.
 * Aligns the character so they sit flush on the seat cushion with zero floating and zero sinking.
 */
export function getSeatAnchorDetails(
  itemId: string,
  wx: number,
  wz: number,
  rotationDeg: number = 0,
  groundY: number = 0,
  customName?: string
): SeatAnchorDetails | null {
  const isBench = itemId.includes('bench');
  const isSofa = itemId.includes('sofa');
  const isStool = itemId.includes('stool');
  const isChair = itemId.includes('chair');

  if (!isBench && !isSofa && !isStool && !isChair) return null;

  const angle = (rotationDeg * Math.PI) / 180;

  let seatHeight = 0.405; // standard chair surface
  let offsetFwd = 0.04;
  let defaultName = 'Chair';

  if (isStool) {
    seatHeight = 0.79;
    offsetFwd = 0.0;
    defaultName = 'Bar Stool';
  } else if (isSofa) {
    seatHeight = 0.37;
    offsetFwd = 0.07;
    defaultName = 'Cozy Sofa';
  } else if (isBench) {
    seatHeight = 0.49;
    offsetFwd = 0.04;
    defaultName = 'Wooden Bench';
  } else if (itemId.includes('cushion')) {
    seatHeight = 0.415;
    offsetFwd = 0.05;
    defaultName = 'Cushioned Chair';
  }

  const sitY = groundY + Math.max(0, seatHeight - 0.25);
  const sitX = wx + Math.sin(angle) * offsetFwd;
  const sitZ = wz + Math.cos(angle) * offsetFwd;

  return {
    isSeat: true,
    name: customName || defaultName,
    pos: { x: sitX, y: sitY, z: sitZ },
    angle,
    standOffset: {
      x: Math.sin(angle) * 0.65,
      z: Math.cos(angle) * 0.65,
    },
  };
}
