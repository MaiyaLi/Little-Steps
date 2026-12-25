/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  PlacedDecoration,
  ShopItem,
  Customer,
  PetSystemState,
  CharacterCustomization,
  TownEnvironmentType,
  NpcQuestState,
  CafeAppearanceSettings,
} from '../types/game';
import { TOWN_NPCS } from '../data/npcCatalog';
import {
  createItemModel,
  createCafeExteriorModel,
  createCafeInteriorRoom,
  createCustomerCharacter,
  createPlayerAvatar,
  createTranslucentPreview,
  createPetModel,
  createPetHomeModel,
  createFoodDrinkModel,
  SHARED_MODEL_MATERIALS,
  materials,
} from './proceduralModels';
import { disposeObject3D } from './dispose';
import { buildTownStaticLayer } from './townWorldBuilder';
import {
  CollisionObstacle,
  TOWN_BOUNDS,
  INTERIOR_BOUNDS,
  TOWN_GRID_COLS,
  TOWN_GRID_ROWS,
  TOWN_GRID_SPACING,
  INT_GRID_COLS,
  INT_GRID_ROWS,
  INT_GRID_SPACING,
  EXT_COLS,
  EXT_ROWS,
  INT_COLS,
  INT_ROWS,
  gridToWorld,
  worldToGrid,
  getPlacementValidation,
  isPlacementValid,
  getTownObstacles,
  getInteriorObstacles,
  resolveMovement,
  getItemSpan,
  getItemWorldCenter,
  getGroundHeightAt,
  getStandableSurfaceHeight,
  findSafeStandingPosition,
  findNearestSafePosition,
  calculateCameraClearance,
  getSeatAnchorDetails,
} from './collisionSystem';
import {
  CAFE_MENU_ITEMS,
  MenuItem,
  getUnlockedMenuItems,
  LIGHTING_AMBIANCE_OPTIONS,
  FURNITURE_VARIANTS,
} from '../data/cafeMenuData';
import { SHOP_ITEM_MAP } from '../data/shopCatalog';
import {
  GraphicsQualityPreset,
  detectDefaultGraphicsQuality,
  getGraphicsQualityConfig,
} from '../utils/graphicsQuality';
import { DecorationCardThumbnail } from '../components/DecorationCardThumbnail';
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Sparkles,
  Check,
  X,
  Move,
  Archive,
  AlertCircle,
  Footprints,
  Compass,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export {
  EXT_COLS,
  EXT_ROWS,
  INT_COLS,
  INT_ROWS,
  gridToWorld,
  worldToGrid,
  getPlacementValidation,
  isPlacementValid,
};

export interface ThreeSceneProps {
  isActive?: boolean;
  graphicsQuality?: GraphicsQualityPreset;
  currentLocation: 'town' | 'cafe_interior';
  exteriorPhase: number;
  interiorPhase: number;
  isCafeOpen?: boolean;
  onToggleCafeOpen?: () => void;
  placedDecorations: PlacedDecoration[];
  interiorDecorations: PlacedDecoration[];
  dailyCustomers: Customer[];
  activePlacementItem: ShopItem | null;
  activePlacementRotation: number;
  activePlacementVariant?: string;
  onChangePlacementVariant?: (variant: string) => void;
  selectedInstanceId: string | null;
  movingInstanceId?: string | null;
  petState?: PetSystemState;
  characterCustomization?: CharacterCustomization;
  cameraMode?: 'walking' | 'aerial';
  onCameraModeChange?: (mode: 'walking' | 'aerial') => void;
  onOpenCustomizer?: () => void;
  onSelectPet?: () => void;
  onPetAffection?: () => void;
  onSelectPlacedItem: (instanceId: string | null) => void;
  onConfirmPlacement: (gridX: number, gridY: number) => void;
  onRotatePlacement: () => void;
  onCancelPlacement: () => void;
  onMovePlacedItem: (instanceId: string) => void;
  onStorePlacedItem: (instanceId: string) => void;
  onRotatePlacedItem?: (instanceId: string) => void;
  onChangePlacedVariant?: (instanceId: string, variant: string) => void;
  onSelectCustomer: (customerId: string) => void;
  onEnterCafe: () => void;
  onExitCafe: () => void;
  cafeTheme?: string;
  cafeAppearance?: CafeAppearanceSettings;
  dailySpecialId?: string;
  onServeCustomerOrder?: (customerId: string, orderItem: MenuItem) => void;
  townEnvironment?: TownEnvironmentType;
  npcQuestState?: NpcQuestState;
  onInteractNpc?: (npcId: string) => void;
  onInteractQuestTarget?: (targetId: string) => void;
}

// Reusable math vectors & raycasters at module scope to eliminate per-frame/per-event GC allocations
const _npcToTarget = new THREE.Vector3();
const _petToTarget = new THREE.Vector3();
const _crownPos = new THREE.Vector3();
const _camSeg = new THREE.Vector3();
const _toCrown = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _pointerVec2 = new THREE.Vector2();

const THEO_LOOP = [
  new THREE.Vector3(0.6, 0, 0.2),
  new THREE.Vector3(1.2, 0, 1.1),
  new THREE.Vector3(0.1, 0, 1.8),
  new THREE.Vector3(-0.6, 0, 0.9),
];

interface CachedCharLimbs {
  armL: THREE.Object3D | null;
  armR: THREE.Object3D | null;
  legL: THREE.Object3D | null;
  legR: THREE.Object3D | null;
  head: THREE.Object3D | null;
}

interface CachedPetParts {
  mesh: THREE.Object3D;
  tail: THREE.Object3D | null;
  head: THREE.Object3D | null;
}

interface CachedSeatAnchor {
  instanceId: string;
  name: string;
  pos: { x: number; y: number; z: number };
  angle: number;
  standOffset: { x: number; z: number };
}

function extractCharLimbs(root: THREE.Object3D): CachedCharLimbs {
  return {
    armL: root.getObjectByName('char_arm_l') || null,
    armR: root.getObjectByName('char_arm_r') || null,
    legL: root.getObjectByName('char_leg_l') || null,
    legR: root.getObjectByName('char_leg_r') || null,
    head: root.getObjectByName('char_head') || null,
  };
}

function getPlacementSig(item: PlacedDecoration): string {
  return `${item.itemId}|${item.gridX}|${item.gridY}|${item.rotation || 0}|${item.variant || ''}|${
    item.relocationNeeded ? 1 : 0
  }`;
}

export function ThreeScene({
  isActive = true,
  graphicsQuality,
  currentLocation,
  exteriorPhase,
  interiorPhase,
  isCafeOpen = true,
  onToggleCafeOpen,
  placedDecorations,
  interiorDecorations,
  dailyCustomers,
  activePlacementItem,
  activePlacementRotation,
  activePlacementVariant = 'default',
  onChangePlacementVariant,
  selectedInstanceId,
  movingInstanceId,
  petState,
  characterCustomization,
  cameraMode: propCameraMode,
  onCameraModeChange,
  onOpenCustomizer,
  onSelectPet,
  onPetAffection,
  onSelectPlacedItem,
  onConfirmPlacement,
  onRotatePlacement,
  onCancelPlacement,
  onMovePlacedItem,
  onStorePlacedItem,
  onRotatePlacedItem,
  onChangePlacedVariant,
  onSelectCustomer,
  onEnterCafe,
  onExitCafe,
  cafeTheme = 'wooden',
  cafeAppearance,
  dailySpecialId,
  onServeCustomerOrder,
  townEnvironment = 'meadow',
  npcQuestState,
  onInteractNpc,
  onInteractQuestTarget,
}: ThreeSceneProps) {
  const effectiveQuality: GraphicsQualityPreset =
    graphicsQuality ?? detectDefaultGraphicsQuality();
  const qConfig = getGraphicsQualityConfig(effectiveQuality);

  const containerRef = useRef<HTMLDivElement>(null);
  const [hoverGridPos, setHoverGridPos] = useState<{ x: number; y: number } | null>(null);
  const hoverGridRef = useRef<{ x: number; y: number } | null>(null);
  const [loading, setLoading] = useState(true);

  const updateHoverGridPos = useCallback((next: { x: number; y: number } | null) => {
    const prev = hoverGridRef.current;
    if (
      (prev === null && next === null) ||
      (prev !== null && next !== null && prev.x === next.x && prev.y === next.y)
    ) {
      return;
    }
    hoverGridRef.current = next;
    setHoverGridPos(next);
  }, []);

  // Three.js core instances
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cloudsGroupRef = useRef<THREE.Group | null>(null);
  const previewMeshRef = useRef<THREE.Group | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const groundPlaneRef = useRef<THREE.Mesh | null>(null);
  const resumeLoopRef = useRef<(() => void) | null>(null);

  // Layered scene hierarchy (allows selective, zero-leak updates without rebuilding terrain)
  const townRootRef = useRef<THREE.Group | null>(null);
  const interiorRootRef = useRef<THREE.Group | null>(null);
  const townStaticLayerRef = useRef<THREE.Group | null>(null);
  const cafeExteriorLayerRef = useRef<THREE.Group | null>(null);
  const townPlacedLayerRef = useRef<THREE.Group | null>(null);
  const townNpcsLayerRef = useRef<THREE.Group | null>(null);
  const questTargetsLayerRef = useRef<THREE.Group | null>(null);
  const petHomeLayerRef = useRef<THREE.Group | null>(null);
  const petTownLayerRef = useRef<THREE.Group | null>(null);
  const playerTownLayerRef = useRef<THREE.Group | null>(null);

  const interiorRoomLayerRef = useRef<THREE.Group | null>(null);
  const interiorPlacedLayerRef = useRef<THREE.Group | null>(null);
  const interiorOliverLayerRef = useRef<THREE.Group | null>(null);
  const interiorCustomerLayerRef = useRef<THREE.Group | null>(null);
  const petInteriorLayerRef = useRef<THREE.Group | null>(null);
  const playerInteriorLayerRef = useRef<THREE.Group | null>(null);

  // Incremental placement reconciliation maps & cached per-frame animation/culling refs
  const townPlacedMapRef = useRef<Map<string, { sig: string; obj: THREE.Object3D }>>(new Map());
  const interiorPlacedMapRef = useRef<Map<string, { sig: string; obj: THREE.Object3D }>>(new Map());
  const treeCrownsRef = useRef<THREE.Mesh[]>([]);
  const smallTreesRef = useRef<THREE.Object3D[]>([]);
  const interiorWallsRef = useRef<Array<{ obj: THREE.Object3D; side: string }>>([]);

  const townNpcEntriesRef = useRef<
    Array<{ id: string; mesh: THREE.Object3D; limbs: CachedCharLimbs }>
  >([]);
  const interiorOliverEntryRef = useRef<{
    mesh: THREE.Object3D;
    limbs: CachedCharLimbs;
  } | null>(null);
  const interiorCustomerEntryRef = useRef<{
    id: string;
    name: string;
    mesh: THREE.Object3D;
    armR: THREE.Object3D | null;
    seatInstanceId: string | null;
    order?: MenuItem;
    served: boolean;
  } | null>(null);
  const questTargetEntriesRef = useRef<
    Array<{ id: string; label: string; icon: string; x: number; z: number }>
  >([]);
  const petTownEntryRef = useRef<CachedPetParts | null>(null);
  const petInteriorEntryRef = useRef<CachedPetParts | null>(null);

  const playerTownMeshRef = useRef<THREE.Group | null>(null);
  const playerTownLimbsRef = useRef<CachedCharLimbs | null>(null);
  const playerInteriorMeshRef = useRef<THREE.Group | null>(null);
  const playerInteriorLimbsRef = useRef<CachedCharLimbs | null>(null);

  // Precomputed seat anchors (eliminates per-frame SHOP_ITEM_MAP & getItemWorldCenter scans)
  const townSeatsRef = useRef<CachedSeatAnchor[]>([]);
  const interiorSeatsRef = useRef<CachedSeatAnchor[]>([]);

  // Synchronized physical collision obstacles (cached across frames)
  const townObstaclesRef = useRef<CollisionObstacle[]>([]);
  const interiorObstaclesRef = useRef<CollisionObstacle[]>([]);
  const obstaclesDirtyRef = useRef<boolean>(true);
  const lastSafeCheckPosRef = useRef<{ x: number; z: number; loc: string }>({
    x: Number.NaN,
    z: Number.NaN,
    loc: '',
  });

  // Autonomous Natural Pet AI State
  const petAiState = useRef({
    state: 'idle' as 'idle' | 'walking' | 'resting' | 'reacting',
    timer: 2.5,
    currentPos: new THREE.Vector3(-1.9, 0, 1.55),
    targetPos: new THREE.Vector3(-1.9, 0, 1.55),
    waypoints: [
      new THREE.Vector3(-1.9, 0, 1.55),
      new THREE.Vector3(-2.1, 0, 2.05),
      new THREE.Vector3(-1.6, 0, 1.85),
      new THREE.Vector3(-1.1, 0, 1.3),
      new THREE.Vector3(-1.7, 0, 0.5),
      new THREE.Vector3(-1.95, 0, 1.4),
    ],
    waypointIndex: 0,
  });

  // Autonomous Natural Town Visitors AI State
  const npcAiState = useRef<
    Record<
      string,
      {
        state: 'walking' | 'pausing' | 'admiring' | 'waving';
        timer: number;
        targetPos: THREE.Vector3;
        waypoints: THREE.Vector3[];
        waypointIndex: number;
        speed: number;
        lateralOffset: number;
        walkTime: number;
        routeId: number;
      }
    >
  >({});

  // Player Avatar Position & Kinematics
  const playerPos = useRef<THREE.Vector3>(
    currentLocation === 'town'
      ? new THREE.Vector3(0, 0, 1.2)
      : new THREE.Vector3(0, 0, 1.8)
  );
  const playerYRef = useRef<number>(0);
  const playerVelYRef = useRef<number>(0);
  const isGroundedRef = useRef<boolean>(true);

  const triggerJump = useCallback(() => {
    if (seatedState.current.isSeated) return;
    if (isGroundedRef.current) {
      playerVelYRef.current = 4.8;
      isGroundedRef.current = false;
    }
  }, []);

  // Spherical camera controller with smooth exponential damping targets
  const cameraState = useRef({
    theta: Math.PI / 4,
    phi: Math.PI / 3.4,
    radius: 6.5,
    target: new THREE.Vector3(0, 0.7, 1.2),
    targetTheta: Math.PI / 4,
    targetPhi: Math.PI / 3.4,
    targetRadius: 6.5,
    targetPan: new THREE.Vector3(0, 0.7, 1.2),
    isDragging: false,
    dragStartPointer: { x: 0, y: 0 },
    prevPointer: { x: 0, y: 0 },
    hasMovedSignificantly: false,
  });

  // Café exterior center coordinates in expanded 24x18 grid (cols 14-16, rows 5-7)
  const [c1x, c1z] = gridToWorld(14, 5, EXT_COLS, EXT_ROWS);
  const [c2x, c2z] = gridToWorld(16, 7, EXT_COLS, EXT_ROWS);
  const cafeCenterWx = (c1x + c2x) / 2;
  const cafeCenterWz = (c1z + c2z) / 2;

  // Centralized Camera Mode: 'explore' vs 'build'
  const [internalCameraMode, setInternalCameraMode] = useState<'explore' | 'build'>(
    propCameraMode
      ? propCameraMode === 'aerial'
        ? 'build'
        : 'explore'
      : activePlacementItem
      ? 'build'
      : 'explore'
  );

  const activeMode = propCameraMode
    ? propCameraMode === 'aerial'
      ? 'build'
      : 'explore'
    : internalCameraMode;

  const activeModeRef = useRef(activeMode);
  useEffect(() => {
    activeModeRef.current = activeMode;
  }, [activeMode]);

  // Aerial interaction drag mode: 'rotate' vs 'pan'
  const [aerialDragMode, setAerialDragMode] = useState<'rotate' | 'pan'>('rotate');
  const aerialDragModeRef = useRef(aerialDragMode);
  useEffect(() => {
    aerialDragModeRef.current = aerialDragMode;
  }, [aerialDragMode]);

  const touchPinchDist = useRef<number | null>(null);
  const touchMidpoint = useRef<{ x: number; y: number } | null>(null);

  const [isCameraDockExpanded, setIsCameraDockExpanded] = useState(false);

  const [activeInteraction, setActiveInteraction] = useState<{
    label: string;
    action: () => void;
    icon: 'door' | 'cafe' | 'pet' | 'talk' | 'sit' | 'quest';
  } | null>(null);
  const activeInteractionRef = useRef<{
    label: string;
    action: () => void;
    icon: 'door' | 'cafe' | 'pet' | 'talk' | 'sit' | 'quest';
  } | null>(null);

  const seatedState = useRef<{
    isSeated: boolean;
    seatId: string;
    seatName: string;
    seatPos: { x: number; y: number; z: number };
    seatAngle: number;
    standOffset: { x: number; z: number };
  }>({
    isSeated: false,
    seatId: '',
    seatName: '',
    seatPos: { x: 0, y: 0, z: 0 },
    seatAngle: 0,
    standOffset: { x: 0, z: 0.55 },
  });

  // Live prop/callback snapshot so renderLoop & WebGL mount stay dependency-free
  const liveRef = useRef({
    isActive,
    qConfig,
    currentLocation,
    exteriorPhase,
    interiorPhase,
    isCafeOpen,
    placedDecorations,
    interiorDecorations,
    dailyCustomers,
    activePlacementItem,
    petState,
    dailySpecialId,
    npcQuestState,
    cafeCenterWx,
    cafeCenterWz,
    onEnterCafe,
    onExitCafe,
    onPetAffection,
    onInteractNpc,
    onInteractQuestTarget,
    onServeCustomerOrder,
    onSelectCustomer,
  });
  liveRef.current = {
    isActive,
    qConfig,
    currentLocation,
    exteriorPhase,
    interiorPhase,
    isCafeOpen,
    placedDecorations,
    interiorDecorations,
    dailyCustomers,
    activePlacementItem,
    petState,
    dailySpecialId,
    npcQuestState,
    cafeCenterWx,
    cafeCenterWz,
    onEnterCafe,
    onExitCafe,
    onPetAffection,
    onInteractNpc,
    onInteractQuestTarget,
    onServeCustomerOrder,
    onSelectCustomer,
  };

  const handleStandUp = useCallback(() => {
    if (!seatedState.current.isSeated) return;
    const loc = liveRef.current.currentLocation;
    const currentObs =
      loc === 'town' ? townObstaclesRef.current : interiorObstaclesRef.current;
    const currentBounds = loc === 'town' ? TOWN_BOUNDS : INTERIOR_BOUNDS;
    const safePos = findSafeStandingPosition(
      seatedState.current.seatPos.x,
      seatedState.current.seatPos.z,
      seatedState.current.seatAngle,
      currentObs,
      currentBounds,
      0.28
    );
    playerPos.current.x = safePos.x;
    playerPos.current.z = safePos.z;
    seatedState.current.isSeated = false;
    obstaclesDirtyRef.current = true;
  }, []);

  const handleSitDown = useCallback(
    (seat: {
      id: string;
      name: string;
      pos: { x: number; y: number; z: number };
      angle: number;
      standOffset: { x: number; z: number };
    }) => {
      seatedState.current = {
        isSeated: true,
        seatId: seat.id,
        seatName: seat.name,
        seatPos: seat.pos,
        seatAngle: seat.angle,
        standOffset: seat.standOffset,
      };
    },
    []
  );

  // Player Avatar Angle & Kinematics
  const playerAngle = useRef(currentLocation === 'town' ? 0 : Math.PI);
  const playerWalkTime = useRef(0);
  const keysPressed = useRef<Record<string, boolean>>({});

  // Cache obstacles & mark dirty only when decorations/phase change
  useEffect(() => {
    townObstaclesRef.current = getTownObstacles(
      placedDecorations,
      exteriorPhase,
      Boolean(petState?.unlocked),
      cafeCenterWx,
      cafeCenterWz
    );
    obstaclesDirtyRef.current = true;
  }, [placedDecorations, exteriorPhase, petState?.unlocked, cafeCenterWx, cafeCenterWz]);

  useEffect(() => {
    interiorObstaclesRef.current = getInteriorObstacles(interiorDecorations, interiorPhase);
    obstaclesDirtyRef.current = true;
  }, [interiorDecorations, interiorPhase]);

  // Mobile Touch Virtual Joystick (DOM-driven knob transform for zero React re-renders)
  const joystickKnobRef = useRef<HTMLDivElement | null>(null);
  const joystickOrigin = useRef<{ x: number; y: number } | null>(null);
  const joystickPointerId = useRef<number | null>(null);
  const joystickVector = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const updateJoystickKnobDom = useCallback((x: number, y: number, active: boolean) => {
    const knob = joystickKnobRef.current;
    if (!knob) return;
    knob.style.transition = active ? 'none' : 'transform 0.15s ease-out';
    knob.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  const updateCameraTransform = useCallback(() => {
    if (!cameraRef.current) return;
    const { theta, phi, radius, target } = cameraState.current;
    const { currentLocation: loc, cafeCenterWx: cWx, cafeCenterWz: cWz } = liveRef.current;

    let effRadius = radius;
    const effPhi = phi;

    if (activeModeRef.current === 'explore') {
      if (loc === 'town') {
        effRadius = calculateCameraClearance(
          target.x,
          target.y,
          target.z,
          radius,
          theta,
          phi,
          townObstaclesRef.current,
          cWx,
          cWz,
          true
        );
      } else {
        effRadius = calculateCameraClearance(
          target.x,
          target.y,
          target.z,
          radius,
          theta,
          phi,
          interiorObstaclesRef.current,
          0,
          0,
          false
        );
      }
    }

    const x = target.x + effRadius * Math.sin(effPhi) * Math.sin(theta);
    let y = target.y + effRadius * Math.cos(effPhi);
    const z = target.z + effRadius * Math.sin(effPhi) * Math.cos(theta);

    if (loc === 'town') {
      const groundY = getGroundHeightAt(x, z);
      if (y < groundY + 0.45) {
        y = groundY + 0.45;
      }
    } else if (y < 0.4) {
      y = 0.4;
    }

    cameraRef.current.position.lerp(new THREE.Vector3(x, y, z), 0.35);
    cameraRef.current.lookAt(target);
  }, []);

  const setCameraMode = useCallback(
    (mode: 'explore' | 'build') => {
      setInternalCameraMode(mode);
      onCameraModeChange?.(mode === 'build' ? 'aerial' : 'walking');
      const loc = liveRef.current.currentLocation;
      if (mode === 'build') {
        const defaultR = loc === 'town' ? 15.0 : 10.0;
        cameraState.current.radius = defaultR;
        cameraState.current.targetRadius = defaultR;
        cameraState.current.phi = Math.PI / 3.3;
        cameraState.current.targetPhi = Math.PI / 3.3;
        cameraState.current.targetTheta = cameraState.current.theta;
        cameraState.current.target.set(playerPos.current.x, 0.4, playerPos.current.z);
        cameraState.current.targetPan.copy(cameraState.current.target);
      } else {
        const defaultR = loc === 'town' ? 6.2 : 5.4;
        cameraState.current.radius = defaultR;
        cameraState.current.targetRadius = defaultR;
        cameraState.current.phi = loc === 'town' ? Math.PI / 3.4 : Math.PI / 3.2;
        cameraState.current.targetPhi = cameraState.current.phi;
        cameraState.current.target.set(
          playerPos.current.x,
          loc === 'town' ? 0.7 : 0.6,
          playerPos.current.z
        );
        cameraState.current.targetPan.copy(cameraState.current.target);
      }
      updateCameraTransform();
    },
    [onCameraModeChange, updateCameraTransform]
  );

  useEffect(() => {
    if (propCameraMode) {
      setInternalCameraMode(propCameraMode === 'aerial' ? 'build' : 'explore');
    }
  }, [propCameraMode]);

  // Automatically switch to build camera when placement starts
  useEffect(() => {
    if (activePlacementItem) {
      setCameraMode('build');
      cameraState.current.radius = currentLocation === 'town' ? 15.0 : 10.0;
      cameraState.current.target.set(0, 0.4, 0);
      updateCameraTransform();
    } else {
      updateHoverGridPos(null);
    }
  }, [activePlacementItem, currentLocation, setCameraMode, updateCameraTransform, updateHoverGridPos]);

  // Adjust player avatar starting spot on location toggle & reset seated state
  useEffect(() => {
    seatedState.current.isSeated = false;
    obstaclesDirtyRef.current = true;
    if (currentLocation === 'town') {
      playerPos.current.set(1.6, 0, -0.1);
      playerAngle.current = Math.PI / 2;
    } else {
      playerPos.current.set(0, 0, 2.45);
      playerAngle.current = Math.PI;
    }
    if (activeModeRef.current === 'explore') {
      cameraState.current.target.set(
        playerPos.current.x,
        currentLocation === 'town' ? 0.7 : 0.6,
        playerPos.current.z
      );
      updateCameraTransform();
    }
  }, [currentLocation, updateCameraTransform]);

  // Calculate validity of current hover grid cell
  const currentPlacementCheck = hoverGridPos
    ? getPlacementValidation(
        hoverGridPos.x,
        hoverGridPos.y,
        currentLocation,
        placedDecorations,
        interiorDecorations,
        movingInstanceId,
        activePlacementItem,
        activePlacementRotation
      )
    : { valid: false };
  const isCurrentPlacementValid = currentPlacementCheck.valid;

  // Initialize placement preview hover position immediately upon entering placement mode
  useEffect(() => {
    if (activePlacementItem && !hoverGridPos) {
      const cols = currentLocation === 'town' ? EXT_COLS : INT_COLS;
      const rows = currentLocation === 'town' ? EXT_ROWS : INT_ROWS;
      const [gx, gy] = worldToGrid(playerPos.current.x, playerPos.current.z, cols, rows);
      updateHoverGridPos({
        x: Math.max(0, Math.min(cols - 1, gx)),
        y: Math.max(0, Math.min(rows - 1, gy)),
      });
    }
  }, [activePlacementItem, hoverGridPos, currentLocation, updateHoverGridPos]);

  // Keyboard shortcut controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = true;

      if ((e.key === 'e' || e.key === 'E') && !activePlacementItem) {
        if (seatedState.current.isSeated) {
          e.preventDefault();
          handleStandUp();
          return;
        }
        if (activeInteractionRef.current) {
          e.preventDefault();
          activeInteractionRef.current.action();
          return;
        }
      }

      if (e.code === 'Space') {
        e.preventDefault();
        if (seatedState.current.isSeated) {
          handleStandUp();
        } else if (!activePlacementItem) {
          triggerJump();
        }
        return;
      }

      if (seatedState.current.isSeated && (e.code.startsWith('Key') || e.code.startsWith('Arrow'))) {
        handleStandUp();
      }

      if (!activePlacementItem) return;
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        onRotatePlacement();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onCancelPlacement();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (hoverGridPos) {
          const isValid = isPlacementValid(
            hoverGridPos.x,
            hoverGridPos.y,
            currentLocation,
            placedDecorations,
            interiorDecorations,
            movingInstanceId,
            activePlacementItem,
            activePlacementRotation
          );
          if (isValid) {
            onConfirmPlacement(hoverGridPos.x, hoverGridPos.y);
          }
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    activePlacementItem,
    activePlacementRotation,
    onRotatePlacement,
    onCancelPlacement,
    onConfirmPlacement,
    hoverGridPos,
    currentLocation,
    placedDecorations,
    interiorDecorations,
    movingInstanceId,
    handleStandUp,
  ]);

  const resetCamera = useCallback(() => {
    const loc = liveRef.current.currentLocation;
    if (activeModeRef.current === 'explore') {
      cameraState.current.theta = Math.PI / 4;
      cameraState.current.phi = loc === 'town' ? Math.PI / 3.4 : Math.PI / 3.2;
      cameraState.current.radius = loc === 'town' ? 6.2 : 5.4;
      cameraState.current.target.set(
        playerPos.current.x,
        loc === 'town' ? 0.7 : 0.6,
        playerPos.current.z
      );
    } else if (loc === 'town') {
      cameraState.current.theta = Math.PI / 4;
      cameraState.current.phi = Math.PI / 3.3;
      cameraState.current.radius = 15.0;
      cameraState.current.target.set(0, 0.4, 0);
    } else {
      cameraState.current.theta = Math.PI / 4;
      cameraState.current.phi = Math.PI / 2.9;
      cameraState.current.radius = 10.0;
      cameraState.current.target.set(0, 0.8, 0);
    }
    cameraState.current.targetTheta = cameraState.current.theta;
    cameraState.current.targetPhi = cameraState.current.phi;
    cameraState.current.targetRadius = cameraState.current.radius;
    cameraState.current.targetPan.copy(cameraState.current.target);
    updateCameraTransform();
  }, [updateCameraTransform]);

  // Main Three.js Mount Effect (runs ONCE — never tears down WebGLRenderer on location/furniture changes)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const initialQ = liveRef.current.qConfig;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xd8edf8);
    scene.fog = new THREE.Fog(0xd8edf8, 26, 78);
    sceneRef.current = scene;

    // 2. Camera setup
    const initialWidth = container.clientWidth || 800;
    const initialHeight = container.clientHeight || 540;
    const aspect = initialWidth / initialHeight;
    const camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 150);
    cameraRef.current = camera;
    resetCamera();

    // 3. Renderer setup
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: initialQ.antialias,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      renderer = new THREE.WebGLRenderer({ antialias: false });
    }

    renderer.setSize(initialWidth, initialHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, initialQ.maxDpr));
    renderer.shadowMap.enabled = initialQ.shadowsEnabled;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.outline = 'none';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf2f8ff, 0x6e9f56, 0.95);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const sunLight = new THREE.DirectionalLight(0xfff8e4, 1.45);
    sunLight.position.set(12, 20, 12);
    sunLight.castShadow = initialQ.shadowsEnabled;
    sunLight.shadow.mapSize.width = initialQ.shadowMapSize;
    sunLight.shadow.mapSize.height = initialQ.shadowMapSize;
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 65;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    const fillLight = new THREE.DirectionalLight(0xdcebf5, 0.45);
    fillLight.position.set(-10, 8, -10);
    scene.add(fillLight);

    // 5. Ambient Clouds Group
    const cloudsGroup = new THREE.Group();
    cloudsGroup.name = 'ambient_clouds';
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.0,
      transparent: true,
      opacity: 0.88,
    });
    const cloudGeoLarge = new THREE.DodecahedronGeometry(0.7, 1);
    const cloudGeoMed = new THREE.DodecahedronGeometry(0.5, 1);
    const cloudGeoSmall = new THREE.DodecahedronGeometry(0.55, 1);
    [
      { x: -9, y: 7.5, z: -6, s: 1.3 },
      { x: 3, y: 8.4, z: -9, s: 1.6 },
      { x: 9, y: 7.2, z: 4, s: 1.2 },
      { x: -4, y: 8.8, z: 8, s: 1.4 },
    ].forEach((c, idx) => {
      const cloud = new THREE.Group();
      const p1 = new THREE.Mesh(cloudGeoLarge, cloudMat);
      p1.scale.setScalar(c.s);
      const p2 = new THREE.Mesh(cloudGeoMed, cloudMat);
      p2.scale.setScalar(c.s);
      p2.position.set(0.6 * c.s, 0.1, 0);
      const p3 = new THREE.Mesh(cloudGeoSmall, cloudMat);
      p3.scale.setScalar(c.s);
      p3.position.set(-0.6 * c.s, -0.05, 0);
      cloud.add(p1, p2, p3);
      cloud.position.set(c.x, c.y, c.z);
      cloud.userData = { speed: 0.14 + idx * 0.04 };
      cloudsGroup.add(cloud);
    });
    cloudsGroup.visible =
      initialQ.showClouds && liveRef.current.currentLocation === 'town';
    scene.add(cloudsGroup);
    cloudsGroupRef.current = cloudsGroup;

    // 6. Layered World Roots (town vs cafe_interior toggled via .visible)
    const townRoot = new THREE.Group();
    townRoot.name = 'town_root';
    townRoot.visible = liveRef.current.currentLocation === 'town';
    scene.add(townRoot);
    townRootRef.current = townRoot;

    const townStaticLayer = new THREE.Group();
    townStaticLayer.name = 'town_static_layer';
    const cafeExteriorLayer = new THREE.Group();
    cafeExteriorLayer.name = 'cafe_exterior_layer';
    const townPlacedLayer = new THREE.Group();
    townPlacedLayer.name = 'town_placed_layer';
    const townNpcsLayer = new THREE.Group();
    townNpcsLayer.name = 'town_npcs_layer';
    const questTargetsLayer = new THREE.Group();
    questTargetsLayer.name = 'quest_targets_layer';
    const petHomeLayer = new THREE.Group();
    petHomeLayer.name = 'pet_home_layer';
    const petTownLayer = new THREE.Group();
    petTownLayer.name = 'pet_town_layer';
    const playerTownLayer = new THREE.Group();
    playerTownLayer.name = 'player_town_layer';
    townRoot.add(
      townStaticLayer,
      cafeExteriorLayer,
      townPlacedLayer,
      townNpcsLayer,
      questTargetsLayer,
      petHomeLayer,
      petTownLayer,
      playerTownLayer
    );
    townStaticLayerRef.current = townStaticLayer;
    cafeExteriorLayerRef.current = cafeExteriorLayer;
    townPlacedLayerRef.current = townPlacedLayer;
    townNpcsLayerRef.current = townNpcsLayer;
    questTargetsLayerRef.current = questTargetsLayer;
    petHomeLayerRef.current = petHomeLayer;
    petTownLayerRef.current = petTownLayer;
    playerTownLayerRef.current = playerTownLayer;

    const interiorRoot = new THREE.Group();
    interiorRoot.name = 'interior_root';
    interiorRoot.visible = liveRef.current.currentLocation === 'cafe_interior';
    scene.add(interiorRoot);
    interiorRootRef.current = interiorRoot;

    const interiorRoomLayer = new THREE.Group();
    interiorRoomLayer.name = 'interior_room_layer';
    const interiorPlacedLayer = new THREE.Group();
    interiorPlacedLayer.name = 'interior_placed_layer';
    const interiorOliverLayer = new THREE.Group();
    interiorOliverLayer.name = 'interior_oliver_layer';
    const interiorCustomerLayer = new THREE.Group();
    interiorCustomerLayer.name = 'interior_customer_layer';
    const petInteriorLayer = new THREE.Group();
    petInteriorLayer.name = 'pet_interior_layer';
    const playerInteriorLayer = new THREE.Group();
    playerInteriorLayer.name = 'player_interior_layer';
    interiorRoot.add(
      interiorRoomLayer,
      interiorPlacedLayer,
      interiorOliverLayer,
      interiorCustomerLayer,
      petInteriorLayer,
      playerInteriorLayer
    );
    interiorRoomLayerRef.current = interiorRoomLayer;
    interiorPlacedLayerRef.current = interiorPlacedLayer;
    interiorOliverLayerRef.current = interiorOliverLayer;
    interiorCustomerLayerRef.current = interiorCustomerLayer;
    petInteriorLayerRef.current = petInteriorLayer;
    playerInteriorLayerRef.current = playerInteriorLayer;

    // 7. Raycast Ground Plane
    const groundPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 90),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.name = 'interaction_ground_plane';
    scene.add(groundPlane);
    groundPlaneRef.current = groundPlane;

    // 8. Continuous Render Loop with pause/resume support & zero per-frame allocations
    let animId = 0;
    let isDisposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderLoop = (now: number) => {
      animId = 0;
      if (isDisposed || document.hidden || !liveRef.current.isActive) {
        return;
      }

      const rawDelta = (now - lastTime) * 0.001;
      lastTime = now;
      const delta = Math.min(0.08, Math.max(0.001, rawDelta));
      elapsed += delta;

      animId = requestAnimationFrame(renderLoop);

      const live = liveRef.current;
      const loc = live.currentLocation;
      const isExplore = activeModeRef.current === 'explore';

      // Clouds gentle drift (only when visible)
      if (cloudsGroupRef.current && cloudsGroupRef.current.visible) {
        const cloudChildren = cloudsGroupRef.current.children;
        for (let i = 0; i < cloudChildren.length; i++) {
          const cloud = cloudChildren[i];
          cloud.position.x += (cloud.userData.speed || 0.18) * delta;
          if (cloud.position.x > 22) {
            cloud.position.x = -22;
          }
        }
      }

      if (loc === 'town') {
        // Gentle sway for placed small_tree decorations
        const smallTrees = smallTreesRef.current;
        for (let i = 0; i < smallTrees.length; i++) {
          const st = smallTrees[i];
          st.rotation.z = Math.sin(elapsed * 1.6 + st.position.x * 0.5) * 0.02;
        }

        // Permanent town NPC animations (zero getObjectByName / traverse)
        const npcs = townNpcEntriesRef.current;
        for (let i = 0; i < npcs.length; i++) {
          const entry = npcs[i];
          const child = entry.mesh;
          const { armL, armR, legL, legR, head } = entry.limbs;

          if (entry.id === 'npc_theo_gardener') {
            let ai = npcAiState.current['theo'];
            if (!ai) {
              ai = {
                state: 'walking',
                timer: 0,
                targetPos: THEO_LOOP[0],
                waypoints: THEO_LOOP,
                waypointIndex: 0,
                speed: 0.42,
                lateralOffset: 0,
                walkTime: 0,
                routeId: 0,
              };
              npcAiState.current['theo'] = ai;
            }

            if (ai.state === 'walking') {
              _npcToTarget.subVectors(ai.targetPos, child.position);
              _npcToTarget.y = 0;
              const dist = _npcToTarget.length();
              if (dist < 0.2) {
                child.position.x = ai.targetPos.x;
                child.position.z = ai.targetPos.z;
                child.position.y = getGroundHeightAt(ai.targetPos.x, ai.targetPos.z);
                ai.state = 'pausing';
                ai.timer = 3.5;
              } else {
                _npcToTarget.normalize();
                child.position.x += _npcToTarget.x * ai.speed * delta;
                child.position.z += _npcToTarget.z * ai.speed * delta;
                ai.walkTime += delta * (ai.speed * 11.5);
                const gy = getGroundHeightAt(child.position.x, child.position.z);
                child.position.y = gy + Math.abs(Math.sin(ai.walkTime)) * 0.032;
                const targetAngle = Math.atan2(_npcToTarget.x, _npcToTarget.z);
                child.rotation.y = THREE.MathUtils.lerp(child.rotation.y, targetAngle, delta * 5.0);

                if (armL) armL.rotation.x = Math.sin(ai.walkTime) * 0.42;
                if (armR) armR.rotation.x = -Math.sin(ai.walkTime) * 0.42;
                if (legL) legL.rotation.x = -Math.sin(ai.walkTime) * 0.48;
                if (legR) legR.rotation.x = Math.sin(ai.walkTime) * 0.48;
              }
            } else {
              ai.timer -= delta;
              const gy = getGroundHeightAt(child.position.x, child.position.z);
              child.position.y = gy + Math.sin(elapsed * 2.4) * 0.008;
              if (armL) armL.rotation.x = THREE.MathUtils.lerp(armL.rotation.x, 0, delta * 6);
              if (armR) armR.rotation.x = THREE.MathUtils.lerp(armR.rotation.x, 0, delta * 6);
              if (legL) legL.rotation.x = 0;
              if (legR) legR.rotation.x = 0;
              if (head) head.rotation.y = Math.sin(elapsed * 1.5) * 0.28;

              if (ai.timer <= 0) {
                ai.waypointIndex = (ai.waypointIndex + 1) % ai.waypoints.length;
                ai.targetPos = ai.waypoints[ai.waypointIndex];
                ai.state = 'walking';
              }
            }
          } else if (entry.id === 'npc_daisy_florist') {
            const gy = getGroundHeightAt(child.position.x, child.position.z);
            child.position.y = gy + Math.sin(elapsed * 2.0) * 0.006;
            if (head) head.rotation.x = 0.12 + Math.sin(elapsed * 1.4) * 0.08;
            if (armL) armL.rotation.x = -0.25 + Math.sin(elapsed * 1.8) * 0.1;
            if (armR) armR.rotation.x = -0.25 - Math.sin(elapsed * 1.8) * 0.1;
          } else if (entry.id === 'npc_oliver_baker') {
            const gy = getGroundHeightAt(child.position.x, child.position.z);
            child.position.y = gy + Math.sin(elapsed * 2.2) * 0.007;
            const waveCycle = elapsed % 8.0;
            if (armR && waveCycle < 2.0) {
              armR.rotation.z = -1.5;
              armR.rotation.x = Math.sin(elapsed * 9.0) * 0.3;
            } else if (armR) {
              armR.rotation.z = 0;
              armR.rotation.x = THREE.MathUtils.lerp(armR.rotation.x, 0, delta * 4);
            }
          }
        }

        // Autonomous pet movement & expressive animations in Town
        const petEntry = petTownEntryRef.current;
        if (petEntry) {
          const child = petEntry.mesh;
          const petAi = petAiState.current;
          const petGroundY = getGroundHeightAt(child.position.x, child.position.z);

          if (petAi.state === 'reacting') {
            petAi.timer -= delta;
            child.position.y = petGroundY + Math.abs(Math.sin(elapsed * 12)) * 0.12;
            child.rotation.y = THREE.MathUtils.lerp(
              child.rotation.y,
              cameraState.current.theta + Math.PI,
              delta * 8
            );
            if (petAi.timer <= 0) {
              petAi.state = 'idle';
              petAi.timer = 3.0;
            }
          } else if (petAi.state === 'walking') {
            _petToTarget.subVectors(petAi.targetPos, child.position);
            _petToTarget.y = 0;
            const dist = _petToTarget.length();
            if (dist < 0.08) {
              child.position.x = petAi.targetPos.x;
              child.position.z = petAi.targetPos.z;
              child.position.y = getGroundHeightAt(petAi.targetPos.x, petAi.targetPos.z);
              petAi.currentPos.copy(child.position);
              const isAtBed = petAi.waypointIndex === 5;
              petAi.state = isAtBed ? 'resting' : 'idle';
              petAi.timer = isAtBed ? 7.0 : 3.0 + Math.random() * 3.0;
            } else {
              _petToTarget.normalize();
              const nextPetX = child.position.x + _petToTarget.x * 0.65 * delta;
              const nextPetZ = child.position.z + _petToTarget.z * 0.65 * delta;
              const resolvedPet = resolveMovement(
                child.position.x,
                child.position.z,
                nextPetX,
                nextPetZ,
                0.22,
                townObstaclesRef.current,
                TOWN_BOUNDS
              );
              child.position.x = resolvedPet.x;
              child.position.z = resolvedPet.z;
              petAi.currentPos.copy(child.position);
              const stepGroundY = getGroundHeightAt(child.position.x, child.position.z);
              child.position.y = stepGroundY + Math.abs(Math.sin(elapsed * 8.5)) * 0.035;
              const targetAngle = Math.atan2(_petToTarget.x, _petToTarget.z);
              child.rotation.y = THREE.MathUtils.lerp(child.rotation.y, targetAngle, delta * 5);
            }
          } else if (petAi.state === 'resting') {
            petAi.timer -= delta;
            child.position.y = petGroundY - 0.02 + Math.sin(elapsed * 1.5) * 0.006;
            if (petAi.timer <= 0) {
              petAi.state = 'idle';
              petAi.timer = 2.5;
            }
          } else {
            petAi.timer -= delta;
            child.position.y = petGroundY + Math.sin(elapsed * 2.8) * 0.008;
            child.rotation.y += Math.sin(elapsed * 1.2) * 0.003;
            if (petAi.timer <= 0) {
              petAi.waypointIndex = (petAi.waypointIndex + 1) % petAi.waypoints.length;
              petAi.targetPos = petAi.waypoints[petAi.waypointIndex];
              petAi.state = 'walking';
            }
          }

          if (petEntry.tail) {
            petEntry.tail.rotation.z =
              Math.sin(elapsed * (petAi.state === 'walking' ? 10 : 6)) * 0.28;
          }
          if (petEntry.head) {
            petEntry.head.rotation.y = Math.sin(elapsed * 2.2) * 0.08;
            petEntry.head.rotation.z = Math.sin(elapsed * 1.6) * 0.05;
          }
        }
      } else {
        // Interior animations: Oliver behind counter, seated customer, and resting pet
        const oliver = interiorOliverEntryRef.current;
        if (oliver) {
          oliver.mesh.position.y = Math.sin(elapsed * 2.2) * 0.007;
          const { armL, armR, head } = oliver.limbs;
          if (armR) armR.rotation.x = -0.4 + Math.sin(elapsed * 3.5) * 0.22;
          if (armL) armL.rotation.x = -0.3 - Math.sin(elapsed * 2.5) * 0.18;
          if (head) head.rotation.y = Math.sin(elapsed * 1.6) * 0.25;
        }

        const cust = interiorCustomerEntryRef.current;
        if (cust) {
          cust.mesh.position.y = Math.sin(elapsed * 2.5) * 0.008;
          if (cust.armR) {
            const sipCycle = elapsed % 6.0;
            if (sipCycle < 1.8) {
              cust.armR.rotation.x = -0.75 + Math.sin(sipCycle * 1.7) * 0.28;
            } else {
              cust.armR.rotation.x = THREE.MathUtils.lerp(cust.armR.rotation.x, 0, delta * 4);
            }
          }
        }

        const intPet = petInteriorEntryRef.current;
        if (intPet) {
          intPet.mesh.position.y = Math.sin(elapsed * 3.0) * 0.01;
          if (intPet.tail) {
            intPet.tail.rotation.z = Math.sin(elapsed * 6) * 0.24;
          }
          if (intPet.head) {
            intPet.head.rotation.y = Math.sin(elapsed * 2.2) * 0.08;
            intPet.head.rotation.z = Math.sin(elapsed * 1.6) * 0.05;
          }
        }
      }

      // --- 3D Player Avatar Kinematics & Exploration ---
      const activePlayerMesh =
        loc === 'town' ? playerTownMeshRef.current : playerInteriorMeshRef.current;
      const activePlayerLimbs =
        loc === 'town' ? playerTownLimbsRef.current : playerInteriorLimbsRef.current;

      if (activePlayerMesh) {
        activePlayerMesh.visible = isExplore;
      }
      if (activePlayerMesh && activePlayerLimbs && isExplore) {
        const {
          armL: pArmL,
          armR: pArmR,
          legL: pLegL,
          legR: pLegR,
          head: pHead,
        } = activePlayerLimbs;

        if (seatedState.current.isSeated) {
          const seat = seatedState.current;
          playerPos.current.x = THREE.MathUtils.lerp(
            playerPos.current.x,
            seat.seatPos.x,
            Math.min(1.0, delta * 12.0)
          );
          playerPos.current.z = THREE.MathUtils.lerp(
            playerPos.current.z,
            seat.seatPos.z,
            Math.min(1.0, delta * 12.0)
          );

          let angleDiff = seat.seatAngle - playerAngle.current;
          while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
          while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
          playerAngle.current += angleDiff * Math.min(1.0, delta * 12.0);

          if (pLegL)
            pLegL.rotation.x = THREE.MathUtils.lerp(
              pLegL.rotation.x,
              -Math.PI / 2.15,
              delta * 14.0
            );
          if (pLegR)
            pLegR.rotation.x = THREE.MathUtils.lerp(
              pLegR.rotation.x,
              -Math.PI / 2.15,
              delta * 14.0
            );
          if (pArmL) pArmL.rotation.x = THREE.MathUtils.lerp(pArmL.rotation.x, -0.32, delta * 10.0);
          if (pArmR) pArmR.rotation.x = THREE.MathUtils.lerp(pArmR.rotation.x, -0.32, delta * 10.0);
          if (pHead) pHead.rotation.y = Math.sin(elapsed * 1.2) * 0.08;

          activePlayerMesh.position.set(
            playerPos.current.x,
            seat.seatPos.y,
            playerPos.current.z
          );
          activePlayerMesh.rotation.y = playerAngle.current;
        } else {
          let moveX = 0;
          let moveZ = 0;

          if (isExplore && !live.activePlacementItem) {
            if (keysPressed.current['KeyW'] || keysPressed.current['ArrowUp']) moveZ -= 1;
            if (keysPressed.current['KeyS'] || keysPressed.current['ArrowDown']) moveZ += 1;
            if (keysPressed.current['KeyA'] || keysPressed.current['ArrowLeft']) moveX -= 1;
            if (keysPressed.current['KeyD'] || keysPressed.current['ArrowRight']) moveX += 1;

            if (joystickVector.current.active) {
              moveX += joystickVector.current.x;
              moveZ += joystickVector.current.y;
            }
          }

          const inputLen = Math.hypot(moveX, moveZ);
          const isWalking = inputLen > 0.08;

          if (isWalking) {
            const normX = moveX / Math.max(1, inputLen);
            const normZ = moveZ / Math.max(1, inputLen);

            const camTheta = cameraState.current.theta;
            const forwardX = -Math.sin(camTheta);
            const forwardZ = -Math.cos(camTheta);
            const rightX = Math.cos(camTheta);
            const rightZ = -Math.sin(camTheta);

            const worldX = rightX * normX + forwardX * -normZ;
            const worldZ = rightZ * normX + forwardZ * -normZ;

            const walkSpeed = 2.85;
            const nextX = playerPos.current.x + worldX * walkSpeed * delta;
            const nextZ = playerPos.current.z + worldZ * walkSpeed * delta;

            const baseGroundY =
              loc === 'town' ? getGroundHeightAt(playerPos.current.x, playerPos.current.z) : 0;
            const playerRelY = Math.max(0, playerYRef.current - baseGroundY);
            const activeObstacles =
              loc === 'town' ? townObstaclesRef.current : interiorObstaclesRef.current;
            const activeBounds = loc === 'town' ? TOWN_BOUNDS : INTERIOR_BOUNDS;

            const resolved = resolveMovement(
              playerPos.current.x,
              playerPos.current.z,
              nextX,
              nextZ,
              0.28,
              activeObstacles,
              activeBounds,
              playerRelY
            );
            playerPos.current.x = resolved.x;
            playerPos.current.z = resolved.z;

            const targetAngle = Math.atan2(worldX, worldZ);
            let angleDiff = targetAngle - playerAngle.current;
            while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
            while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
            playerAngle.current += angleDiff * Math.min(1.0, delta * 14.0);

            playerWalkTime.current += delta * 12.0;
            const wt = playerWalkTime.current;
            if (pArmL) pArmL.rotation.x = Math.sin(wt) * 0.48;
            if (pArmR) pArmR.rotation.x = -Math.sin(wt) * 0.48;
            if (pLegL) pLegL.rotation.x = -Math.sin(wt) * 0.55;
            if (pLegR) pLegR.rotation.x = Math.sin(wt) * 0.55;
            if (pHead) pHead.rotation.y = THREE.MathUtils.lerp(pHead.rotation.y, 0, delta * 4);

            const postMoveBaseY =
              loc === 'town' ? getGroundHeightAt(playerPos.current.x, playerPos.current.z) : 0;
            const postMoveRelY = Math.max(0, playerYRef.current - postMoveBaseY);
            const supportY = getStandableSurfaceHeight(
              playerPos.current.x,
              playerPos.current.z,
              postMoveRelY,
              postMoveBaseY,
              activeObstacles
            );
            playerVelYRef.current -= 13.5 * delta;
            playerYRef.current += playerVelYRef.current * delta;
            if (playerYRef.current <= supportY) {
              playerYRef.current = supportY;
              playerVelYRef.current = 0;
              isGroundedRef.current = true;
            } else {
              isGroundedRef.current = false;
            }

            const walkBob = isGroundedRef.current ? Math.abs(Math.sin(wt)) * 0.038 : 0;
            activePlayerMesh.position.set(
              playerPos.current.x,
              playerYRef.current + walkBob,
              playerPos.current.z
            );
            activePlayerMesh.rotation.y = playerAngle.current;
          } else {
            playerWalkTime.current = 0;
            if (pArmL) pArmL.rotation.x = THREE.MathUtils.lerp(pArmL.rotation.x, 0, delta * 6);
            if (pArmR) pArmR.rotation.x = THREE.MathUtils.lerp(pArmR.rotation.x, 0, delta * 6);
            if (pLegL) pLegL.rotation.x = THREE.MathUtils.lerp(pLegL.rotation.x, 0, delta * 6);
            if (pLegR) pLegR.rotation.x = THREE.MathUtils.lerp(pLegR.rotation.x, 0, delta * 6);
            if (pHead) pHead.rotation.y = Math.sin(elapsed * 1.5) * 0.12;

            const baseGroundY =
              loc === 'town' ? getGroundHeightAt(playerPos.current.x, playerPos.current.z) : 0;
            const playerRelY = Math.max(0, playerYRef.current - baseGroundY);
            const activeObstacles =
              loc === 'town' ? townObstaclesRef.current : interiorObstaclesRef.current;
            const supportY = getStandableSurfaceHeight(
              playerPos.current.x,
              playerPos.current.z,
              playerRelY,
              baseGroundY,
              activeObstacles
            );
            playerVelYRef.current -= 13.5 * delta;
            playerYRef.current += playerVelYRef.current * delta;
            if (playerYRef.current <= supportY) {
              playerYRef.current = supportY;
              playerVelYRef.current = 0;
              isGroundedRef.current = true;
            } else {
              isGroundedRef.current = false;
            }

            const idleBreath = isGroundedRef.current ? Math.sin(elapsed * 2.5) * 0.01 : 0;
            activePlayerMesh.position.set(
              playerPos.current.x,
              playerYRef.current + idleBreath,
              playerPos.current.z
            );
            activePlayerMesh.rotation.y = playerAngle.current;
          }
        }
      }

      // Smooth Camera Follow / Aerial Damping (frame-rate independent)
      if (isExplore) {
        const safeDelta = Math.min(delta, 0.05);
        const targetY = (loc === 'town' ? 0.7 : 0.6) + playerYRef.current;
        cameraState.current.target.x = THREE.MathUtils.damp(
          cameraState.current.target.x,
          playerPos.current.x,
          9.5,
          safeDelta
        );
        cameraState.current.target.y = THREE.MathUtils.damp(
          cameraState.current.target.y,
          targetY,
          8.5,
          safeDelta
        );
        cameraState.current.target.z = THREE.MathUtils.damp(
          cameraState.current.target.z,
          playerPos.current.z,
          9.5,
          safeDelta
        );

        if (!cameraState.current.isDragging) {
          cameraState.current.radius = THREE.MathUtils.damp(
            cameraState.current.radius,
            cameraState.current.targetRadius,
            9.0,
            safeDelta
          );
          cameraState.current.phi = THREE.MathUtils.damp(
            cameraState.current.phi,
            cameraState.current.targetPhi,
            9.0,
            safeDelta
          );
        }
        updateCameraTransform();
      } else {
        if (!cameraState.current.isDragging) {
          cameraState.current.theta = THREE.MathUtils.damp(
            cameraState.current.theta,
            cameraState.current.targetTheta,
            9.0,
            delta
          );
          cameraState.current.phi = THREE.MathUtils.damp(
            cameraState.current.phi,
            cameraState.current.targetPhi,
            9.0,
            delta
          );
          cameraState.current.radius = THREE.MathUtils.damp(
            cameraState.current.radius,
            cameraState.current.targetRadius,
            9.0,
            delta
          );
          cameraState.current.target.x = THREE.MathUtils.damp(
            cameraState.current.target.x,
            cameraState.current.targetPan.x,
            9.0,
            delta
          );
          cameraState.current.target.z = THREE.MathUtils.damp(
            cameraState.current.target.z,
            cameraState.current.targetPan.z,
            9.0,
            delta
          );
        }
        updateCameraTransform();
      }

      // Dynamic 4-Wall Diorama Clipping using cached wall refs (4 checks instead of full scene traverse)
      if (loc === 'cafe_interior' && cameraRef.current) {
        const camPos = cameraRef.current.position;
        const walls = interiorWallsRef.current;
        for (let i = 0; i < walls.length; i++) {
          const { obj, side } = walls[i];
          let shouldHide = false;
          if (side === 'north' && camPos.z < -2.6) shouldHide = true;
          else if (side === 'south' && camPos.z > 2.6) shouldHide = true;
          else if (side === 'west' && camPos.x < -3.4) shouldHide = true;
          else if (side === 'east' && camPos.x > 3.4) shouldHide = true;
          obj.visible = !shouldHide;
        }
      }

      // Soft Foliage Transparency using cached treeCrownsRef (skipped on Performance preset)
      if (
        loc === 'town' &&
        live.qConfig.crownFadeEnabled &&
        cameraRef.current &&
        treeCrownsRef.current.length > 0
      ) {
        const camPos = cameraRef.current.position;
        const pPos = playerPos.current;
        _camSeg.set(pPos.x - camPos.x, pPos.y + 0.8 - camPos.y, pPos.z - camPos.z);
        const segLenSq = _camSeg.lengthSq();
        const crowns = treeCrownsRef.current;

        for (let i = 0; i < crowns.length; i++) {
          const mesh = crowns[i];
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mesh.getWorldPosition(_crownPos);
          let t = 0;
          if (segLenSq > 0.001) {
            _toCrown.set(
              _crownPos.x - camPos.x,
              _crownPos.y - camPos.y,
              _crownPos.z - camPos.z
            );
            t = Math.max(0, Math.min(1, _toCrown.dot(_camSeg) / segLenSq));
          }
          const closestX = camPos.x + _camSeg.x * t;
          const closestY = camPos.y + _camSeg.y * t;
          const closestZ = camPos.z + _camSeg.z * t;
          const distToRay = Math.hypot(
            _crownPos.x - closestX,
            _crownPos.y - closestY,
            _crownPos.z - closestZ
          );

          if (distToRay < 1.35 && t > 0.12 && t < 0.88) {
            mat.transparent = true;
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.28, delta * 8.0);
          } else if (mat.transparent || mat.opacity < 1.0) {
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, 1.0, delta * 6.0);
            if (mat.opacity > 0.98) {
              mat.opacity = 1.0;
              mat.transparent = false;
            }
          }
        }
      }

      // Player Actor Recovery: Only scan obstacles if player moved or obstacles changed
      if (!seatedState.current.isSeated) {
        const movedFromLast =
          Math.abs(playerPos.current.x - lastSafeCheckPosRef.current.x) > 0.002 ||
          Math.abs(playerPos.current.z - lastSafeCheckPosRef.current.z) > 0.002 ||
          lastSafeCheckPosRef.current.loc !== loc;
        if (obstaclesDirtyRef.current || movedFromLast) {
          const currentObs =
            loc === 'town' ? townObstaclesRef.current : interiorObstaclesRef.current;
          const currentBounds = loc === 'town' ? TOWN_BOUNDS : INTERIOR_BOUNDS;
          const safePos = findNearestSafePosition(
            playerPos.current.x,
            playerPos.current.z,
            currentObs,
            currentBounds,
            0.28
          );
          const distToSafe = Math.hypot(
            safePos.x - playerPos.current.x,
            safePos.z - playerPos.current.z
          );
          if (distToSafe > 0.005) {
            playerPos.current.x = THREE.MathUtils.lerp(
              playerPos.current.x,
              safePos.x,
              Math.min(1.0, delta * 14.0)
            );
            playerPos.current.z = THREE.MathUtils.lerp(
              playerPos.current.z,
              safePos.z,
              Math.min(1.0, delta * 14.0)
            );
          } else {
            obstaclesDirtyRef.current = false;
            lastSafeCheckPosRef.current.x = playerPos.current.x;
            lastSafeCheckPosRef.current.z = playerPos.current.z;
            lastSafeCheckPosRef.current.loc = loc;
          }
        }
      }

      // Proximity Interaction Evaluation (Explore mode only, O(N) over tiny cached arrays)
      const px = playerPos.current.x;
      const pz = playerPos.current.z;
      let promptFound: {
        label: string;
        action: () => void;
        icon: 'door' | 'cafe' | 'pet' | 'talk' | 'sit' | 'quest';
      } | null = null;

      if (isExplore && !live.activePlacementItem) {
        if (seatedState.current.isSeated) {
          promptFound = {
            label: 'Stand Up',
            action: handleStandUp,
            icon: 'sit',
          };
        } else if (loc === 'town') {
          const cafeDoorDist = Math.hypot(
            px - live.cafeCenterWx,
            pz - (live.cafeCenterWz + 1.25)
          );
          if (cafeDoorDist < 1.65) {
            promptFound =
              live.exteriorPhase >= 8
                ? { label: 'Step Inside Café', action: live.onEnterCafe, icon: 'door' }
                : {
                    label: `Café Under Construction (${live.exteriorPhase}/8)`,
                    action: live.onEnterCafe,
                    icon: 'cafe',
                  };
          }

          if (!promptFound && live.petState?.unlocked) {
            const petDist = Math.hypot(
              px - petAiState.current.currentPos.x,
              pz - petAiState.current.currentPos.z
            );
            if (petDist < 1.4) {
              const activePet = live.petState.pets.find(
                (p) => p.id === live.petState?.activePetId
              );
              promptFound = {
                label: `Pet & Hug ${activePet?.name || 'Companion'}`,
                action: () => liveRef.current.onPetAffection?.(),
                icon: 'pet',
              };
            }
          }

          if (!promptFound && questTargetEntriesRef.current.length > 0) {
            const targets = questTargetEntriesRef.current;
            for (let i = 0; i < targets.length; i++) {
              const tgt = targets[i];
              if (Math.hypot(px - tgt.x, pz - tgt.z) < 1.45) {
                promptFound = {
                  label: `${tgt.icon} ${tgt.label}`,
                  action: () => liveRef.current.onInteractQuestTarget?.(tgt.id),
                  icon: 'quest',
                };
                break;
              }
            }
          }

          if (!promptFound) {
            const npcs = townNpcEntriesRef.current;
            for (let i = 0; i < npcs.length; i++) {
              const entry = npcs[i];
              if (Math.hypot(px - entry.mesh.position.x, pz - entry.mesh.position.z) < 1.45) {
                const npcMeta = TOWN_NPCS.find((n) => n.id === entry.id);
                if (npcMeta) {
                  promptFound = {
                    label: `Talk to ${npcMeta.name} (${npcMeta.role})`,
                    action: () => liveRef.current.onInteractNpc?.(npcMeta.id),
                    icon: 'talk',
                  };
                  break;
                }
              }
            }
          }

          if (!promptFound) {
            const seats = townSeatsRef.current;
            for (let i = 0; i < seats.length; i++) {
              const s = seats[i];
              if (Math.hypot(px - s.pos.x, pz - s.pos.z) < 1.45) {
                promptFound = {
                  label: `Sit on ${s.name}`,
                  action: () =>
                    handleSitDown({
                      id: s.instanceId,
                      name: s.name,
                      pos: s.pos,
                      angle: s.angle,
                      standOffset: s.standOffset,
                    }),
                  icon: 'sit',
                };
                break;
              }
            }
          }
        } else {
          // Interior proximity checks
          if (Math.hypot(px, pz - 2.85) < 1.35) {
            promptFound = {
              label: 'Return to Town Meadow',
              action: live.onExitCafe,
              icon: 'door',
            };
          }

          if (!promptFound && Math.hypot(px - 2.75, pz - -1.35) < 1.75) {
            promptFound = {
              label: 'Talk to Oliver (Café Owner)',
              action: () => liveRef.current.onInteractNpc?.('npc_oliver_baker'),
              icon: 'talk',
            };
          }

          if (!promptFound && Math.hypot(px - 1.3, pz - -1.5) < 1.25) {
            promptFound = {
              label: live.isCafeOpen
                ? 'Café Service Counter (Open)'
                : 'Café is Currently Closed',
              action: () => {},
              icon: 'cafe',
            };
          }

          if (!promptFound && live.petState?.unlocked && live.petState.activePetId) {
            if (Math.hypot(px - -1.0, pz - 2.0) < 1.35) {
              const activePet = live.petState.pets.find(
                (p) => p.id === live.petState?.activePetId
              );
              promptFound = {
                label: `Pet ${activePet?.name || 'Companion'}`,
                action: () => liveRef.current.onPetAffection?.(),
                icon: 'pet',
              };
            }
          }

          const custEntry = interiorCustomerEntryRef.current;
          const occupiedSeatInstanceId = custEntry?.seatInstanceId || null;

          if (!promptFound && live.isCafeOpen && custEntry) {
            const dist = Math.hypot(px - custEntry.mesh.position.x, pz - custEntry.mesh.position.z);
            if (dist < 1.45) {
              const order = custEntry.order;
              if (order && live.onServeCustomerOrder && !custEntry.served) {
                promptFound = {
                  label: `Serve ${order.name} to ${custEntry.name} (+${order.price}G)`,
                  action: () => {
                    custEntry.served = true;
                    liveRef.current.onServeCustomerOrder?.(custEntry.id, order);
                  },
                  icon: 'cafe',
                };
              } else {
                promptFound = {
                  label: `Greet ${custEntry.name}`,
                  action: () => liveRef.current.onSelectCustomer(custEntry.id),
                  icon: 'talk',
                };
              }
            }
          }

          if (!promptFound) {
            const seats = interiorSeatsRef.current;
            for (let i = 0; i < seats.length; i++) {
              const s = seats[i];
              if (occupiedSeatInstanceId && s.instanceId === occupiedSeatInstanceId) continue;
              if (Math.hypot(px - s.pos.x, pz - s.pos.z) < 1.35) {
                promptFound = {
                  label: `Sit on ${s.name}`,
                  action: () =>
                    handleSitDown({
                      id: s.instanceId,
                      name: s.name,
                      pos: s.pos,
                      angle: s.angle,
                      standOffset: s.standOffset,
                    }),
                  icon: 'sit',
                };
                break;
              }
            }
          }
        }
      }

      if (activeInteractionRef.current?.label !== promptFound?.label) {
        activeInteractionRef.current = promptFound;
        setActiveInteraction(promptFound);
      }

      renderer.render(scene, camera);
    };

    const startOrResumeLoop = () => {
      if (isDisposed || animId || document.hidden || !liveRef.current.isActive) return;
      lastTime = performance.now();
      animId = requestAnimationFrame(renderLoop);
    };
    resumeLoopRef.current = startOrResumeLoop;

    const handleVisibilityChange = () => {
      if (!document.hidden && liveRef.current.isActive) {
        startOrResumeLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startOrResumeLoop();

    // 9. ResizeObserver with rAF debouncing
    let resizeRafId: number | null = null;
    const resizeObserver = new ResizeObserver((entries) => {
      if (resizeRafId !== null) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        for (const entry of entries) {
          const { width, height } = entry.contentRect;
          if (width > 0 && height > 0 && cameraRef.current && rendererRef.current) {
            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(width, height, false);
          }
        }
      });
    });
    resizeObserver.observe(container);

    setLoading(false);

    return () => {
      isDisposed = true;
      resumeLoopRef.current = null;
      if (animId) cancelAnimationFrame(animId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
      disposeObject3D(scene, SHARED_MODEL_MATERIALS);
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      townPlacedMapRef.current.clear();
      interiorPlacedMapRef.current.clear();
      treeCrownsRef.current = [];
      smallTreesRef.current = [];
      interiorWallsRef.current = [];
      townNpcEntriesRef.current = [];
      interiorOliverEntryRef.current = null;
      interiorCustomerEntryRef.current = null;
      questTargetEntriesRef.current = [];
      petTownEntryRef.current = null;
      petInteriorEntryRef.current = null;
      playerTownMeshRef.current = null;
      playerTownLimbsRef.current = null;
      playerInteriorMeshRef.current = null;
      playerInteriorLimbsRef.current = null;
    };
  }, [resetCamera, handleStandUp, handleSitDown]);

  // Resume render loop cleanly when TownView becomes active again
  useEffect(() => {
    if (isActive) {
      resumeLoopRef.current?.();
    }
  }, [isActive]);

  // Sync mist & sky background when townEnvironment changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const envMistColor =
      townEnvironment === 'forest'
        ? 0xc2dac8
        : townEnvironment === 'lake'
        ? 0xc7ecfa
        : townEnvironment === 'mountain'
        ? 0xd8e3f5
        : 0xd8edf8;
    (scene.background as THREE.Color).setHex(envMistColor);
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.setHex(envMistColor);
      scene.fog.near = townEnvironment === 'forest' ? 24 : 32;
      scene.fog.far = townEnvironment === 'forest' ? 76 : townEnvironment === 'mountain' ? 110 : 95;
    }
  }, [townEnvironment]);

  // Sync graphics quality settings & location visibility instantaneously without recreating renderer
  useEffect(() => {
    const renderer = rendererRef.current;
    const sun = sunLightRef.current;
    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qConfig.maxDpr));
      renderer.shadowMap.enabled = qConfig.shadowsEnabled;
      renderer.shadowMap.needsUpdate = true;
    }
    if (sun) {
      sun.castShadow = qConfig.shadowsEnabled;
      if (
        sun.shadow.mapSize.width !== qConfig.shadowMapSize ||
        sun.shadow.mapSize.height !== qConfig.shadowMapSize
      ) {
        sun.shadow.mapSize.width = qConfig.shadowMapSize;
        sun.shadow.mapSize.height = qConfig.shadowMapSize;
        if (sun.shadow.map) {
          sun.shadow.map.dispose();
          sun.shadow.map = null;
        }
      }
    }
    if (cloudsGroupRef.current) {
      cloudsGroupRef.current.visible = qConfig.showClouds && currentLocation === 'town';
    }
    if (townRootRef.current) {
      townRootRef.current.visible = currentLocation === 'town';
    }
    if (interiorRootRef.current) {
      interiorRootRef.current.visible = currentLocation === 'cafe_interior';
    }
  }, [
    qConfig.maxDpr,
    qConfig.shadowsEnabled,
    qConfig.shadowMapSize,
    qConfig.showClouds,
    currentLocation,
  ]);

  // Sync studio & interior lighting ambiance smoothly
  useEffect(() => {
    const hemi = hemiLightRef.current;
    const sun = sunLightRef.current;
    if (!hemi || !sun) return;

    if (currentLocation === 'cafe_interior') {
      const opt =
        LIGHTING_AMBIANCE_OPTIONS.find((l) => l.id === cafeAppearance?.lightingId) ||
        LIGHTING_AMBIANCE_OPTIONS[0];
      hemi.color.setHex(opt.hemiSky);
      hemi.groundColor.setHex(opt.hemiGround);
      hemi.intensity = opt.hemiIntensity;
      sun.color.setHex(opt.sunColor);
      sun.intensity = opt.sunIntensity;
    } else {
      if (townEnvironment === 'forest') {
        hemi.color.setHex(0xdcf0e2);
        hemi.groundColor.setHex(0x3b6138);
        hemi.intensity = 0.88;
        sun.color.setHex(0xe8f5e6);
        sun.intensity = 1.22;
      } else if (townEnvironment === 'lake') {
        hemi.color.setHex(0xeaf8ff);
        hemi.groundColor.setHex(0x74a98c);
        hemi.intensity = 1.0;
        sun.color.setHex(0xfff9e6);
        sun.intensity = 1.55;
      } else if (townEnvironment === 'mountain') {
        hemi.color.setHex(0xeaf0ff);
        hemi.groundColor.setHex(0x648072);
        hemi.intensity = 0.96;
        sun.color.setHex(0xf3f7ff);
        sun.intensity = 1.48;
      } else {
        hemi.color.setHex(0xf2f8ff);
        hemi.groundColor.setHex(0x78aa55);
        hemi.intensity = 0.98;
        sun.color.setHex(0xfff6dc);
        sun.intensity = 1.5;
      }
    }
  }, [currentLocation, cafeAppearance?.lightingId, townEnvironment]);

  // 1. Town Static Terrain & Foliage Layer (rebuilds ONLY on environment or quality change)
  useEffect(() => {
    const layer = townStaticLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    treeCrownsRef.current = [];

    const { group, treeCrowns } = buildTownStaticLayer({
      townEnvironment,
      terrainSegments: qConfig.terrainSegments,
      maxBackgroundTrees: qConfig.maxBackgroundTrees,
      crownFadeEnabled: qConfig.crownFadeEnabled,
    });
    while (group.children.length > 0) {
      layer.add(group.children[0]);
    }
    treeCrownsRef.current = treeCrowns;
  }, [
    townEnvironment,
    qConfig.terrainSegments,
    qConfig.maxBackgroundTrees,
    qConfig.crownFadeEnabled,
  ]);

  // 2. Café Exterior Building Layer
  useEffect(() => {
    const layer = cafeExteriorLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }

    const cafeExterior = createCafeExteriorModel(exteriorPhase, isCafeOpen);
    const cafeGy = getGroundHeightAt(cafeCenterWx, cafeCenterWz);
    cafeExterior.position.set(cafeCenterWx, cafeGy, cafeCenterWz);
    cafeExterior.userData = { isCafeBuilding: true, phase: exteriorPhase };
    layer.add(cafeExterior);
  }, [exteriorPhase, isCafeOpen, cafeCenterWx, cafeCenterWz]);

  // 3. Town Placed Decorations (Incremental Reconciliation — only constructs/disposes changed items)
  useEffect(() => {
    const layer = townPlacedLayerRef.current;
    if (!layer) return;

    const map = townPlacedMapRef.current;
    const seenIds = new Set<string>();
    const nextSmallTrees: THREE.Object3D[] = [];
    const nextSeats: CachedSeatAnchor[] = [];

    for (let i = 0; i < placedDecorations.length; i++) {
      const item = placedDecorations[i];
      seenIds.add(item.instanceId);
      const sig = getPlacementSig(item);
      const existing = map.get(item.instanceId);

      const [wx, wz] = getItemWorldCenter(
        item.gridX,
        item.gridY,
        EXT_COLS,
        EXT_ROWS,
        item.itemId,
        item.rotation || 0,
        TOWN_GRID_SPACING
      );
      const itemGy = getGroundHeightAt(wx, wz);

      let obj: THREE.Object3D;
      if (existing && existing.sig === sig) {
        obj = existing.obj;
      } else {
        if (existing) {
          layer.remove(existing.obj);
          disposeObject3D(existing.obj, SHARED_MODEL_MATERIALS);
        }
        const prop = createItemModel(item.itemId, item.variant);
        prop.position.set(wx, itemGy, wz);
        if (item.rotation) {
          prop.rotation.y = (item.rotation * Math.PI) / 180;
        }
        if (item.relocationNeeded) {
          const warnRing = new THREE.Mesh(
            new THREE.RingGeometry(0.42, 0.54, 20),
            new THREE.MeshBasicMaterial({ color: 0xe89b2d, side: THREE.DoubleSide })
          );
          warnRing.rotation.x = -Math.PI / 2;
          warnRing.position.y = 0.03;
          prop.add(warnRing);
        }
        prop.userData = { instanceId: item.instanceId, itemId: item.itemId };
        layer.add(prop);
        map.set(item.instanceId, { sig, obj: prop });
        obj = prop;
      }

      if (item.itemId === 'small_tree') {
        nextSmallTrees.push(obj);
      }

      const shopName = SHOP_ITEM_MAP.get(item.itemId)?.name;
      const anchor = getSeatAnchorDetails(
        item.itemId,
        wx,
        wz,
        item.rotation || 0,
        itemGy,
        shopName
      );
      if (anchor) {
        nextSeats.push({
          instanceId: item.instanceId,
          name: anchor.name,
          pos: anchor.pos,
          angle: anchor.angle,
          standOffset: anchor.standOffset,
        });
      }
    }

    for (const [instanceId, entry] of map.entries()) {
      if (!seenIds.has(instanceId)) {
        layer.remove(entry.obj);
        disposeObject3D(entry.obj, SHARED_MODEL_MATERIALS);
        map.delete(instanceId);
      }
    }

    smallTreesRef.current = nextSmallTrees;
    townSeatsRef.current = nextSeats;
  }, [placedDecorations]);

  // 4. Permanent Town NPCs (Oliver, Daisy, Theo)
  useEffect(() => {
    const layer = townNpcsLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }

    const entries: Array<{ id: string; mesh: THREE.Object3D; limbs: CachedCharLimbs }> = [];
    TOWN_NPCS.forEach((npc) => {
      let nx = 0;
      let nz = 0;
      let rotY = 0;
      if (npc.id === 'npc_oliver_baker') {
        nx = cafeCenterWx + 1.05;
        nz = cafeCenterWz + 2.38;
        rotY = 0;
      } else if (npc.id === 'npc_daisy_florist') {
        nx = -1.25;
        nz = 0.85;
        rotY = Math.PI / 3;
      } else {
        nx = 0.6;
        nz = 0.2;
        rotY = 0;
      }

      const npcMesh = createCustomerCharacter({
        id: npc.id,
        name: npc.name,
        title: npc.title,
        bio: npc.bio,
        avatarColor: npc.avatarColor,
        hairColor: npc.hairColor,
        shirtColor: npc.shirtColor,
        accessory: npc.accessory,
      } as any);
      const ngy = getGroundHeightAt(nx, nz);
      npcMesh.position.set(nx, ngy, nz);
      npcMesh.rotation.y = rotY;
      npcMesh.name = `town_npc_${npc.id}`;
      npcMesh.userData = { isTownNpc: true, npcId: npc.id, baseY: ngy };
      layer.add(npcMesh);
      entries.push({ id: npc.id, mesh: npcMesh, limbs: extractCharLimbs(npcMesh) });
    });

    townNpcEntriesRef.current = entries;
  }, [cafeCenterWx, cafeCenterWz]);

  // 5. Active NPC Quest Targets in Town
  const activeNpcQuest = npcQuestState?.activeQuest;
  const activeNpcQuestId = activeNpcQuest?.id || '';
  const activeNpcQuestStatus = activeNpcQuest?.status || '';
  const activeNpcQuestCount = activeNpcQuest?.currentCount ?? 0;
  const activeNpcQuestOwnerId = activeNpcQuest?.npcId || '';
  const activeNpcQuestType = activeNpcQuest?.activityType || '';

  useEffect(() => {
    const layer = questTargetsLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    const nextTargets: Array<{ id: string; label: string; icon: string; x: number; z: number }> = [];

    if (activeNpcQuestId && activeNpcQuestStatus === 'active') {
      const qTmpl = TOWN_NPCS.find((n) => n.id === activeNpcQuestOwnerId)?.quest;
      if (qTmpl && qTmpl.targets) {
        qTmpl.targets.slice(activeNpcQuestCount).forEach((tgt) => {
          const [tx, tz] = gridToWorld(tgt.gridX, tgt.gridY, EXT_COLS, EXT_ROWS);
          const tgy = getGroundHeightAt(tx, tz);
          const tgtGroup = new THREE.Group();
          tgtGroup.name = `quest_target_${tgt.id}`;
          tgtGroup.position.set(tx, tgy, tz);
          tgtGroup.userData = { isQuestTarget: true, targetId: tgt.id, targetLabel: tgt.label };

          if (activeNpcQuestType === 'flowers') {
            const potMesh = new THREE.Mesh(
              new THREE.CylinderGeometry(0.18, 0.14, 0.22, 8),
              materials.terracotta
            );
            potMesh.position.y = 0.11;
            tgtGroup.add(potMesh);

            const flowerMesh = new THREE.Mesh(
              new THREE.SphereGeometry(0.16, 8, 8),
              materials.flowerPink
            );
            flowerMesh.position.y = 0.28;
            tgtGroup.add(flowerMesh);
          } else if (activeNpcQuestType === 'garden_leaves') {
            const leafMesh = new THREE.Mesh(
              new THREE.DodecahedronGeometry(0.18, 0),
              materials.teaAmber
            );
            leafMesh.position.y = 0.08;
            tgtGroup.add(leafMesh);
          } else if (activeNpcQuestType === 'books') {
            const bookMesh = new THREE.Mesh(
              new THREE.BoxGeometry(0.24, 0.08, 0.18),
              materials.cushionSage
            );
            bookMesh.position.y = 0.06;
            tgtGroup.add(bookMesh);
          } else if (activeNpcQuestType === 'lakeside') {
            const basketMesh = new THREE.Mesh(
              new THREE.CylinderGeometry(0.2, 0.16, 0.22, 8),
              materials.woodLight
            );
            basketMesh.position.y = 0.11;
            tgtGroup.add(basketMesh);
          } else {
            const boxMesh = new THREE.Mesh(
              new THREE.BoxGeometry(0.22, 0.14, 0.22),
              materials.woodLight
            );
            boxMesh.position.y = 0.08;
            tgtGroup.add(boxMesh);
          }

          const sparkleMesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.08, 0),
            materials.sunflowerGold
          );
          sparkleMesh.position.y = 0.45;
          tgtGroup.add(sparkleMesh);

          layer.add(tgtGroup);
          nextTargets.push({
            id: tgt.id,
            label: tgt.label,
            icon: tgt.icon || '✨',
            x: tx,
            z: tz,
          });
        });
      }
    }

    questTargetEntriesRef.current = nextTargets;
  }, [
    activeNpcQuestId,
    activeNpcQuestStatus,
    activeNpcQuestCount,
    activeNpcQuestOwnerId,
    activeNpcQuestType,
  ]);

  // 6. Cozy Pet Home Station in Town
  const petUnlocked = Boolean(petState?.unlocked);
  const petHomeBedStyle = petState?.home?.bedStyle;
  const petHomeBowlColor = petState?.home?.bowlColor;
  const petHomeToy = petState?.home?.favoriteToy;

  useEffect(() => {
    const layer = petHomeLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }

    if (petUnlocked && liveRef.current.petState?.home) {
      const petHome = createPetHomeModel(liveRef.current.petState.home);
      const phgy = getGroundHeightAt(-2.8, 1.3);
      petHome.position.set(-2.8, phgy, 1.3);
      petHome.rotation.y = Math.PI / 5;
      petHome.userData = { isPetHome: true };
      layer.add(petHome);
    }
  }, [petUnlocked, petHomeBedStyle, petHomeBowlColor, petHomeToy]);

  // 7. Active Companion Pet Mesh (Town + Interior, keyed by visual identity so XP/journal changes don't rebuild 3D geometry)
  const activePet =
    petState?.unlocked && petState.activePetId
      ? petState.pets.find((p) => p.id === petState.activePetId)
      : undefined;
  const activePetVisualKey = activePet
    ? `${activePet.id}|${activePet.species}|${activePet.breedId}|${activePet.stage}|${
        activePet.accessoryId || ''
      }`
    : '';

  useEffect(() => {
    const townLayer = petTownLayerRef.current;
    const intLayer = petInteriorLayerRef.current;
    if (!townLayer || !intLayer) return;

    while (townLayer.children.length > 0) {
      const child = townLayer.children[0];
      townLayer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    while (intLayer.children.length > 0) {
      const child = intLayer.children[0];
      intLayer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    petTownEntryRef.current = null;
    petInteriorEntryRef.current = null;

    if (activePetVisualKey && liveRef.current.petState) {
      const petData = liveRef.current.petState.pets.find(
        (p) => p.id === liveRef.current.petState?.activePetId
      );
      if (petData) {
        const townPet = createPetModel(petData);
        const curPos = petAiState.current.currentPos;
        const pmgy = getGroundHeightAt(curPos.x, curPos.z);
        townPet.position.set(curPos.x, pmgy, curPos.z);
        townPet.rotation.y = Math.PI / 3;
        townPet.userData = { petId: petData.id, isPet: true, baseY: pmgy };
        townLayer.add(townPet);
        petTownEntryRef.current = {
          mesh: townPet,
          tail: townPet.getObjectByName('pet_tail') || null,
          head: townPet.getObjectByName('pet_head') || null,
        };

        const intPet = createPetModel(petData);
        intPet.position.set(-1.0, 0, 2.0);
        intPet.rotation.y = Math.PI / 4;
        intPet.userData = { petId: petData.id, isPet: true, baseY: 0 };
        intLayer.add(intPet);
        petInteriorEntryRef.current = {
          mesh: intPet,
          tail: intPet.getObjectByName('pet_tail') || null,
          head: intPet.getObjectByName('pet_head') || null,
        };
      }
    }
  }, [activePetVisualKey]);

  // 8. Player Avatar Mesh (Town + Interior, rebuilds ONLY when characterCustomization changes)
  useEffect(() => {
    const townLayer = playerTownLayerRef.current;
    const intLayer = playerInteriorLayerRef.current;
    if (!townLayer || !intLayer) return;

    while (townLayer.children.length > 0) {
      const child = townLayer.children[0];
      townLayer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    while (intLayer.children.length > 0) {
      const child = intLayer.children[0];
      intLayer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }

    const townPlayer = createPlayerAvatar(characterCustomization);
    townPlayer.position.copy(playerPos.current);
    townPlayer.rotation.y = playerAngle.current;
    townPlayer.userData = { isPlayer: true };
    townPlayer.visible = activeModeRef.current === 'explore';
    townLayer.add(townPlayer);
    playerTownMeshRef.current = townPlayer;
    playerTownLimbsRef.current = extractCharLimbs(townPlayer);

    const intPlayer = createPlayerAvatar(characterCustomization);
    intPlayer.position.copy(playerPos.current);
    intPlayer.rotation.y = playerAngle.current;
    intPlayer.userData = { isPlayer: true };
    intPlayer.visible = activeModeRef.current === 'explore';
    intLayer.add(intPlayer);
    playerInteriorMeshRef.current = intPlayer;
    playerInteriorLimbsRef.current = extractCharLimbs(intPlayer);
  }, [characterCustomization]);

  // Sync player visibility immediately when switching between Walk and Aerial modes
  useEffect(() => {
    const visible = activeMode === 'explore';
    if (playerTownMeshRef.current) playerTownMeshRef.current.visible = visible;
    if (playerInteriorMeshRef.current) playerInteriorMeshRef.current.visible = visible;
  }, [activeMode]);

  // 9. Café Interior Room Shell (caches interior wall references once on build)
  useEffect(() => {
    const layer = interiorRoomLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }

    const interiorRoom = createCafeInteriorRoom(
      interiorPhase,
      cafeTheme || 'wooden',
      cafeAppearance
    );
    layer.add(interiorRoom);

    const nextWalls: Array<{ obj: THREE.Object3D; side: string }> = [];
    interiorRoom.traverse((child) => {
      if (child.userData?.isInteriorWall && child.userData?.wallSide) {
        nextWalls.push({ obj: child, side: String(child.userData.wallSide) });
      }
    });
    interiorWallsRef.current = nextWalls;
  }, [interiorPhase, cafeTheme, cafeAppearance]);

  // 10. Interior Placed Decorations (Incremental Reconciliation)
  useEffect(() => {
    const layer = interiorPlacedLayerRef.current;
    if (!layer) return;

    const map = interiorPlacedMapRef.current;
    const seenIds = new Set<string>();
    const nextSeats: CachedSeatAnchor[] = [];

    for (let i = 0; i < interiorDecorations.length; i++) {
      const item = interiorDecorations[i];
      seenIds.add(item.instanceId);
      const sig = getPlacementSig(item);
      const existing = map.get(item.instanceId);

      const [wx, wz] = getItemWorldCenter(
        item.gridX,
        item.gridY,
        INT_COLS,
        INT_ROWS,
        item.itemId,
        item.rotation || 0,
        INT_GRID_SPACING
      );

      if (!existing || existing.sig !== sig) {
        if (existing) {
          layer.remove(existing.obj);
          disposeObject3D(existing.obj, SHARED_MODEL_MATERIALS);
        }
        const prop = createItemModel(item.itemId, item.variant);
        prop.position.set(wx, 0, wz);
        if (item.rotation) {
          prop.rotation.y = (item.rotation * Math.PI) / 180;
        }
        if (item.relocationNeeded) {
          const warnRing = new THREE.Mesh(
            new THREE.RingGeometry(0.42, 0.54, 20),
            new THREE.MeshBasicMaterial({ color: 0xe89b2d, side: THREE.DoubleSide })
          );
          warnRing.rotation.x = -Math.PI / 2;
          warnRing.position.y = 0.03;
          prop.add(warnRing);
        }
        prop.userData = { instanceId: item.instanceId, itemId: item.itemId };
        layer.add(prop);
        map.set(item.instanceId, { sig, obj: prop });
      }

      const shopName = SHOP_ITEM_MAP.get(item.itemId)?.name;
      const anchor = getSeatAnchorDetails(
        item.itemId,
        wx,
        wz,
        item.rotation || 0,
        0,
        shopName
      );
      if (anchor) {
        nextSeats.push({
          instanceId: item.instanceId,
          name: anchor.name,
          pos: anchor.pos,
          angle: anchor.angle,
          standOffset: anchor.standOffset,
        });
      }
    }

    for (const [instanceId, entry] of map.entries()) {
      if (!seenIds.has(instanceId)) {
        layer.remove(entry.obj);
        disposeObject3D(entry.obj, SHARED_MODEL_MATERIALS);
        map.delete(instanceId);
      }
    }

    interiorSeatsRef.current = nextSeats;
  }, [interiorDecorations]);

  // 11. Interior Oliver (Built Once per WebGL mount)
  useEffect(() => {
    const layer = interiorOliverLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    interiorOliverEntryRef.current = null;

    const oliverData = TOWN_NPCS.find((n) => n.id === 'npc_oliver_baker');
    if (oliverData) {
      const oliverMesh = createCustomerCharacter(
        {
          id: oliverData.id,
          name: oliverData.name,
          title: oliverData.title,
          bio: oliverData.bio,
          avatarColor: oliverData.avatarColor,
          hairColor: oliverData.hairColor,
          shirtColor: oliverData.shirtColor,
          accessory: oliverData.accessory,
        } as any,
        false
      );
      oliverMesh.position.set(2.75, 0, -1.35);
      oliverMesh.rotation.y = -Math.PI / 2;
      oliverMesh.name = `town_npc_${oliverData.id}`;
      oliverMesh.userData = { isTownNpc: true, npcId: oliverData.id, role: 'barista', baseY: 0 };
      layer.add(oliverMesh);
      interiorOliverEntryRef.current = {
        mesh: oliverMesh,
        limbs: extractCharLimbs(oliverMesh),
      };
    }
  }, []);

  // 12. Interior Seated Customer & Food Order (adapts to placed seating & tables)
  const firstCustomer = dailyCustomers[0];
  const firstCustomerId = firstCustomer?.id || '';
  const interiorLayoutKey = interiorDecorations
    .map((d) =>
      d.itemId.includes('chair') ||
      d.itemId.includes('sofa') ||
      d.itemId.includes('stool') ||
      d.itemId.includes('bench') ||
      d.itemId.includes('table')
        ? getPlacementSig(d)
        : ''
    )
    .filter(Boolean)
    .join(';');

  useEffect(() => {
    const layer = interiorCustomerLayerRef.current;
    if (!layer) return;

    while (layer.children.length > 0) {
      const child = layer.children[0];
      layer.remove(child);
      disposeObject3D(child, SHARED_MODEL_MATERIALS);
    }
    interiorCustomerEntryRef.current = null;

    const cust = liveRef.current.dailyCustomers[0];
    if (!isCafeOpen || !cust) return;

    const unlockedOrders = getUnlockedMenuItems(interiorPhase);
    const charMesh = createCustomerCharacter(cust, true);

    const decos = liveRef.current.interiorDecorations;
    const seatingItem = decos.find(
      (d) =>
        d.itemId.includes('chair') ||
        d.itemId.includes('sofa') ||
        d.itemId.includes('stool') ||
        d.itemId.includes('bench')
    );

    let custX = -2.5;
    let custZ = -1.0;
    let custAngle = Math.PI / 2;
    let foodX = -2.02;
    let foodY = 0.44;
    let foodZ = -1.0;

    if (seatingItem) {
      const [swx, swz] = getItemWorldCenter(
        seatingItem.gridX,
        seatingItem.gridY,
        INT_COLS,
        INT_ROWS,
        seatingItem.itemId,
        seatingItem.rotation || 0,
        INT_GRID_SPACING
      );
      const anchor = getSeatAnchorDetails(
        seatingItem.itemId,
        swx,
        swz,
        seatingItem.rotation || 0,
        0
      );
      if (anchor) {
        custX = anchor.pos.x;
        custZ = anchor.pos.z;
        custAngle = anchor.angle;
      } else {
        custX = swx;
        custZ = swz;
        custAngle = ((seatingItem.rotation || 0) * Math.PI) / 180;
      }

      let nearestTable: PlacedDecoration | null = null;
      let nearestTableDist = 1.55;
      for (const d of decos) {
        if (!d.itemId.includes('table')) continue;
        const [twx, twz] = getItemWorldCenter(
          d.gridX,
          d.gridY,
          INT_COLS,
          INT_ROWS,
          d.itemId,
          d.rotation || 0,
          INT_GRID_SPACING
        );
        const tDist = Math.hypot(twx - custX, twz - custZ);
        if (tDist < nearestTableDist) {
          nearestTableDist = tDist;
          nearestTable = d;
          foodX = twx;
          foodZ = twz;
          foodY = d.itemId === 'cafe_small_table' ? 0.46 : 0.7;
        }
      }

      if (!nearestTable) {
        foodX = Math.max(-3.8, Math.min(1.3, custX + Math.sin(custAngle) * 0.42));
        foodZ = Math.max(-2.8, Math.min(2.8, custZ + Math.cos(custAngle) * 0.42));
        foodY = 0.44;
      }
    }

    charMesh.position.set(custX, 0, custZ);
    charMesh.rotation.y = custAngle;
    charMesh.name = `customer_${cust.id}`;

    const charCodeSum = cust.id
      .split('')
      .reduce((sum: number, ch: string) => sum + ch.charCodeAt(0), 0);
    const order = unlockedOrders[charCodeSum % unlockedOrders.length] || CAFE_MENU_ITEMS[0];
    charMesh.userData = {
      customerId: cust.id,
      seatInstanceId: seatingItem?.instanceId || null,
      isSitting: true,
      role: 'sitting',
      baseY: 0,
      order,
      served: false,
    };
    layer.add(charMesh);

    const foodMesh = createFoodDrinkModel(order.servingModel);
    foodMesh.name = `food_order_${cust.id}`;
    foodMesh.position.set(foodX, foodY, foodZ);
    foodMesh.scale.set(0.85, 0.85, 0.85);
    layer.add(foodMesh);

    interiorCustomerEntryRef.current = {
      id: cust.id,
      name: cust.name,
      mesh: charMesh,
      armR: charMesh.getObjectByName('char_arm_r') || null,
      seatInstanceId: seatingItem?.instanceId || null,
      order,
      served: false,
    };
  }, [isCafeOpen, firstCustomerId, interiorPhase, interiorLayoutKey]);

  // 13. Live 3D Placement Preview System (disposes transient preview meshes)
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (previewMeshRef.current) {
      scene.remove(previewMeshRef.current);
      disposeObject3D(previewMeshRef.current, SHARED_MODEL_MATERIALS);
      previewMeshRef.current = null;
    }

    if (activePlacementItem && hoverGridPos) {
      const cols = currentLocation === 'town' ? EXT_COLS : INT_COLS;
      const rows = currentLocation === 'town' ? EXT_ROWS : INT_ROWS;
      const spacing = currentLocation === 'town' ? TOWN_GRID_SPACING : INT_GRID_SPACING;
      const [wx, wz] = getItemWorldCenter(
        hoverGridPos.x,
        hoverGridPos.y,
        cols,
        rows,
        activePlacementItem.id,
        activePlacementRotation,
        spacing
      );

      const isValid = isPlacementValid(
        hoverGridPos.x,
        hoverGridPos.y,
        currentLocation,
        placedDecorations,
        interiorDecorations,
        movingInstanceId,
        activePlacementItem,
        activePlacementRotation
      );

      const itemW = activePlacementItem.width || 1;
      const itemH = activePlacementItem.height || 1;
      const preview = createTranslucentPreview(activePlacementItem.id, isValid, itemW, itemH, spacing);
      const previewGy = currentLocation === 'town' ? getGroundHeightAt(wx, wz) : 0;
      preview.position.set(wx, previewGy + 0.05, wz);
      preview.rotation.y = (activePlacementRotation * Math.PI) / 180;

      scene.add(preview);
      previewMeshRef.current = preview;
    }

    return () => {
      if (previewMeshRef.current && scene) {
        scene.remove(previewMeshRef.current);
        disposeObject3D(previewMeshRef.current, SHARED_MODEL_MATERIALS);
        previewMeshRef.current = null;
      }
    };
  }, [
    activePlacementItem,
    hoverGridPos,
    activePlacementRotation,
    currentLocation,
    placedDecorations,
    interiorDecorations,
    movingInstanceId,
  ]);

  // Raycast ground plane to update hover grid position (accounting for spacing and multi-tile span)
  const updateGridFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      const camera = cameraRef.current;
      const ground = groundPlaneRef.current;
      if (!container || !camera || !ground) return;

      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      _pointerVec2.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );

      _raycaster.setFromCamera(_pointerVec2, camera);
      const intersects = _raycaster.intersectObject(ground, false);
      if (intersects.length > 0) {
        const pt = intersects[0].point;
        const cols = currentLocation === 'town' ? EXT_COLS : INT_COLS;
        const rows = currentLocation === 'town' ? EXT_ROWS : INT_ROWS;
        const spacing = currentLocation === 'town' ? TOWN_GRID_SPACING : INT_GRID_SPACING;

        let gx = Math.round(pt.x / spacing + (cols - 1) / 2);
        let gy = Math.round(pt.z / spacing + (rows - 1) / 2);

        if (activePlacementItem) {
          const { spanX, spanY } = getItemSpan(activePlacementItem.id, activePlacementRotation);
          gx -= Math.floor((spanX - 1) / 2);
          gy -= Math.floor((spanY - 1) / 2);
        }

        const clampedX = Math.max(0, Math.min(cols - 1, gx));
        const clampedY = Math.max(0, Math.min(rows - 1, gy));
        updateHoverGridPos({ x: clampedX, y: clampedY });
      }
    },
    [currentLocation, activePlacementItem, activePlacementRotation, updateHoverGridPos]
  );

  // Mouse & Touch Drag Controls (Orbit & Placement Drag)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (activePlacementItem) {
      updateGridFromPointer(e.clientX, e.clientY);
      return;
    }

    const container = containerRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = rect.bottom - e.clientY;
      if (relX < 130 && relY < 130 && activeModeRef.current === 'explore') {
        return;
      }
    }

    cameraState.current.isDragging = true;
    cameraState.current.hasMovedSignificantly = false;
    cameraState.current.dragStartPointer = { x: e.clientX, y: e.clientY };
    cameraState.current.prevPointer = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (activePlacementItem) {
      updateGridFromPointer(e.clientX, e.clientY);
      return;
    }

    if (!cameraState.current.isDragging) {
      return;
    }

    const container = containerRef.current;
    const camera = cameraRef.current;
    if (!container || !camera) return;

    const dx = e.clientX - cameraState.current.prevPointer.x;
    const dy = e.clientY - cameraState.current.prevPointer.y;

    const totalDist = Math.hypot(
      e.clientX - cameraState.current.dragStartPointer.x,
      e.clientY - cameraState.current.dragStartPointer.y
    );
    if (totalDist > 14) {
      cameraState.current.hasMovedSignificantly = true;
    }

    if (activeModeRef.current === 'build') {
      const isPan = aerialDragModeRef.current === 'pan' || e.shiftKey || e.button === 2 || e.button === 1;
      if (isPan) {
        const camTheta = cameraState.current.theta;
        const rightX = Math.cos(camTheta);
        const rightZ = -Math.sin(camTheta);
        const fwdX = -Math.sin(camTheta);
        const fwdZ = -Math.cos(camTheta);

        const panSpeed = cameraState.current.radius / 520;
        cameraState.current.target.x -= (rightX * dx - fwdX * dy) * panSpeed;
        cameraState.current.target.z -= (rightZ * dx - fwdZ * dy) * panSpeed;

        const maxRange = currentLocation === 'town' ? 12.0 : 5.0;
        cameraState.current.target.x = Math.max(-maxRange, Math.min(maxRange, cameraState.current.target.x));
        cameraState.current.target.z = Math.max(-maxRange, Math.min(maxRange, cameraState.current.target.z));
        cameraState.current.targetPan.copy(cameraState.current.target);
      } else {
        cameraState.current.theta -= dx * 0.007;
        cameraState.current.phi = Math.max(
          0.35,
          Math.min(Math.PI / 2.2, cameraState.current.phi - dy * 0.006)
        );
        cameraState.current.targetTheta = cameraState.current.theta;
        cameraState.current.targetPhi = cameraState.current.phi;
      }
    } else {
      cameraState.current.theta -= dx * 0.008;
      cameraState.current.phi = Math.max(
        0.35,
        Math.min(Math.PI / 2.15, cameraState.current.phi - dy * 0.008)
      );
      cameraState.current.targetTheta = cameraState.current.theta;
      cameraState.current.targetPhi = cameraState.current.phi;
    }

    cameraState.current.prevPointer = { x: e.clientX, y: e.clientY };
    updateCameraTransform();
  };

  const handlePointerUp = () => {
    cameraState.current.isDragging = false;
    cameraState.current.targetTheta = cameraState.current.theta;
    cameraState.current.targetPhi = cameraState.current.phi;
    cameraState.current.targetRadius = cameraState.current.radius;
    cameraState.current.targetPan.copy(cameraState.current.target);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (cameraState.current.hasMovedSignificantly) return;

    const container = containerRef.current;
    const camera = cameraRef.current;
    const scene = sceneRef.current;
    if (!container || !camera || !scene) return;

    if (activePlacementItem && hoverGridPos) {
      const isValid = isPlacementValid(
        hoverGridPos.x,
        hoverGridPos.y,
        currentLocation,
        placedDecorations,
        interiorDecorations,
        movingInstanceId,
        activePlacementItem,
        activePlacementRotation
      );
      if (isValid) {
        onConfirmPlacement(hoverGridPos.x, hoverGridPos.y);
      }
      return;
    }

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    _pointerVec2.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );

    _raycaster.setFromCamera(_pointerVec2, camera);

    const interactiveLayers = (
      currentLocation === 'town'
        ? [
            townPlacedLayerRef.current,
            cafeExteriorLayerRef.current,
            townNpcsLayerRef.current,
            questTargetsLayerRef.current,
            petHomeLayerRef.current,
            petTownLayerRef.current,
          ]
        : [
            interiorPlacedLayerRef.current,
            interiorOliverLayerRef.current,
            interiorCustomerLayerRef.current,
            petInteriorLayerRef.current,
          ]
    ).filter((layer): layer is THREE.Group => layer !== null);

    if (interactiveLayers.length > 0) {
      const intersects = _raycaster.intersectObjects(interactiveLayers, true);
      if (intersects.length > 0) {
        const stopRoot =
          currentLocation === 'town' ? townRootRef.current : interiorRootRef.current;
        for (const hit of intersects) {
          let obj: THREE.Object3D | null = hit.object;
          while (obj && obj !== stopRoot) {
            if (obj.userData?.isTownNpc && obj.userData?.npcId) {
              onInteractNpc?.(obj.userData.npcId);
              return;
            }
            if (obj.userData?.isQuestTarget && obj.userData?.targetId) {
              onInteractQuestTarget?.(obj.userData.targetId);
              return;
            }
            if (obj.userData?.customerId) {
              onSelectCustomer(obj.userData.customerId);
              return;
            }
            if (obj.userData?.isPet || obj.userData?.petId) {
              petAiState.current.state = 'reacting';
              petAiState.current.timer = 1.6;
              if (onPetAffection) {
                onPetAffection();
              } else {
                onSelectPet?.();
              }
              return;
            }
            if (obj.userData?.isPetHome) {
              onSelectPet?.();
              return;
            }
            if (obj.userData?.isCafeBuilding) {
              onEnterCafe();
              return;
            }
            if (obj.userData?.instanceId) {
              onSelectPlacedItem(obj.userData.instanceId);
              return;
            }
            obj = obj.parent;
          }
        }
      }
    }

    onSelectPlacedItem(null);
  };

  const handleZoom = (delta: number) => {
    const minR = activeModeRef.current === 'build' ? 6.0 : (currentLocation === 'town' ? 3.2 : 2.8);
    const maxR =
      activeModeRef.current === 'build'
        ? currentLocation === 'town'
          ? 23.0
          : 12.5
        : currentLocation === 'town'
        ? 9.5
        : 7.5;
    const newR = Math.max(minR, Math.min(maxR, cameraState.current.radius + delta));
    cameraState.current.radius = newR;
    cameraState.current.targetRadius = newR;
    updateCameraTransform();
  };

  const handleRotate45 = () => {
    cameraState.current.targetTheta += Math.PI / 4;
  };

  const handleRotateNeg45 = () => {
    cameraState.current.targetTheta -= Math.PI / 4;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (activePlacementItem) return;
    const deltaZoom = e.deltaY * 0.012;
    const minR = activeModeRef.current === 'build' ? 6.0 : (currentLocation === 'town' ? 3.2 : 2.8);
    const maxR =
      activeModeRef.current === 'build'
        ? currentLocation === 'town'
          ? 23.0
          : 12.5
        : currentLocation === 'town'
        ? 9.5
        : 7.5;
    const newR = Math.max(minR, Math.min(maxR, cameraState.current.radius + deltaZoom));
    cameraState.current.radius = newR;
    cameraState.current.targetRadius = newR;
    updateCameraTransform();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchPinchDist.current = Math.hypot(dx, dy);
      touchMidpoint.current = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchPinchDist.current !== null) {
      // 1. Pinch to zoom
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const currentDist = Math.hypot(dx, dy);
      const pinchDelta = (touchPinchDist.current - currentDist) * 0.04;
      const minR = activeModeRef.current === 'build' ? 6.0 : (currentLocation === 'town' ? 3.2 : 2.8);
      const maxR =
        activeModeRef.current === 'build'
          ? currentLocation === 'town'
            ? 23.0
            : 12.5
          : currentLocation === 'town'
          ? 9.5
          : 7.5;
      const newR = Math.max(minR, Math.min(maxR, cameraState.current.radius + pinchDelta));
      cameraState.current.radius = newR;
      cameraState.current.targetRadius = newR;
      touchPinchDist.current = currentDist;

      // 2. Two-finger pan across the ground in Aerial mode
      if (touchMidpoint.current !== null && activeModeRef.current === 'build') {
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const panDx = midX - touchMidpoint.current.x;
        const panDy = midY - touchMidpoint.current.y;

        const camTheta = cameraState.current.theta;
        const rightX = Math.cos(camTheta);
        const rightZ = -Math.sin(camTheta);
        const fwdX = -Math.sin(camTheta);
        const fwdZ = -Math.cos(camTheta);

        const panSpeed = (cameraState.current.radius / 520);
        cameraState.current.target.x -= (rightX * panDx - fwdX * panDy) * panSpeed;
        cameraState.current.target.z -= (rightZ * panDx - fwdZ * panDy) * panSpeed;

        const maxRange = currentLocation === 'town' ? 12.0 : 5.0;
        cameraState.current.target.x = Math.max(-maxRange, Math.min(maxRange, cameraState.current.target.x));
        cameraState.current.target.z = Math.max(-maxRange, Math.min(maxRange, cameraState.current.target.z));
        cameraState.current.targetPan.copy(cameraState.current.target);

        touchMidpoint.current = { x: midX, y: midY };
      }

      updateCameraTransform();
    }
  };

  const handleTouchEnd = () => {
    touchPinchDist.current = null;
    touchMidpoint.current = null;
  };

  const handleJoystickDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    joystickPointerId.current = e.pointerId;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    joystickOrigin.current = { x: centerX, y: centerY };
    updateJoystickKnobDom(0, 0, true);
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}
  };

  const handleJoystickMove = (e: React.PointerEvent) => {
    if (joystickPointerId.current === null || !joystickOrigin.current) return;
    const dx = e.clientX - joystickOrigin.current.x;
    const dy = e.clientY - joystickOrigin.current.y;
    const maxRadius = 32;
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(maxRadius, dist);
    const angle = Math.atan2(dy, dx);
    const offsetX = Math.cos(angle) * clampedDist;
    const offsetY = Math.sin(angle) * clampedDist;

    updateJoystickKnobDom(offsetX, offsetY, true);
    const isAct = clampedDist > 3;
    joystickVector.current = {
      x: offsetX / maxRadius,
      y: offsetY / maxRadius,
      active: isAct,
    };
    if (isAct && seatedState.current.isSeated) {
      handleStandUp();
    }
  };

  const handleJoystickUp = useCallback(
    (e?: React.PointerEvent | PointerEvent) => {
      joystickPointerId.current = null;
      joystickOrigin.current = null;
      joystickVector.current = { x: 0, y: 0, active: false };
      updateJoystickKnobDom(0, 0, false);
      if (e && 'pointerId' in e) {
        try {
          (e.target as HTMLElement)?.releasePointerCapture(e.pointerId);
        } catch {}
      }
    },
    [updateJoystickKnobDom]
  );

  // Dedicated window-level pointer listener ensures joystick resets smoothly if finger drags offscreen
  useEffect(() => {
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (joystickPointerId.current === null || e.pointerId !== joystickPointerId.current) return;
      if (!joystickOrigin.current) return;
      const dx = e.clientX - joystickOrigin.current.x;
      const dy = e.clientY - joystickOrigin.current.y;
      const maxRadius = 32;
      const dist = Math.hypot(dx, dy);
      const clampedDist = Math.min(maxRadius, dist);
      const angle = Math.atan2(dy, dx);
      const offsetX = Math.cos(angle) * clampedDist;
      const offsetY = Math.sin(angle) * clampedDist;

      updateJoystickKnobDom(offsetX, offsetY, true);
      const isAct = clampedDist > 3;
      joystickVector.current = {
        x: offsetX / maxRadius,
        y: offsetY / maxRadius,
        active: isAct,
      };
      if (isAct && seatedState.current.isSeated) {
        handleStandUp();
      }
    };

    const handleGlobalPointerUp = (e: PointerEvent) => {
      if (joystickPointerId.current === null || e.pointerId !== joystickPointerId.current) return;
      handleJoystickUp(e);
    };

    window.addEventListener('pointermove', handleGlobalPointerMove);
    window.addEventListener('pointerup', handleGlobalPointerUp);
    window.addEventListener('pointercancel', handleGlobalPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
      window.removeEventListener('pointercancel', handleGlobalPointerUp);
    };
  }, [handleJoystickUp, updateJoystickKnobDom, handleStandUp]);

  return (
    <div className="relative w-full h-full min-h-[320px] sm:min-h-[380px] flex-1 select-none rounded-3xl overflow-hidden border border-[#EFE4D6] shadow-[0_4px_20px_rgba(101,91,89,0.04)] bg-[#DDEEE3]">
      {/* Loading state indicator */}
      {loading && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#FFFDF7]">
          <Sparkles className="w-8 h-8 text-[#5E8C61] animate-spin mb-2" />
          <span className="font-display text-xs font-bold text-[#433835]">Entering Cozy Town...</span>
        </div>
      )}

      {/* Main Three.js Canvas DOM Container */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        onClick={handleClick}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Selected Placement Item Preview Card (Top Left) */}
      {activePlacementItem && (
        <div className="absolute top-3 left-3 z-20 pointer-events-none">
          <div className="bg-[#FFFDF7] border-2 border-[#4A3B2C] rounded-2xl p-2.5 shadow-[0_4px_0_0_#2A1F16] flex flex-col gap-2 pointer-events-auto max-w-[270px] animate-fade-in">
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-12 rounded-xl bg-[#F7F2E8] border border-[#D9CDBB] flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                <DecorationCardThumbnail
                  itemId={activePlacementItem.id}
                  variant={activePlacementVariant}
                  alt={activePlacementItem.name}
                  className="w-11 h-11"
                />
              </div>
              <div className="min-w-0 pr-1">
                <div className="text-[9px] font-bold tracking-wider uppercase text-[#8A7156]">
                  {movingInstanceId ? 'Relocating Item' : 'Placing Item'}
                </div>
                <div className="font-display text-xs font-bold text-[#3B2C1E] truncate">
                  {activePlacementItem.name}
                </div>
                <div className="text-[10px] text-[#7A6B58] flex items-center gap-1.5 mt-0.5">
                  <span>{activePlacementItem.width}×{activePlacementItem.height} grid</span>
                  <span>·</span>
                  <span>Rot {activePlacementRotation}°</span>
                </div>
              </div>
            </div>
            {onChangePlacementVariant && (
              <div className="flex items-center gap-1.5 pt-1 border-t border-[#EAE0D0]">
                <span className="text-[10px] font-bold text-[#7A6B58] shrink-0">Finish:</span>
                <div className="flex items-center gap-1">
                  {FURNITURE_VARIANTS.map((v) => {
                    const isActive = (activePlacementVariant || 'default') === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => onChangePlacementVariant(v.id)}
                        title={v.name}
                        className={`w-4 h-4 rounded-full border transition-transform ${
                          isActive ? 'scale-115 ring-2 ring-[#4A3B2C] ring-offset-1' : 'border-[#BDB0A2] hover:scale-105'
                        }`}
                        style={{ backgroundColor: v.swatchHex }}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Collapsible Compact Camera Controls Dock (Top Right) */}
      <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 z-20 select-none">
        {!isCameraDockExpanded ? (
          <button
            type="button"
            onClick={() => setIsCameraDockExpanded(true)}
            className="h-9 px-2.5 sm:px-3 rounded-2xl bg-[#FFFDF7] hover:bg-[#FAF4EB] border border-[#EAE0D0] shadow-sm flex items-center gap-1.5 text-xs font-bold font-display text-[#433835] active:scale-95 transition-all"
            title="Camera controls (tap to open)"
          >
            {activeMode === 'explore' ? (
              <>
                <Footprints className="w-4 h-4 text-[#3D7D54]" />
                <span className="text-[11px] font-bold">Walk</span>
              </>
            ) : (
              <>
                <Compass className="w-4 h-4 text-[#2C5E7A]" />
                <span className="text-[11px] font-bold">Aerial</span>
              </>
            )}
            <ChevronDown className="w-3.5 h-3.5 text-[#8F817E]" />
          </button>
        ) : (
          <div className="bg-[#FFFDF7] border border-[#EAE0D0] rounded-2xl p-1.5 shadow-[0_6px_20px_rgba(101,91,89,0.12)] flex flex-wrap items-center gap-1 max-w-[94vw] animate-in fade-in zoom-in-95 duration-150">
            {/* Walking / Aerial View Mode Switcher */}
            <button
              type="button"
              onClick={() => setCameraMode(activeMode === 'explore' ? 'build' : 'explore')}
              className={`px-2.5 py-1 rounded-xl border flex items-center gap-1 text-[11px] font-bold font-display shadow-2xs transition-transform active:scale-95 min-h-[32px] ${
                activeMode === 'build'
                  ? 'bg-[#E3EFF7] border-[#BCD4E6] text-[#2C5E7A]'
                  : 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B]'
              }`}
              title={activeMode === 'explore' ? 'Switch to Aerial Camera (Overhead & Orbit)' : 'Switch to Walking Camera (Follow Character)'}
            >
              {activeMode === 'explore' ? (
                <>
                  <Footprints className="w-3.5 h-3.5" />
                  <span>Walk</span>
                </>
              ) : (
                <>
                  <Compass className="w-3.5 h-3.5" />
                  <span>Aerial</span>
                </>
              )}
            </button>

            {/* Aerial Drag Mode Toggle Pill (Orbit / Pan) */}
            {activeMode === 'build' && (
              <div className="flex items-center bg-[#FAF4EB] p-0.5 rounded-xl border border-[#EAE0D0]">
                <button
                  type="button"
                  onClick={() => setAerialDragMode('rotate')}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold font-display flex items-center gap-1 transition-all ${
                    aerialDragMode === 'rotate'
                      ? 'bg-[#5E8C61] text-white shadow-2xs'
                      : 'text-[#7A6B58] hover:text-[#433835]'
                  }`}
                  title="1-finger drag rotates the camera angle"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Orbit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAerialDragMode('pan')}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold font-display flex items-center gap-1 transition-all ${
                    aerialDragMode === 'pan'
                      ? 'bg-[#5E8C61] text-white shadow-2xs'
                      : 'text-[#7A6B58] hover:text-[#433835]'
                  }`}
                  title="1-finger drag pans the town"
                >
                  <Move className="w-3 h-3" />
                  <span>Pan</span>
                </button>
              </div>
            )}

            {/* Rotate Left 45° */}
            <button
              type="button"
              onClick={handleRotateNeg45}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#433835] border border-[#EAE0D0] flex items-center justify-center shadow-2xs transition-transform active:scale-95"
              title="Rotate View Left 45°"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Rotate Right 45° */}
            <button
              type="button"
              onClick={handleRotate45}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#433835] border border-[#EAE0D0] flex items-center justify-center shadow-2xs transition-transform active:scale-95"
              title="Rotate View Right 45°"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>

            {/* Zoom In */}
            <button
              type="button"
              onClick={() => handleZoom(-1.8)}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#433835] border border-[#EAE0D0] flex items-center justify-center shadow-2xs transition-transform active:scale-95"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            {/* Zoom Out */}
            <button
              type="button"
              onClick={() => handleZoom(1.8)}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#433835] border border-[#EAE0D0] flex items-center justify-center shadow-2xs transition-transform active:scale-95"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            {/* Reset Camera Angle */}
            <button
              type="button"
              onClick={resetCamera}
              className="px-2 py-1 rounded-xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] hover:text-[#433835] border border-[#EAE0D0] text-[10px] font-bold font-display shadow-2xs transition-transform active:scale-95 flex items-center gap-1 min-h-[30px]"
              title="Reset Camera Preset"
            >
              <Compass className="w-3 h-3 text-[#588B69]" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            {/* Collapse Button */}
            <button
              type="button"
              onClick={() => setIsCameraDockExpanded(false)}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] border border-[#EFC0CD] flex items-center justify-center shadow-2xs transition-transform active:scale-95"
              title="Collapse camera dock"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Dynamic Contextual Hint for Aerial Mode */}
        {isCameraDockExpanded && activeMode === 'build' && !activePlacementItem && (
          <div className="text-[10px] font-display text-[#7A6B58] bg-[#FFFDF7]/95 px-2.5 py-0.5 rounded-xl border border-[#EAE0D0] shadow-2xs flex items-center gap-1.5">
            <span>Drag: {aerialDragMode === 'rotate' ? 'Rotate 360°' : 'Pan Map'}</span>
            <span>·</span>
            <span>2-finger pinch/drag</span>
          </div>
        )}
      </div>

      {/* Active Item Placement Toolbar (Bottom Center) */}
      {activePlacementItem && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 max-w-[95%] bg-[#FFFDF7]/98 border-2 border-[#4A3B2C] rounded-2xl p-2 sm:p-2.5 shadow-[0_6px_0_0_#2A1F16] flex flex-wrap items-center justify-center gap-2">
          {/* Item details & Validity status */}
          <div className="flex items-center gap-2 px-2 min-w-0">
            <div
              className={`w-3 h-3 rounded-full shrink-0 ${
                isCurrentPlacementValid
                  ? 'bg-[#47A33B] shadow-[0_0_8px_#47A33B]'
                  : 'bg-[#E04848] shadow-[0_0_8px_#E04848]'
              }`}
            />
            <div className="text-left min-w-0">
              <div className="font-pixel text-xs font-bold text-[#3B2C1E] truncate">
                {movingInstanceId ? 'Moving: ' : 'Placing: '}
                {activePlacementItem.name}
              </div>
              <div
                className={`text-[10px] font-medium flex items-center gap-1 ${
                  isCurrentPlacementValid ? 'text-[#2D6625]' : 'text-[#A02828]'
                }`}
              >
                {hoverGridPos ? (
                  isCurrentPlacementValid ? (
                    <>
                      <Check className="w-3 h-3 inline text-[#47A33B]" />
                      <span>Valid Spot ({hoverGridPos.x}, {hoverGridPos.y})</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3 inline text-[#E04848]" />
                      <span>{currentPlacementCheck.reason || 'Cannot place here (Blocked)'}</span>
                    </>
                  )
                ) : (
                  <span>Drag over ground to position</span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Rotate Button (Shortcut 'R') */}
            <button
              type="button"
              onClick={onRotatePlacement}
              className="px-2.5 py-1.5 rounded-xl bg-[#EAE2D0] hover:bg-[#DFD4BF] text-[#3B2C1E] border border-[#8A7156] font-pixel text-xs font-bold flex items-center gap-1 shadow-xs transition-transform active:scale-95"
              title="Rotate 90° (or press 'R' key)"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Rotate</span>
              <kbd className="hidden sm:inline text-[9px] px-1 py-0.2 rounded bg-black/10">R</kbd>
            </button>

            {/* Place Button (Shortcut 'Enter') */}
            <button
              type="button"
              onClick={() => {
                if (hoverGridPos && isCurrentPlacementValid) {
                  onConfirmPlacement(hoverGridPos.x, hoverGridPos.y);
                }
              }}
              disabled={!hoverGridPos || !isCurrentPlacementValid}
              className={`px-3 py-1.5 rounded-xl font-pixel text-xs font-bold flex items-center gap-1 transition-all ${
                hoverGridPos && isCurrentPlacementValid
                  ? 'bg-[#5E8C61] hover:bg-[#4E7651] text-white shadow-sm active:translate-y-0.5 cursor-pointer'
                  : 'bg-[#D6CDC2] text-[#8C8074] cursor-not-allowed border border-[#BDB0A2]'
              }`}
              title={
                hoverGridPos && isCurrentPlacementValid
                  ? 'Place item here (or press Enter)'
                  : 'Invalid placement location'
              }
            >
              <Check className="w-3.5 h-3.5" />
              <span>Place</span>
            </button>

            {/* Cancel Button (Shortcut 'Esc') */}
            <button
              type="button"
              onClick={onCancelPlacement}
              className="px-2.5 py-1.5 rounded-xl bg-[#C75A5A] hover:bg-[#A94343] text-white font-pixel text-xs font-bold flex items-center gap-1 shadow-xs transition-transform active:scale-95 cursor-pointer"
              title={movingInstanceId ? 'Cancel move (restores to original spot)' : 'Cancel placement'}
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}

      {/* Selected Placed Object Action Bubble */}
      {selectedInstanceId && !activePlacementItem && (() => {
        const list = currentLocation === 'town' ? placedDecorations : interiorDecorations;
        const selectedPlaced = list.find((d) => d.instanceId === selectedInstanceId);
        const selectedShopItem = selectedPlaced
          ? SHOP_ITEM_MAP.get(selectedPlaced.itemId)
          : undefined;
        const canStore = selectedPlaced && selectedPlaced.itemId !== 'town_sign';

        return (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 max-w-[95%] bg-[#FFFDF7] border-2 border-[#4A3B2C] rounded-2xl p-2.5 shadow-[0_4px_0_0_#2A1F16] flex flex-wrap items-center justify-center gap-2">
            <div className="px-1.5 flex items-center gap-1.5">
              <span className="font-pixel text-xs font-bold text-[#3B2C1E]">
                {selectedShopItem?.name || 'Selected Decoration'}
              </span>
              {selectedPlaced?.relocationNeeded && (
                <span className="px-1.5 py-0.5 rounded-md bg-[#FFF0BD] text-[#8C5D1E] text-[9px] font-bold">
                  Move Suggested
                </span>
              )}
            </div>

            {onRotatePlacedItem && (
              <button
                type="button"
                onClick={() => onRotatePlacedItem(selectedInstanceId)}
                className="px-2.5 py-1.5 rounded-xl bg-[#EAE2D0] hover:bg-[#DFD4BF] text-[#3B2C1E] border border-[#8A7156] font-pixel text-xs font-bold flex items-center gap-1"
                title="Rotate 90° in place"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Rotate</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onMovePlacedItem(selectedInstanceId)}
              className="px-2.5 py-1.5 rounded-xl bg-[#B87D4B] hover:bg-[#9F683B] text-white font-pixel text-xs font-bold flex items-center gap-1"
            >
              <Move className="w-3.5 h-3.5" />
              <span>Move</span>
            </button>

            {canStore && (
              <button
                type="button"
                onClick={() => onStorePlacedItem(selectedInstanceId)}
                className="px-2.5 py-1.5 rounded-xl bg-[#4A6B82] hover:bg-[#385468] text-white font-pixel text-xs font-bold flex items-center gap-1"
              >
                <Archive className="w-3.5 h-3.5" />
                <span>Store</span>
              </button>
            )}

            {onChangePlacedVariant && selectedPlaced && (
              <div className="flex items-center gap-1 pl-1.5 border-l border-[#EAE0D0]">
                {FURNITURE_VARIANTS.map((v) => {
                  const isActive = (selectedPlaced.variant || 'default') === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onChangePlacedVariant(selectedInstanceId, v.id)}
                      title={`Finish: ${v.name}`}
                      className={`w-4 h-4 rounded-full border transition-transform ${
                        isActive ? 'scale-115 ring-2 ring-[#4A3B2C] ring-offset-1' : 'border-[#BDB0A2] hover:scale-105'
                      }`}
                      style={{ backgroundColor: v.swatchHex }}
                    />
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => onSelectPlacedItem(null)}
              className="p-1.5 rounded-xl bg-gray-200 hover:bg-gray-300 text-[#3B2C1E]"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })()}

      {/* Floating Proximity Interaction Action Pill */}
      {activeInteraction && !activePlacementItem && (
        <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              activeInteraction.action();
            }}
            className="group px-4 py-2.5 rounded-2xl bg-[#FFFDF7] hover:bg-[#F5EEDB] text-[#2E2419] border-2 border-[#4A3B2C] shadow-[0_4px_0_0_#2B1F14] flex items-center gap-2.5 font-pixel text-xs sm:text-sm font-bold transition-all active:translate-y-0.5 cursor-pointer animate-pulse"
          >
            <span className="w-6 h-6 rounded-lg bg-[#5E8C61] text-white flex items-center justify-center text-xs font-mono font-bold shadow-xs group-hover:scale-105">
              E
            </span>
            <span>{activeInteraction.label}</span>
          </button>
        </div>
      )}

      {/* Mobile Touch Virtual Joystick */}
      {activeMode === 'explore' && !activePlacementItem && (
        <div
          className="absolute bottom-4 left-4 z-20 w-24 h-24 rounded-full bg-[#FFFDF7]/85 border-2 border-[#4A3B2C]/40 flex items-center justify-center touch-none select-none md:hidden shadow-md"
          onPointerDown={handleJoystickDown}
          onPointerMove={handleJoystickMove}
          onPointerUp={handleJoystickUp}
          onPointerCancel={handleJoystickUp}
        >
          <div
            ref={joystickKnobRef}
            className="w-11 h-11 rounded-full bg-[#5E8C61] border-2 border-[#2F4B31] shadow-md flex items-center justify-center text-white pointer-events-none"
          >
            <Compass className="w-5 h-5 text-white/90" />
          </div>
        </div>
      )}

      {/* Mobile Touch Jump Button */}
      {activeMode === 'explore' && !activePlacementItem && (
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            triggerJump();
          }}
          className="md:hidden absolute bottom-6 right-4 z-20 px-4 py-3 rounded-2xl bg-[#FFFDF7]/90 active:bg-[#DDF0E3] border-2 border-[#5E8C61] text-[#285E3B] font-display text-xs font-bold shadow-md select-none touch-none active:scale-95 transition-transform"
        >
          Jump ↑
        </button>
      )}

      {/* Walk mode desktop control hints */}
      {activeMode === 'explore' && !activePlacementItem && (
        <div className="hidden md:flex absolute bottom-3 left-3 z-10 bg-[#FFFDF7]/95 border border-[#8A7156]/50 px-2.5 py-1 rounded-xl text-[10px] font-pixel text-[#5C4B3A] items-center gap-2 shadow-xs">
          <Footprints className="w-3.5 h-3.5 text-[#5E8C61]" />
          <span>WASD / Arrows to Walk · Space to Jump · E to Interact &amp; Sit · Drag to Orbit View</span>
        </div>
      )}
    </div>
  );
}
