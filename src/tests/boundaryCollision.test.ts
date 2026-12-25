/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  TOWN_BOUNDS,
  INTERIOR_BOUNDS,
  TOWN_GRID_COLS,
  TOWN_GRID_ROWS,
  INT_GRID_COLS,
  INT_GRID_ROWS,
  MAX_PLAYABLE_NORM_DIST,
  getBoundaryNormDist,
  getBoundaryWorldPointAtAngle,
  getTownObstacles,
  getInteriorObstacles,
  getGroundHeightAt,
  resolveMovement,
  checkCircleObstacleCollision,
  gridToWorld,
  getItemSpan,
  getItemWorldCenter,
  wouldPlacementBlockCafeAccess,
  findNearestSafePosition,
  calculateCameraClearance,
} from '../3d/collisionSystem';
import { TOWN_NPCS } from '../data/npcCatalog';

console.log('--- Running Expanded Provincial Map, Interior & Boundary Tests ---');
let failed = 0;

// Test 1: Verify expanded TOWN_BOUNDS & irregular countryside contour
console.log('\n[Test 1] Expanded TOWN_BOUNDS & irregular natural contour verification:');
const boundaryPoints = Array.from({ length: 12 }, (_, i) => {
  const ang = (i / 12) * Math.PI * 2;
  const [bx, bz] = getBoundaryWorldPointAtAngle(ang, 1.0);
  return { ang, bx, bz, rad: Math.hypot(bx - 0.4, bz - 0.35) };
});
const minRad = Math.min(...boundaryPoints.map((p) => p.rad));
const maxRad = Math.max(...boundaryPoints.map((p) => p.rad));

if (
  TOWN_BOUNDS.minX === -14.2 &&
  TOWN_BOUNDS.maxX === 14.8 &&
  TOWN_BOUNDS.minZ === -11.2 &&
  TOWN_BOUNDS.maxZ === 11.6 &&
  TOWN_GRID_COLS === 24 &&
  TOWN_GRID_ROWS === 18 &&
  maxRad - minRad > 1.8
) {
  console.log(
    `✅ PASS: Expanded TOWN_BOUNDS (24x18 grid) verified and perimeter forms an organic irregular contour (radius span ${minRad.toFixed(2)}m..${maxRad.toFixed(2)}m).`
  );
} else {
  console.error('❌ FAIL: Unexpected expanded bounds or uniform perimeter:', {
    TOWN_BOUNDS,
    TOWN_GRID_COLS,
    TOWN_GRID_ROWS,
    minRad,
    maxRad,
  });
  failed++;
}

// Test 2: Continuous ground elevation (level expanded clearing & buildings + uneven outer hillsides)
console.log('\n[Test 2] Level expanded clearing & uneven outer hillside elevation:');
const plazaHeight = getGroundHeightAt(0, 0);
const roadHeight = getGroundHeightAt(0, 2.85);
const cafeYardHeight = getGroundHeightAt(4.025, -1.0);
const sariHeight = getGroundHeightAt(-1.15, 4.45);
const house1Height = getGroundHeightAt(4.4, 4.85);
const house2Height = getGroundHeightAt(-2.35, -2.85);
const openMeadowWestHeight = getGroundHeightAt(-9.0, -3.5);
const openMeadowEastHeight = getGroundHeightAt(9.5, 4.5);

const northHillHeight = getGroundHeightAt(0.4, -14.2);
const eastHillHeight = getGroundHeightAt(17.2, -2.0);
const southHillHeight = getGroundHeightAt(0.4, 14.5);
const westHillHeight = getGroundHeightAt(-16.2, -1.5);
const eastRoadPassHeight = getGroundHeightAt(15.6, 3.33);

if (
  plazaHeight === 0 &&
  roadHeight === 0 &&
  cafeYardHeight === 0 &&
  sariHeight === 0 &&
  house1Height === 0 &&
  house2Height === 0 &&
  openMeadowWestHeight === 0 &&
  openMeadowEastHeight === 0
) {
  console.log('✅ PASS: Grassy yard, expanded meadows, access road, Café patio, Sari-Sari Store, and both houses sit flush at y=0.0m.');
} else {
  console.error('❌ FAIL: Core neighborhood & expanded clearing pads should be level 0.0m:', {
    plazaHeight,
    roadHeight,
    cafeYardHeight,
    sariHeight,
    house1Height,
    house2Height,
    openMeadowWestHeight,
    openMeadowEastHeight,
  });
  failed++;
}

if (
  northHillHeight > 0.6 &&
  eastHillHeight > 0.6 &&
  southHillHeight > 0.6 &&
  westHillHeight > 0.6 &&
  eastRoadPassHeight < 0.35
) {
  console.log(
    `✅ PASS: Outer hillsides rise naturally on all sides (N=${northHillHeight.toFixed(2)}m, E=${eastHillHeight.toFixed(2)}m, S=${southHillHeight.toFixed(2)}m, W=${westHillHeight.toFixed(2)}m) with gentle road exit pass (${eastRoadPassHeight.toFixed(2)}m).`
  );
} else {
  console.error('❌ FAIL: Outer hillside heights or road pass incorrect:', {
    northHillHeight,
    eastHillHeight,
    southHillHeight,
    westHillHeight,
    eastRoadPassHeight,
  });
  failed++;
}

// Test 3: Clutter removal audit & simplified neighborhood collider audit
console.log('\n[Test 3] Simplified map & removed clutter collider audit:');
const obstacles = getTownObstacles([], 8, true, 4.025, -2.875);

const requiredIds = ['cafe_building', 'env_sari_sari_store', 'env_house_1', 'env_house_2', 'env_pet_home'];
const hasRequired = requiredIds.every((id) => obstacles.some((o) => o.id === id));
const hasRocks = obstacles.some((o) => o.id.startsWith('rock_boulder_'));
const hasTrees = obstacles.some((o) => o.id.startsWith('forest_tree_'));
const hasShrubs = obstacles.some((o) => o.id.startsWith('boundary_hedge_'));

const removedPrefixesOrIds = [
  'creek_water_',
  'bridge_rail_',
  'road_bridge_curb_',
  'env_duck_pond',
  'env_overlook_bench',
  'env_fence_',
  'env_house_3',
  'utility_pole_',
  'env_picnic_table',
  'env_signpost',
];
const leftoverClutter = obstacles.filter((o) =>
  removedPrefixesOrIds.some((prefix) => o.id === prefix || o.id.startsWith(prefix))
);

if (hasRequired && hasRocks && hasTrees && hasShrubs && leftoverClutter.length === 0) {
  console.log('✅ PASS: Only core provincial structures and natural tree/rock/shrub boundaries exist; river, bridges, poles, and fence clutter removed.');
} else {
  console.error('❌ FAIL: Collider audit mismatch:', {
    hasRequired,
    hasRocks,
    hasTrees,
    hasShrubs,
    leftoverClutter: leftoverClutter.map((o) => o.id),
  });
  failed++;
}

// Helper for incremental movement simulation
function walkToward(
  startX: number,
  startZ: number,
  targetX: number,
  targetZ: number,
  steps: number = 140,
  obsList = obstacles,
  bounds = TOWN_BOUNDS
) {
  let currX = startX;
  let currZ = startZ;
  for (let s = 1; s <= steps; s++) {
    const dx = targetX - currX;
    const dz = targetZ - currZ;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.02) break;
    const stepLen = Math.min(dist, 0.14);
    const nextX = currX + (dx / dist) * stepLen;
    const nextZ = currZ + (dz / dist) * stepLen;
    const res = resolveMovement(currX, currZ, nextX, nextZ, 0.28, obsList, bounds);
    currX = res.x;
    currZ = res.z;
  }
  return { x: currX, z: currZ };
}

// Test 4: 8-direction irregular perimeter containment test
console.log('\n[Test 4] 8-direction expanded irregular hillside boundary containment:');
const compassTargets: Array<{ dir: string; x: number; z: number }> = [
  { dir: 'N', x: 0.4, z: -15 },
  { dir: 'NE', x: 15, z: -13 },
  { dir: 'E', x: 16, z: 0.35 },
  { dir: 'SE', x: 15, z: 13 },
  { dir: 'S', x: 0.4, z: 15 },
  { dir: 'SW', x: -15, z: 13 },
  { dir: 'W', x: -16, z: 0.35 },
  { dir: 'NW', x: -15, z: -13 },
];

let perimeterContained = true;
const reachedNorms: Record<string, string> = {};
for (const c of compassTargets) {
  const pos = walkToward(0.4, 0.35, c.x, c.z, 180);
  const nd = getBoundaryNormDist(pos.x, pos.z);
  reachedNorms[c.dir] = `${nd.toFixed(3)} (${pos.x.toFixed(1)},${pos.z.toFixed(1)})`;
  if (
    nd > MAX_PLAYABLE_NORM_DIST + 0.005 ||
    pos.x < TOWN_BOUNDS.minX ||
    pos.x > TOWN_BOUNDS.maxX ||
    pos.z < TOWN_BOUNDS.minZ ||
    pos.z > TOWN_BOUNDS.maxZ
  ) {
    console.error(`❌ FAIL: Direction ${c.dir} escaped playable perimeter (normDist=${nd.toFixed(3)}).`, pos);
    perimeterContained = false;
    failed++;
  }
}
if (perimeterContained) {
  console.log('✅ PASS: All 8 directions safely contained by expanded irregular boundary:', reachedNorms);
}

// Test 5: Solid rock, tree trunk, shrub, and building physical collision tests
console.log('\n[Test 5] Physical obstacle collision check (rocks, trees, shrubs, houses, store):');
const solidCheckIds = [
  'rock_boulder_0',
  'forest_tree_0',
  'boundary_hedge_0',
  'env_sari_sari_store',
  'env_house_1',
  'env_house_2',
  'env_house_1_fence_l',
  'env_house_2_fence_r',
];
let solidsOk = true;
for (const id of solidCheckIds) {
  const obs = obstacles.find((o) => o.id === id);
  if (!obs || !checkCircleObstacleCollision(obs.x, obs.z, 0.28, obs)) {
    console.error(`❌ FAIL: Obstacle ${id} failed center collision.`);
    solidsOk = false;
    failed++;
  }
}
if (solidsOk) {
  console.log('✅ PASS: Rocks, tree trunks, boundary shrubs, houses, yard fences, and Sari-Sari Store physically block passage.');
}

// Test 6: Expanded neighborhood navigation & open gates reachability
console.log('\n[Test 6] Expanded access road, meadows, Sari-Sari counter, house gates, and Café door reachability:');
const roadWest = walkToward(0.4, 2.85, -10.2, 2.85, 130);
const roadEast = walkToward(0.4, 2.85, 10.6, 2.85, 130);
const atSariCounter = walkToward(-1.15, 2.85, -1.15, 3.35, 40);
const atHouse1Gate = walkToward(4.4, 2.85, 4.4, 3.6, 40);
const atHouse2Gate = walkToward(-2.35, 0.0, -2.35, -1.6, 50);
const atCafeDoor = walkToward(4.025, 2.85, 4.025, -1.6, 70);

if (
  roadWest.x <= -10.0 &&
  roadEast.x >= 10.4 &&
  Math.hypot(atSariCounter.x - -1.15, atSariCounter.z - 3.35) <= 0.15 &&
  Math.hypot(atHouse1Gate.x - 4.4, atHouse1Gate.z - 3.6) <= 0.15 &&
  Math.hypot(atHouse2Gate.x - -2.35, atHouse2Gate.z - -1.6) <= 0.15 &&
  Math.hypot(atCafeDoor.x - 4.025, atCafeDoor.z - -1.6) <= 0.45
) {
  console.log('✅ PASS: Expanded access road (-10.2m..+10.6m), Sari-Sari Store apron, House #1/#2 gates, and Café entrance are smoothly reachable.');
} else {
  console.error('❌ FAIL: Expanded neighborhood navigation obstacle:', {
    roadWest,
    roadEast,
    atSariCounter,
    atHouse1Gate,
    atHouse2Gate,
    atCafeDoor,
  });
  failed++;
}

// Test 7: Player Spawn, 3 Town NPCs, Theo Patrol Loop, Pet Waypoints & Quest Target Reachability
console.log('\n[Test 7] Spawn safety, 3 NPCs, pet clearing, and quest target reachability (24x18 grid):');
const actorPoints: Array<{ label: string; x: number; z: number }> = [
  { label: 'Player Spawn', x: 1.6, z: -0.1 },
  { label: 'NPC Oliver', x: 4.025 + 1.05, z: -2.875 + 2.38 },
  { label: 'NPC Daisy', x: -1.25, z: 0.85 },
  { label: 'NPC Theo Start', x: 0.6, z: 0.2 },
  { label: 'Theo Waypoint 1', x: 1.2, z: 1.1 },
  { label: 'Theo Waypoint 2', x: 0.1, z: 1.8 },
  { label: 'Theo Waypoint 3', x: -0.6, z: 0.9 },
  { label: 'Pet Start', x: -1.9, z: 1.55 },
  { label: 'Pet Garden', x: -1.1, z: 1.3 },
];
let spawnAndNpcClear = true;
for (const pt of actorPoints) {
  const safe = findNearestSafePosition(pt.x, pt.z, obstacles, TOWN_BOUNDS, 0.28);
  const shift = Math.hypot(safe.x - pt.x, safe.z - pt.z);
  if (shift > 0.01) {
    console.error(`❌ FAIL: ${pt.label} at (${pt.x}, ${pt.z}) overlaps obstacle (shift=${shift.toFixed(2)}m).`);
    spawnAndNpcClear = false;
    failed++;
  }
}

let questTargetsReachable = true;
for (const npc of TOWN_NPCS) {
  for (const tgt of npc.quest.targets) {
    const [tx, tz] = gridToWorld(tgt.gridX, tgt.gridY, TOWN_GRID_COLS, TOWN_GRID_ROWS);
    const approached = walkToward(1.6, -0.1, tx, tz, 180);
    const dist = Math.hypot(approached.x - tx, approached.z - tz);
    if (dist > 1.45) {
      console.error(`❌ FAIL: Quest target ${tgt.id} at (${tx.toFixed(2)}, ${tz.toFixed(2)}) unreachable (dist=${dist.toFixed(2)}m).`);
      questTargetsReachable = false;
      failed++;
    }
  }
}

if (spawnAndNpcClear && questTargetsReachable) {
  console.log('✅ PASS: Player spawn, 3 NPC positions, Theo patrol, pet clearing, and all quest targets are unobstructed & reachable.');
}

// Test 8: Camera clearance behind neighborhood buildings & boundary rocks
console.log('\n[Test 8] Camera clearance around buildings and terrain slopes:');
const clearDistHouse1 = calculateCameraClearance(4.4, 0.7, 3.0, 6.2, 0, Math.PI / 3.4, obstacles, 4.025, -2.875, true);
const clearDistSari = calculateCameraClearance(-1.15, 0.7, 3.0, 6.2, 0, Math.PI / 3.4, obstacles, 4.025, -2.875, true);

if (clearDistHouse1 < 6.2 && clearDistSari < 6.2) {
  console.log(
    `✅ PASS: Camera pulls forward cleanly to avoid clipping House #1 (${clearDistHouse1.toFixed(2)}m) and Sari-Sari Store (${clearDistSari.toFixed(2)}m).`
  );
} else {
  console.error('❌ FAIL: Camera clearance did not shorten behind buildings:', { clearDistHouse1, clearDistSari });
  failed++;
}

// Test 9: Expanded 9x7 Café Interior Bounds, Counter Workspace & Oliver Spawn Clearance
console.log('\n[Test 9] Expanded 9x7 Café Interior bounds, counter workspace & Oliver clearance:');
const interiorObstacles = getInteriorObstacles([], 8);
const oliverSafe = findNearestSafePosition(2.75, -1.35, interiorObstacles, INTERIOR_BOUNDS, 0.26);
const oliverShift = Math.hypot(oliverSafe.x - 2.75, oliverSafe.z - -1.35);
const staffWalkFromDoor = walkToward(0, 2.0, 3.0, 0.5, 60, interiorObstacles, INTERIOR_BOUNDS);
const staffBehindCounter = walkToward(staffWalkFromDoor.x, staffWalkFromDoor.z, 3.0, -2.0, 60, interiorObstacles, INTERIOR_BOUNDS);

if (
  INT_GRID_COLS === 9 &&
  INT_GRID_ROWS === 7 &&
  INTERIOR_BOUNDS.minX === -4.25 &&
  INTERIOR_BOUNDS.maxX === 4.25 &&
  oliverShift < 0.01 &&
  Math.hypot(staffBehindCounter.x - 3.0, staffBehindCounter.z - -2.0) <= 0.35
) {
  console.log('✅ PASS: 9x7 Café interior bounds verified, Oliver stands clear behind counter, and staff entrance is walkable.');
} else {
  console.error('❌ FAIL: Café interior collision or staff workspace issue:', {
    oliverShift,
    staffBehindCounter,
  });
  failed++;
}

// Test 10: Interior Navigation BFS Validator (wouldPlacementBlockCafeAccess)
console.log('\n[Test 10] Interior BFS navigation validator (wouldPlacementBlockCafeAccess):');
const allowDiningTable = wouldPlacementBlockCafeAccess(1, 2, 2, 1, 'cafe_large_table', [], null);
const blockCounterFront = wouldPlacementBlockCafeAccess(5, 2, 1, 1, 'cafe_wood_chair', [], null);
const blockStaffSpot = wouldPlacementBlockCafeAccess(7, 1, 1, 1, 'cafe_wood_chair', [], null);
const blockEntranceDoor = wouldPlacementBlockCafeAccess(4, 5, 1, 1, 'cafe_wood_table', [], null);

const partialSealers = [
  { instanceId: 'seal_n', itemId: 'cafe_cabinet', gridX: 6, gridY: 0, rotation: 0, placedAt: '' },
  { instanceId: 'seal_1', itemId: 'cafe_cabinet', gridX: 6, gridY: 3, rotation: 0, placedAt: '' },
  { instanceId: 'seal_2', itemId: 'cafe_cabinet', gridX: 6, gridY: 4, rotation: 0, placedAt: '' },
  { instanceId: 'seal_3', itemId: 'cafe_cabinet', gridX: 6, gridY: 5, rotation: 0, placedAt: '' },
];
const blockStaffCorridor = wouldPlacementBlockCafeAccess(6, 6, 1, 1, 'cafe_wood_chair', partialSealers, null);

if (
  !allowDiningTable.blocked &&
  blockCounterFront.blocked &&
  blockStaffSpot.blocked &&
  blockEntranceDoor.blocked &&
  blockStaffCorridor.blocked
) {
  console.log('✅ PASS: BFS validator allows open dining furniture while preventing counter/door/staff-path blockages.');
} else {
  console.error('❌ FAIL: BFS interior validation mismatch:', {
    allowDiningTable,
    blockCounterFront,
    blockStaffSpot,
    blockEntranceDoor,
    blockStaffCorridor,
  });
  failed++;
}

// Test 11: Multi-Tile Footprint Span & World Centering Rotation Math
console.log('\n[Test 11] Multi-tile span & rotated world-center calculation:');
const span0 = getItemSpan('cafe_large_table', 0);
const span90 = getItemSpan('cafe_large_table', 90);
const [cx0, cz0] = getItemWorldCenter(2, 3, INT_GRID_COLS, INT_GRID_ROWS, 'cafe_large_table', 0, 1.0);
const [cx90, cz90] = getItemWorldCenter(2, 3, INT_GRID_COLS, INT_GRID_ROWS, 'cafe_large_table', 90, 1.0);

if (
  span0.spanX === 2 &&
  span0.spanY === 1 &&
  span90.spanX === 1 &&
  span90.spanY === 2 &&
  Math.abs(cx0 - -1.5) < 0.001 &&
  Math.abs(cz0 - 0.0) < 0.001 &&
  Math.abs(cx90 - -2.0) < 0.001 &&
  Math.abs(cz90 - 0.5) < 0.001
) {
  console.log('✅ PASS: Multi-tile dimensions rotate cleanly and center symmetrically across occupied tiles.');
} else {
  console.error('❌ FAIL: Multi-tile centering mismatch:', { span0, span90, cx0, cz0, cx90, cz90 });
  failed++;
}

if (failed === 0) {
  console.log('\n🎉 ALL EXPANDED MAP, INTERIOR & BOUNDARY TESTS PASSED SUCCESSFULLY!');
  process.exit(0);
} else {
  console.error(`\n❌ ${failed} TESTS FAILED!`);
  process.exit(1);
}
