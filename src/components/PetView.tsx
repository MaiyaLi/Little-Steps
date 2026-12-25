/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  PetData,
  PetSpecies,
  PetCareAction,
  PetBreedVariant,
  PetSystemState,
} from '../types/game';
import {
  PET_SPECIES_LIST,
  PET_BREEDS,
  PET_ACCESSORIES,
  PET_HOME_STYLES,
  CARE_ACTIONS,
  DAILY_CARE_GOALS,
  STAGE_THRESHOLDS,
  getPetStage,
  getStageTitle,
} from '../data/petsData';
import { createPetModel, SHARED_MODEL_MATERIALS } from '../3d/proceduralModels';
import { disposeObject3D } from '../3d/dispose';
import {
  detectDefaultGraphicsQuality,
  getGraphicsQualityConfig,
  GraphicsQualityPreset,
} from '../utils/graphicsQuality';
import { playCareSound, playPetSound } from '../utils/audio';
import { CoinIcon } from './PixelSprites';
import {
  Heart,
  Sparkles,
  ShoppingBag,
  Check,
  Edit2,
  Smile,
  ShieldCheck,
  Award,
  ChevronRight,
  RotateCw,
  Gift,
  Star,
  Clock,
  Volume2,
  Dice5,
  X,
  AlertCircle,
} from 'lucide-react';

const SUGGESTED_NAMES: Record<string, string[]> = {
  cat: ['Mochi', 'Clover', 'Matcha', 'Pebble', 'Buttercup', 'Boba', 'Nori', 'Biscuit'],
  dog: ['Sunny', 'Barnaby', 'Pip', 'Copper', 'Waffles', 'Maple', 'Nugget', 'Rusty'],
  rabbit: ['Cotton', 'Clover', 'Bunbun', 'Sprout', 'Daffodil', 'Hops', 'Carrot', 'Snowdrop'],
  hamster: ['Peanut', 'Pip', 'Cheeks', 'Hazel', 'Acorn', 'Button', 'Dumpling'],
  fox: ['Rusty', 'Autumn', 'Jasper', 'Copper', 'Fawn', 'Bramble', 'Fern'],
  bear: ['Honey', 'Grizzly', 'Oatmeal', 'Barley', 'Teddy', 'Cubby', 'Pebble'],
  duck: ['Puddles', 'Quigley', 'Dilly', 'Waddles', 'Plucky', 'Oatmeal'],
  penguin: ['Pippin', 'Tux', 'Waddle', 'Frost', 'Chilly', 'Pip', 'Flipper'],
  deer: ['Bambi', 'Fawn', 'Willow', 'Chestnut', 'Rowan', 'Meadow'],
  red_panda: ['Paprika', 'Roo', 'Cinnamon', 'Rusty', 'Chai', 'Marmalade'],
};

function AdoptPet3DViewer({
  species,
  breedId,
  graphicsQuality,
}: {
  species: PetSpecies;
  breedId: string;
  graphicsQuality?: GraphicsQualityPreset;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const breed = PET_BREEDS.find((b) => b.id === breedId);
  const effectiveQuality = graphicsQuality || detectDefaultGraphicsQuality();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const qConfig = getGraphicsQualityConfig(effectiveQuality);
    const width = container.clientWidth || 280;
    const height = container.clientHeight || 180;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfcf7ec);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.65, 1.6);
    camera.lookAt(0, 0.22, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: qConfig.antialias, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qConfig.secondaryMaxDpr));
    renderer.shadowMap.enabled = qConfig.secondaryShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambLight = new THREE.AmbientLight(0xfffaec, 1.4);
    scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0xfffae0, 1.7);
    dirLight.position.set(2.5, 4.0, 2.0);
    dirLight.castShadow = qConfig.secondaryShadows;
    dirLight.shadow.mapSize.width = qConfig.secondaryShadowSize;
    dirLight.shadow.mapSize.height = qConfig.secondaryShadowSize;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xcdebf9, 0.6);
    rimLight.position.set(-2, 2, -2);
    scene.add(rimLight);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.58, 0.035, 32),
      new THREE.MeshStandardMaterial({ color: 0xeddac2, roughness: 0.85 })
    );
    pedestal.position.y = -0.018;
    pedestal.receiveShadow = qConfig.secondaryShadows;
    scene.add(pedestal);

    const previewPet: PetData = {
      id: 'preview_adopt',
      name: breed?.name || 'Companion',
      species,
      breedId,
      stage: 'baby',
      careXp: 0,
      happiness: 100,
      adoptedAt: new Date().toISOString(),
      lastCareTimestamps: {},
    };

    const petMesh = createPetModel(previewPet);
    petMesh.position.set(0, 0, 0);
    scene.add(petMesh);

    let animId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let isHidden = typeof document !== 'undefined' ? document.hidden : false;

    const renderLoop = (now: number) => {
      if (isHidden) {
        animId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += dt;
      petMesh.rotation.y = elapsed * 0.45;
      petMesh.position.y = Math.sin(elapsed * 2.5) * 0.012;
      renderer.render(scene, camera);
      animId = requestAnimationFrame(renderLoop);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (isHidden && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      } else if (!isHidden && !animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(renderLoop);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    if (!isHidden) {
      animId = requestAnimationFrame(renderLoop);
    } else {
      renderer.render(scene, camera);
    }

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      disposeObject3D(scene, SHARED_MODEL_MATERIALS);
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [species, breedId, breed, effectiveQuality]);

  return (
    <div
      ref={containerRef}
      className="w-full h-40 sm:h-48 md:h-52 rounded-2xl overflow-hidden border border-[#EAE0D0] bg-[#FCF7EC] shadow-xs relative flex items-center justify-center pointer-events-none touch-pan-y select-none"
    />
  );
}

interface PetViewProps {
  petState: PetSystemState;
  gold: number;
  totalQuestsCompleted: number;
  exteriorPhase: number;
  soundEnabled: boolean;
  todayDate?: string;
  graphicsQuality?: GraphicsQualityPreset;
  onAdoptPet: (species: PetSpecies, breedId: string, name: string, costGold: number) => void;
  onSwitchActivePet: (petId: string) => void;
  onRenamePet: (petId: string, newName: string) => void;
  onCareAction?: (petId: string, action: PetCareAction) => void;
  onClaimDailyPetCare?: (action: PetCareAction) => void;
  onPetAffection?: () => void;
  onEquipAccessory: (petId: string, accessoryId: string | undefined) => void;
  onBuyAccessory: (accessoryId: string, cost: number) => void;
  onCustomizeHome: (updates: Partial<PetSystemState['home']>, cost: number) => void;
  onUnlockPetSystem: () => void;
}

type PetSubTab = 'care' | 'adopt' | 'customize' | 'journal';

export function PetView({
  petState,
  gold,
  totalQuestsCompleted,
  exteriorPhase,
  soundEnabled,
  todayDate = new Date().toISOString().split('T')[0],
  graphicsQuality,
  onAdoptPet,
  onSwitchActivePet,
  onRenamePet,
  onCareAction,
  onClaimDailyPetCare,
  onPetAffection,
  onEquipAccessory,
  onBuyAccessory,
  onCustomizeHome,
  onUnlockPetSystem,
}: PetViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<PetSubTab>('care');
  const [selectedSpecies, setSelectedSpecies] = useState<PetSpecies>('cat');
  const [selectedBreedId, setSelectedBreedId] = useState<string>('cat_orange_tabby');
  const [adoptPetName, setAdoptPetName] = useState('');
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameInput, setRenameInput] = useState('');
  const [floatingHeart, setFloatingHeart] = useState<{ id: number; text: string } | null>(null);
  const [confirmAdoptModal, setConfirmAdoptModal] = useState(false);

  const handleRandomName = () => {
    const names = SUGGESTED_NAMES[selectedSpecies] || SUGGESTED_NAMES.cat;
    const picked = names[Math.floor(Math.random() * names.length)];
    setAdoptPetName(picked);
  };

  const activePet = petState.pets.find((p) => p.id === petState.activePetId) || petState.pets[0];

  // 3D Canvas Ref for Interactive Pet Showcase
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const showcaseSceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    petMeshGroup: THREE.Group | null;
    animId: number;
  } | null>(null);

  const effectiveQuality = graphicsQuality || detectDefaultGraphicsQuality();

  // Initialize and update 3D Pet Showcase Viewer
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container || !activePet) return;

    const qConfig = getGraphicsQualityConfig(effectiveQuality);

    // Clean previous renderer if exists
    if (showcaseSceneRef.current) {
      cancelAnimationFrame(showcaseSceneRef.current.animId);
      disposeObject3D(showcaseSceneRef.current.scene, SHARED_MODEL_MATERIALS);
      showcaseSceneRef.current.renderer.dispose();
      if (showcaseSceneRef.current.renderer.domElement.parentNode === container) {
        container.removeChild(showcaseSceneRef.current.renderer.domElement);
      }
      showcaseSceneRef.current = null;
    }

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 240;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfcf7ec);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.7, 1.8);
    camera.lookAt(0, 0.22, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: qConfig.antialias, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qConfig.secondaryMaxDpr));
    renderer.shadowMap.enabled = qConfig.secondaryShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const ambLight = new THREE.AmbientLight(0xfff7ea, 1.4);
    scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0xfffae0, 1.8);
    dirLight.position.set(2.5, 4.0, 2.0);
    dirLight.castShadow = qConfig.secondaryShadows;
    dirLight.shadow.mapSize.width = qConfig.secondaryShadowSize;
    dirLight.shadow.mapSize.height = qConfig.secondaryShadowSize;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xbde8ff, 0.6);
    rimLight.position.set(-2, 2, -2);
    scene.add(rimLight);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.58, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: 0xeddac2, roughness: 0.85 })
    );
    pedestal.position.y = -0.02;
    pedestal.receiveShadow = qConfig.secondaryShadows;
    scene.add(pedestal);

    const petMesh = createPetModel(activePet);
    scene.add(petMesh);

    const tail = petMesh.getObjectByName('pet_tail');
    const head = petMesh.getObjectByName('pet_head');

    let animId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let isHidden = typeof document !== 'undefined' ? document.hidden : false;

    const render = (now: number) => {
      if (isHidden) {
        animId = 0;
        if (showcaseSceneRef.current) showcaseSceneRef.current.animId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += dt;

      petMesh.rotation.y = Math.sin(elapsed * 0.4) * 0.35;
      petMesh.position.y = Math.abs(Math.sin(elapsed * 3.5)) * 0.03;

      if (tail) {
        tail.rotation.z = Math.sin(elapsed * 8.0) * 0.35;
      }
      if (head) {
        head.rotation.y = Math.sin(elapsed * 2.0) * 0.12;
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(render);
      if (showcaseSceneRef.current) showcaseSceneRef.current.animId = animId;
    };

    showcaseSceneRef.current = { renderer, scene, camera, petMeshGroup: petMesh, animId: 0 };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (isHidden && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
        if (showcaseSceneRef.current) showcaseSceneRef.current.animId = 0;
      } else if (!isHidden && !animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(render);
        if (showcaseSceneRef.current) showcaseSceneRef.current.animId = animId;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    if (!isHidden) {
      animId = requestAnimationFrame(render);
      showcaseSceneRef.current.animId = animId;
    } else {
      renderer.render(scene, camera);
    }

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
      disposeObject3D(scene, SHARED_MODEL_MATERIALS);
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      showcaseSceneRef.current = null;
    };
  }, [activePet?.id, activePet?.stage, activePet?.accessoryId, activePet?.breedId, activePet?.careXp, effectiveQuality]);

  // Handle Daily Care Goal claim
  const handleTriggerCare = (action: PetCareAction) => {
    if (!activePet) return;
    const goal = DAILY_CARE_GOALS.find((g) => g.action === action);
    if (!goal) return;

    playCareSound(action, soundEnabled);
    if (onClaimDailyPetCare) {
      onClaimDailyPetCare(action);
    } else if (onCareAction) {
      onCareAction(activePet.id, action);
    }

    setFloatingHeart({
      id: Date.now(),
      text: `+${goal.rewardGold} Gold · +${goal.careXp} XP ${goal.emoji}`,
    });
    setTimeout(() => setFloatingHeart(null), 1800);
  };

  // Pure affection petting (0 Gold, 0 XP, gentle interaction)
  const handleAffectionPetting = () => {
    if (!activePet) return;
    playPetSound(soundEnabled);
    onPetAffection?.();
    setFloatingHeart({
      id: Date.now(),
      text: `Warm Cuddle 💕`,
    });
    setTimeout(() => setFloatingHeart(null), 1800);
  };

  // Pre-unlock Milestone calculations
  const questThreshold = 3;
  const progressRatio = Math.min(1, totalQuestsCompleted / questThreshold);
  const isMilestoneMet = totalQuestsCompleted >= questThreshold || exteriorPhase >= 2;

  // Unlocked screen: if player has unlocked system but no pet yet, default to adopt tab
  useEffect(() => {
    if (petState.unlocked && petState.pets.length === 0) {
      setActiveSubTab('adopt');
    }
  }, [petState.unlocked, petState.pets.length]);

  // PRE-UNLOCK SCREEN
  if (!petState.unlocked) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 select-none pb-12">
        {/* Hero Banner */}
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 shadow-[0_4px_16px_rgba(101,91,89,0.04)] relative overflow-hidden">
          <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-6 w-48 h-48 bg-[#F7DDE5] rounded-full blur-2xl opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#F7DDE5] border border-[#F2C1CE] text-[#8F3E57] text-xs font-bold font-display">
              <Heart className="w-3.5 h-3.5 fill-[#F2A2B5] text-[#F2A2B5]" />
              <span>Unlockable Companion Milestone</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#433835] leading-tight">
              A Cozy Companion Awaits You!
            </h1>

            <p className="text-sm sm:text-base text-[#7A6B58] leading-relaxed">
              Complete small, mindful tasks in real life to welcome your first animal companion into
              Little Steps. Once unlocked, you can choose from cats, puppies, bunnies, hamsters,
              foxes, bear cubs, and ducklings!
            </p>

            {/* Milestone Progress Bar */}
            <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold font-display text-[#433835]">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#F5C75A]" />
                  <span>Adoption Milestone Progress</span>
                </span>
                <span className="text-[#7E570C]">
                  {Math.min(questThreshold, totalQuestsCompleted)} / {questThreshold} Quests
                </span>
              </div>

              <div className="w-full h-3 bg-[#EAE0D0] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-[#7EBA94] transition-all duration-500 rounded-full"
                  style={{ width: `${Math.round(progressRatio * 100)}%` }}
                />
              </div>

              <div className="text-[11px] text-[#8F817E] flex items-center justify-between">
                <span>Complete {Math.max(0, questThreshold - totalQuestsCompleted)} more daily steps</span>
                {isMilestoneMet ? (
                  <span className="text-[#285E3B] font-bold">✓ Milestone Achieved!</span>
                ) : (
                  <span>or reach Café Phase 2</span>
                )}
              </div>
            </div>

            {/* Instant Unlock Button */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onUnlockPetSystem}
                className="px-6 py-3 bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] border border-[#EFC0CD] font-display font-bold text-sm rounded-2xl shadow-xs transition-all active:scale-95 flex items-center gap-2 min-h-[44px]"
              >
                <Heart className="w-4 h-4 fill-[#F2A2B5] text-[#F2A2B5]" />
                <span>
                  {isMilestoneMet ? 'Welcome Your Companion Now!' : 'Start Companion Adoption'}
                </span>
              </button>
              <span className="text-xs text-[#8F817E] font-medium">
                100% Free · No real-money purchases
              </span>
            </div>
          </div>
        </div>

        {/* Companion Species Preview Showcase */}
        <div className="space-y-3.5">
          <h2 className="font-display text-base font-bold text-[#433835] flex items-center gap-2">
            <Smile className="w-4 h-4 text-[#7A6B58]" />
            <span>Meet the Town Animal Companions</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {PET_SPECIES_LIST.map((spec) => (
              <div
                key={spec.species}
                className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-4 space-y-2 shadow-xs hover:border-[#D4C3EF] transition-all"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#FAF4EB] border border-[#EAE0D0] flex items-center justify-center text-xl shadow-xs">
                  {spec.emoji}
                </div>
                <div className="font-display font-bold text-sm text-[#433835]">{spec.label}</div>
                <p className="text-xs text-[#7A6B58] leading-snug">{spec.description}</p>
                <div className="text-[10px] font-display text-[#8F817E] bg-[#FAF4EB] px-2.5 py-0.5 rounded-lg inline-block">
                  Voice: {spec.soundName}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // UNLOCKED SCREEN: Active Pet or First Adoption
  return (
    <div className="max-w-4xl mx-auto space-y-3.5 sm:space-y-5 select-none touch-pan-y pb-20 sm:pb-12 min-h-0">
      {/* Top Header Card with 3D Showcase & Pet Profile (Only shown on Care and Wardrobe) */}
      {activePet && activeSubTab !== 'adopt' ? (
        <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-6 shadow-[0_4px_16px_rgba(101,91,89,0.04)] relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
            {/* 3D Showcase Canvas Area */}
            <div className="md:col-span-5 relative">
              <div className="relative w-full h-44 sm:h-56 bg-[#FAF4EB] rounded-2xl border border-[#EAE0D0] overflow-hidden flex items-center justify-center">
                <div ref={canvasContainerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

                {/* Floating Heart reaction effect */}
                {floatingHeart && (
                  <div className="absolute top-3 left-1/2 transform -translate-x-1/2 bg-[#F7DDE5] text-[#8F3E57] border border-[#EFC0CD] px-3 py-0.5 rounded-2xl text-xs font-display font-bold shadow-xs animate-bounce z-10">
                    {floatingHeart.text}
                  </div>
                )}

                {/* Quick Pet Me Button */}
                <button
                  onClick={handleAffectionPetting}
                  className="absolute bottom-2.5 right-2.5 px-3 py-1.5 bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] border border-[#F2C1CE] rounded-xl text-xs font-display font-bold text-[#8F3E57] shadow-xs flex items-center gap-1.5 transition-all active:scale-95 min-h-[36px] z-10"
                  title="Pet and cuddle"
                >
                  <Heart className="w-3.5 h-3.5 fill-[#F2A2B5] text-[#F2A2B5]" />
                  <span>Pet Me</span>
                </button>

                <div className="absolute top-2.5 left-2.5 text-[10px] font-display font-medium bg-[#433835]/85 text-white px-2.5 py-0.5 rounded-lg z-10">
                  3D Companion
                </div>
              </div>
            </div>

            {/* Pet Info & Care XP Progress */}
            <div className="md:col-span-7 space-y-2.5 sm:space-y-3.5">
              <div className="flex items-start justify-between gap-2.5">
                <div>
                  <div className="flex items-center gap-2">
                    {isRenaming ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={renameInput}
                          onChange={(e) => setRenameInput(e.target.value)}
                          maxLength={16}
                          placeholder="Pet name..."
                          className="px-2.5 py-1 text-sm font-bold font-display border border-[#EAE0D0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#F7DDE5]"
                        />
                        <button
                          onClick={() => {
                            if (renameInput.trim()) {
                              onRenamePet(activePet.id, renameInput.trim());
                            }
                            setIsRenaming(false);
                          }}
                          className="p-1.5 bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] rounded-xl hover:bg-[#CFEBD7]"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <h1 className="font-display text-lg sm:text-2xl font-bold text-[#433835]">
                          {activePet.name}
                        </h1>
                        <button
                          onClick={() => {
                            setRenameInput(activePet.name);
                            setIsRenaming(true);
                          }}
                          className="text-[#8F817E] hover:text-[#433835] p-1"
                          title="Rename Pet"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="text-xs text-[#7A6B58] font-medium mt-0.5">
                    {getStageTitle(activePet.species, activePet.stage)} ·{' '}
                    {PET_BREEDS.find((b) => b.id === activePet.breedId)?.breedLabel || 'Purebred'}
                  </div>
                </div>

                {/* Growth Stage Badge */}
                <div className="px-2.5 sm:px-3 py-1 rounded-xl bg-[#DDF0E3] border border-[#BEDDC7] text-[#285E3B] text-xs font-display font-bold shrink-0 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#3D7D54]" />
                  <span className="capitalize">{activePet.stage}</span>
                </div>
              </div>

              {/* Care XP Progress Bar */}
              <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-2.5 sm:p-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-display font-bold text-[#433835]">
                  <span className="flex items-center gap-1.5 text-[#7E570C]">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5C75A]" />
                    <span>Care Experience</span>
                  </span>
                  <span className="text-[#8F817E] text-[11px]">
                    {activePet.stage === 'baby'
                      ? `${activePet.careXp} / ${STAGE_THRESHOLDS.babyMax} XP`
                      : activePet.stage === 'young'
                      ? `${activePet.careXp} / ${STAGE_THRESHOLDS.youngMax} XP`
                      : `${activePet.careXp} XP`}
                  </span>
                </div>

                <div className="w-full h-2 sm:h-2.5 bg-[#EAE0D0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#EAA068] transition-all duration-300 rounded-full"
                    style={{
                      width: `${
                        activePet.stage === 'baby'
                          ? Math.min(100, Math.round((activePet.careXp / STAGE_THRESHOLDS.babyMax) * 100))
                          : activePet.stage === 'young'
                          ? Math.min(
                              100,
                              Math.round(
                                ((activePet.careXp - STAGE_THRESHOLDS.babyMax) /
                                  (STAGE_THRESHOLDS.youngMax - STAGE_THRESHOLDS.babyMax)) *
                                  100
                              )
                            )
                          : 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Happiness Meter & Companion Perk */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5 text-xs">
                <div className="flex items-center gap-1.5 text-[#8F3E57] font-display font-bold">
                  <Heart className="w-3.5 h-3.5 fill-[#F2A2B5] text-[#F2A2B5]" />
                  <span>Happiness: {activePet.happiness}%</span>
                </div>
                <div className="text-[10px] sm:text-[11px] text-[#285E3B] font-medium bg-[#DDF0E3] px-2.5 py-0.5 rounded-lg border border-[#BEDDC7]">
                  {activePet.stage === 'adult'
                    ? '✨ Perk: +2 Bonus Gold'
                    : activePet.stage === 'young'
                    ? '🌿 Perk: +1 Bonus Gold'
                    : '🌱 Baby: Loving Companion'}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Sub Navigation Tabs */}
      <div className="flex items-center gap-1 bg-[#FAF4EB] p-1 sm:p-1.5 rounded-2xl border border-[#EAE0D0] overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveSubTab('care')}
          className={`flex-1 min-w-[76px] sm:min-w-[100px] py-2 px-2 sm:px-3 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[40px] whitespace-nowrap ${
            activeSubTab === 'care'
              ? 'bg-[#FFFFFF] text-[#433835] border border-[#EAE0D0] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF]/50'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Care</span>
        </button>

        <button
          onClick={() => setActiveSubTab('adopt')}
          className={`flex-1 min-w-[76px] sm:min-w-[100px] py-2 px-2 sm:px-3 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[40px] whitespace-nowrap ${
            activeSubTab === 'adopt'
              ? 'bg-[#FFFFFF] text-[#433835] border border-[#EAE0D0] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF]/50'
          }`}
        >
          <Smile className="w-3.5 h-3.5" />
          <span>Adopt</span>
          {petState.pets.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-[#FFF0BD] text-[#7E570C] text-[10px] font-bold">
              {petState.pets.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSubTab('customize')}
          className={`flex-1 min-w-[76px] sm:min-w-[100px] py-2 px-2 sm:px-3 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[40px] whitespace-nowrap ${
            activeSubTab === 'customize'
              ? 'bg-[#FFFFFF] text-[#433835] border border-[#EAE0D0] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF]/50'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Wardrobe</span>
        </button>

        <button
          onClick={() => setActiveSubTab('journal')}
          className={`flex-1 min-w-[76px] sm:min-w-[100px] py-2 px-2 sm:px-3 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all min-h-[40px] whitespace-nowrap ${
            activeSubTab === 'journal'
              ? 'bg-[#FFFFFF] text-[#433835] border border-[#EAE0D0] shadow-xs'
              : 'text-[#8F817E] hover:text-[#433835] hover:bg-[#FFFFFF]/50'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Journal</span>
        </button>
      </div>

      {/* SUB-TAB 1: CARE & BOND */}
      {activeSubTab === 'care' && (
        !activePet ? (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 text-center space-y-3.5 shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-[#FAF4EB] border border-[#EAE0D0] flex items-center justify-center text-3xl shadow-xs">
              🐾
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#433835]">
              No Animal Companion Yet
            </h3>
            <p className="text-xs sm:text-sm text-[#7A6B58] max-w-md mx-auto leading-relaxed">
              Adopt your very first animal companion for free! Once they arrive in your cozy town, you can cuddle, feed, groom, and play with them here to earn daily Gold and Care XP.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setActiveSubTab('adopt')}
                className="px-5 py-2.5 bg-[#5E8C61] hover:bg-[#4E7651] text-white font-display font-bold text-xs sm:text-sm rounded-2xl shadow-xs transition-all active:scale-95 inline-flex items-center gap-2 min-h-[44px]"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Adopt Your First Companion (Free)</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-display text-sm sm:text-base font-bold text-[#433835] flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#F2A2B5]" />
                  <span>Daily Pet Care Routine</span>
                </h2>
                <span className="text-[11px] sm:text-xs text-[#8F817E]">
                  Earn Gold & Care XP once each calendar day · No decay or punishment
                </span>
              </div>
              <button
                onClick={handleAffectionPetting}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#F7DDE5] hover:bg-[#F2C8D4] text-[#8F3E57] font-display text-xs font-bold rounded-2xl border border-[#EFC0CD] shadow-xs flex items-center gap-1.5 transition-all active:scale-95 min-h-[40px]"
              >
                <Heart className="w-3.5 h-3.5 fill-[#F2A2B5] text-[#F2A2B5]" />
                <span>Give Cuddle</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
              {DAILY_CARE_GOALS.map((goal, idx) => {
                const claimKey = `${todayDate}_${goal.action}`;
                const isClaimed = Boolean(petState.dailyCareClaimed?.[claimKey]);
                const isLastOdd = idx === DAILY_CARE_GOALS.length - 1 && DAILY_CARE_GOALS.length % 2 === 1;

                return (
                  <div
                    key={goal.id}
                    className={`border rounded-3xl p-3 sm:p-4 space-y-2 sm:space-y-3 flex flex-col justify-between transition-all ${
                      isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      isClaimed
                        ? 'bg-[#F4FAF5] border-[#BEDDC7]'
                        : 'bg-[#FFFFFF] border-[#EFE4D6] shadow-[0_2px_10px_rgba(101,91,89,0.03)] hover:shadow-sm'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xl sm:text-2xl">{goal.emoji}</span>
                        <span className="text-[10px] sm:text-[11px] font-display font-bold text-[#7E570C] bg-[#FFF0BD]/80 border border-[#F5DE88] px-1.5 py-0.5 rounded-lg flex items-center gap-1">
                          <CoinIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          <span>+{goal.rewardGold}</span>
                          <span className="text-[#285E3B]">+{goal.careXp}XP</span>
                        </span>
                      </div>

                      <div className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                        {goal.title}
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#7A6B58] leading-snug line-clamp-2">{goal.description}</p>
                    </div>

                    {isClaimed ? (
                      <div className="w-full py-2 px-2.5 bg-[#DDF0E3] text-[#285E3B] font-display font-bold text-xs rounded-2xl flex items-center justify-center gap-1.5 border border-[#BEDDC7] min-h-[44px]">
                        <Check className="w-4 h-4" />
                        <span>Done Today</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleTriggerCare(goal.action)}
                        className="w-full py-2 px-2.5 bg-[#DDF0E3] hover:bg-[#CFEBD7] active:bg-[#C2E4CC] text-[#285E3B] border border-[#BEDDC7] font-display font-bold text-xs rounded-2xl shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 min-h-[44px]"
                      >
                        <Heart className="w-3.5 h-3.5 fill-[#285E3B]" />
                        <span>{goal.label}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Gentle Philosophy Banner */}
            <div className="bg-[#FAF4EB] border border-[#EAE0D0] rounded-2xl p-3 sm:p-4 text-xs text-[#7A6B58] flex items-center gap-2.5 sm:gap-3">
              <ShieldCheck className="w-4 h-4 text-[#3D7D54] shrink-0" />
              <span className="leading-relaxed">
                Little Steps values your well-being. Your pet companions never fall sick or hungry, and
                never lose progress if you are away. Return whenever you're ready!
              </span>
            </div>
          </div>
        )
      )}

      {/* SUB-TAB 2: ADOPT / SANCTUARY */}
      {activeSubTab === 'adopt' && (
        <div className="space-y-5 w-full max-w-full pb-8">
          {/* 1. Header Banner & Gold Balance */}
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xl">🏡</span>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#433835]">
                  Animal Sanctuary · Adopt a Companion
                </h2>
              </div>
              <p className="text-xs text-[#7A6B58] leading-relaxed max-w-lg">
                {petState.pets.length === 0
                  ? 'Welcome your very first companion to Little Steps for free! Pets bring warmth, joy, and daily companionship with no pressure or decay.'
                  : 'Welcome an additional animal friend into your village for 30 Gold. Switch active companions anytime!'}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
              <div className="flex items-center gap-1.5 bg-[#FFF0BD]/90 border border-[#F5DE88] px-3 py-1.5 rounded-2xl text-xs font-bold font-display text-[#7E570C] shadow-2xs">
                <CoinIcon className="w-4 h-4" />
                <span>{gold} Gold</span>
              </div>
              <div className="px-2.5 py-1.5 rounded-2xl bg-[#DDF0E3] border border-[#BEDDC7] text-[#285E3B] text-xs font-bold font-display">
                {petState.pets.length === 0 ? 'First Pet: FREE' : 'Cost: 30 Gold'}
              </div>
            </div>
          </div>

          {/* 2. Existing Adopted Companions (if player already has pets) */}
          {petState.pets.length > 0 && (
            <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-3.5 sm:p-4 space-y-2.5 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xs sm:text-sm font-bold text-[#433835] flex items-center gap-1.5">
                  <Smile className="w-3.5 h-3.5 text-[#588B69]" />
                  <span>Your Village Companions ({petState.pets.length})</span>
                </h3>
                <span className="text-[11px] text-[#8F817E]">Tap to make active</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {petState.pets.map((pet) => {
                  const isActive = pet.id === petState.activePetId;
                  const breed = PET_BREEDS.find((b) => b.id === pet.breedId);

                  return (
                    <div
                      key={pet.id}
                      className={`p-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2.5 ${
                        isActive
                          ? 'bg-[#FAF4EB] border-[#BEDDC7] shadow-2xs'
                          : 'bg-[#FFFDF7] border-[#EAE0D0] hover:border-[#D4C3EF]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-9 h-9 rounded-xl border flex items-center justify-center text-base shrink-0 shadow-2xs"
                          style={{
                            backgroundColor: breed?.baseColor || '#E68A40',
                            borderColor: breed?.secondaryColor || '#FFFFFF',
                          }}
                        >
                          {PET_SPECIES_LIST.find((s) => s.species === pet.species)?.emoji || '🐾'}
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-xs font-bold text-[#433835] truncate">
                            {pet.name}
                          </div>
                          <div className="text-[10px] text-[#7A6B58] capitalize truncate">
                            {pet.stage} · {breed?.breedLabel || pet.species}
                          </div>
                        </div>
                      </div>

                      {isActive ? (
                        <span className="px-2 py-0.5 rounded-lg bg-[#5E8C61] text-white text-[10px] font-display font-bold shrink-0">
                          Active
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSwitchActivePet(pet.id)}
                          className="px-2.5 py-1 bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#433835] text-[10px] font-display font-bold rounded-xl shrink-0 transition-transform active:scale-95 min-h-[32px]"
                        >
                          Switch
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Species Selector Pills (natural wrap, no horizontal scrolling barrier) */}
          <div className="space-y-2">
            <label className="text-xs font-display font-bold text-[#7A6B58] uppercase tracking-wider block">
              1. Choose Animal Species
            </label>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {PET_SPECIES_LIST.map((spec) => {
                const isSelected = selectedSpecies === spec.species;
                return (
                  <button
                    key={spec.species}
                    type="button"
                    onClick={() => {
                      setSelectedSpecies(spec.species);
                      const firstBreed = PET_BREEDS.find((b) => b.species === spec.species);
                      if (firstBreed) setSelectedBreedId(firstBreed.id);
                    }}
                    className={`px-3 py-2 rounded-2xl text-xs font-display font-bold flex items-center gap-1.5 transition-all min-h-[40px] ${
                      isSelected
                        ? 'bg-[#5E8C61] text-white shadow-xs scale-102'
                        : 'bg-[#FFFFFF] text-[#433835] hover:bg-[#FAF4EB] border border-[#EAE0D0]'
                    }`}
                  >
                    <span className="text-sm">{spec.emoji}</span>
                    <span>{spec.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Live 3D Interactive Preview (touch-pan-y, vertical swipes pass through to page scroll) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-display font-bold text-[#7A6B58] uppercase tracking-wider">
                2. Live 3D Preview
              </label>
              <span className="text-[11px] text-[#8F817E]">✨ Gently rotating baby companion</span>
            </div>

            <div className="relative w-full rounded-3xl overflow-hidden border border-[#EAE0D0] bg-[#FCF7EC] shadow-xs">
              <AdoptPet3DViewer species={selectedSpecies} breedId={selectedBreedId} graphicsQuality={effectiveQuality} />
              <div className="absolute bottom-3 left-3 z-10 bg-[#FFFFFF]/95 border border-[#EAE0D0] px-3 py-1 rounded-xl text-xs font-display font-bold text-[#433835] shadow-2xs flex items-center gap-1.5">
                <span>{PET_SPECIES_LIST.find((s) => s.species === selectedSpecies)?.emoji}</span>
                <span>{PET_BREEDS.find((b) => b.id === selectedBreedId)?.breedLabel}</span>
                <span className="text-[#8F817E] text-[11px]">· Baby</span>
              </div>
            </div>
          </div>

          {/* 5. Coat & Pattern Selection Grid */}
          <div className="space-y-2">
            <label className="text-xs font-display font-bold text-[#7A6B58] uppercase tracking-wider block">
              3. Select Breed & Coat Pattern
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {PET_BREEDS.filter((b) => b.species === selectedSpecies).map((breed) => {
                const isSelected = selectedBreedId === breed.id;

                return (
                  <button
                    key={breed.id}
                    type="button"
                    onClick={() => setSelectedBreedId(breed.id)}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-start gap-3 min-h-[58px] ${
                      isSelected
                        ? 'border-[#5E8C61] bg-[#F4FAF5] shadow-2xs ring-1 ring-[#5E8C61]'
                        : 'border-[#EAE0D0] bg-[#FFFFFF] hover:border-[#D4C3EF]'
                    }`}
                  >
                    <div className="flex items-center shrink-0 mt-0.5">
                      <div
                        className="w-5 h-5 rounded-full border border-black/15 shadow-2xs"
                        style={{ backgroundColor: breed.baseColor }}
                      />
                      {breed.secondaryColor && (
                        <div
                          className="w-5 h-5 rounded-full border border-black/15 shadow-2xs -ml-1.5"
                          style={{ backgroundColor: breed.secondaryColor }}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-bold text-[#433835] truncate">
                          {breed.breedLabel}
                        </span>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-[#5E8C61] text-white flex items-center justify-center shrink-0 ml-1">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] text-[#7A6B58] line-clamp-1 mt-0.5">{breed.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Name Your Companion & Final Adoption Action */}
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-4 sm:p-5 space-y-4 shadow-xs">
            <label className="text-xs font-display font-bold text-[#7A6B58] uppercase tracking-wider block">
              4. Name Your Companion
            </label>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={adoptPetName}
                  onChange={(e) => setAdoptPetName(e.target.value)}
                  maxLength={16}
                  placeholder={
                    PET_BREEDS.find((b) => b.id === selectedBreedId)?.name || 'E.g. Clover'
                  }
                  className="px-3.5 py-2.5 text-sm font-bold font-display border border-[#EAE0D0] rounded-2xl bg-white flex-1 min-w-0 focus:border-[#5E8C61] focus:outline-none min-h-[44px]"
                />
                <button
                  type="button"
                  onClick={handleRandomName}
                  className="p-2.5 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] text-[#7A6B58] hover:text-[#433835] transition-colors shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center active:scale-95"
                  title="Pick a cute random name"
                >
                  <Dice5 className="w-5 h-5 text-[#8F5A3B]" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const cost = petState.pets.length === 0 ? 0 : 30;
                  if (cost > 0 && gold < cost) return;
                  setConfirmAdoptModal(true);
                }}
                disabled={petState.pets.length > 0 && gold < 30}
                className={`px-6 py-3 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xs shrink-0 min-h-[48px] ${
                  petState.pets.length > 0 && gold < 30
                    ? 'bg-[#EAE0D0] text-[#8F817E] cursor-not-allowed border border-[#D8C7B2]'
                    : 'bg-[#5E8C61] hover:bg-[#4E7651] text-white cursor-pointer'
                }`}
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>
                  {petState.pets.length === 0 ? 'Adopt for Free' : 'Adopt Companion (30 Gold)'}
                </span>
              </button>
            </div>

            {/* Low Gold Helper Warning */}
            {petState.pets.length > 0 && gold < 30 && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#FFF0BD]/60 border border-[#F5DE88] text-xs text-[#7E570C]">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#E6A020]" />
                <span>
                  You currently have {gold} Gold. You need 30 Gold to adopt an additional pet. Complete daily tasks or serve café guests to earn Gold!
                </span>
              </div>
            )}
          </div>

          {/* 7. Adoption Confirmation Dialog Modal */}
          {confirmAdoptModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
              <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-5 max-w-sm w-full shadow-[0_12px_32px_rgba(101,91,89,0.18)] space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-2 border-b border-[#EAE0D0]">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🐾</span>
                    <h3 className="font-display text-sm font-bold text-[#433835]">
                      Welcome New Companion
                    </h3>
                  </div>
                  <button
                    onClick={() => setConfirmAdoptModal(false)}
                    className="p-1 rounded-lg hover:bg-gray-100 text-[#8F817E]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3.5 bg-[#FAF4EB] rounded-2xl border border-[#EAE0D0] space-y-1.5 text-center">
                  <div className="text-3xl mb-1">
                    {PET_SPECIES_LIST.find((s) => s.species === selectedSpecies)?.emoji}
                  </div>
                  <div className="font-display text-base font-bold text-[#433835]">
                    {adoptPetName.trim() || PET_BREEDS.find((b) => b.id === selectedBreedId)?.name || 'Little Pal'}
                  </div>
                  <div className="text-xs text-[#7A6B58]">
                    {PET_BREEDS.find((b) => b.id === selectedBreedId)?.breedLabel} ({selectedSpecies})
                  </div>
                  <div className="text-xs font-bold text-[#7E570C] pt-1">
                    Adoption Fee: {petState.pets.length === 0 ? 'FREE' : '30 Gold'}
                  </div>
                </div>

                <p className="text-xs text-[#7A6B58] text-center leading-relaxed">
                  Would you like to welcome this loving friend into your peaceful village?
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setConfirmAdoptModal(false)}
                    className="flex-1 py-2.5 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] border border-[#EAE0D0] font-display text-xs font-bold text-[#433835] transition-all min-h-[44px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const defaultName =
                        PET_BREEDS.find((b) => b.id === selectedBreedId)?.name || 'Little Pal';
                      const finalName = adoptPetName.trim() || defaultName;
                      const cost = petState.pets.length === 0 ? 0 : 30;

                      onAdoptPet(selectedSpecies, selectedBreedId, finalName, cost);
                      setAdoptPetName('');
                      setConfirmAdoptModal(false);
                      setActiveSubTab('care');
                    }}
                    className="flex-1 py-2.5 rounded-2xl bg-[#5E8C61] hover:bg-[#4E7651] text-white font-display text-xs font-bold shadow-xs transition-all active:scale-95 min-h-[44px]"
                  >
                    Adopt Friend!
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: CUSTOMIZE / WARDROBE & HOME */}
      {activeSubTab === 'customize' && (
        !activePet ? (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 text-center space-y-3.5 shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-[#FFF0BD] border border-[#F5DE88] flex items-center justify-center text-3xl shadow-xs">
              🎀
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#433835]">
              Wardrobe & Home Customizer
            </h3>
            <p className="text-xs sm:text-sm text-[#7A6B58] max-w-md mx-auto leading-relaxed">
              Dress up your companion in cute hats, bows, collars, and customize their town resting station once adopted!
            </p>
            <div className="pt-2">
              <button
                onClick={() => setActiveSubTab('adopt')}
                className="px-5 py-2.5 bg-[#5E8C61] hover:bg-[#4E7651] text-white font-display font-bold text-xs sm:text-sm rounded-2xl shadow-xs transition-all active:scale-95 inline-flex items-center gap-2 min-h-[44px]"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Adopt a Companion First</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
          {/* Section 1: Accessories Wardrobe */}
          <div className="bg-[#FFFDF7] border-2 border-[#4A3B2C] rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-pixel text-base font-bold text-[#2A1F16] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#CFA12D]" />
                  <span>Pet Accessories Wardrobe</span>
                </h3>
                <p className="text-xs text-[#7A6B58]">
                  Equip 3D accessories to give your companion a delightful personal flair!
                </p>
              </div>

              {activePet?.accessoryId && (
                <button
                  onClick={() => onEquipAccessory(activePet.id, undefined)}
                  className="px-2.5 py-1 text-xs font-pixel text-[#B33951] hover:bg-[#FBE8EC] rounded-lg border border-[#F2A7B5]"
                >
                  Unequip
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {PET_ACCESSORIES.map((acc) => {
                const isOwned = petState.unlockedAccessories.includes(acc.id);
                const isEquipped = activePet?.accessoryId === acc.id;

                return (
                  <div
                    key={acc.id}
                    className={`p-3.5 rounded-xl border-2 space-y-2 flex flex-col justify-between ${
                      isEquipped
                        ? 'border-[#5E8C61] bg-[#F2F8F0]'
                        : isOwned
                        ? 'border-[#D9CDBB] bg-white'
                        : 'border-[#DECDB8] bg-[#FAF6EE]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-pixel text-xs font-bold text-[#2A1F16]">
                          {acc.name}
                        </span>
                        <div
                          className="w-4 h-4 rounded-full border border-black/20"
                          style={{ backgroundColor: acc.colorHex }}
                        />
                      </div>
                      <p className="text-[11px] text-[#6B5A49] leading-snug">{acc.description}</p>
                    </div>

                    <div className="pt-2">
                      {isEquipped ? (
                        <div className="w-full py-1.5 text-center text-xs font-pixel font-bold text-[#388E3C] bg-[#E0F2E0] rounded-lg">
                          Equipped ✓
                        </div>
                      ) : isOwned ? (
                        <button
                          onClick={() => {
                            if (activePet) onEquipAccessory(activePet.id, acc.id);
                          }}
                          className="w-full py-1.5 bg-[#4A3B2C] hover:bg-[#33271B] text-white text-xs font-pixel font-bold rounded-lg shadow-xs"
                        >
                          Wear
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={gold < acc.costGold}
                          onClick={() => {
                            if (gold >= acc.costGold) {
                              onBuyAccessory(acc.id, acc.costGold);
                            }
                          }}
                          className={`w-full py-1.5 text-xs font-pixel font-bold rounded-lg shadow-xs flex items-center justify-center gap-1 transition-all ${
                            gold < acc.costGold
                              ? 'bg-[#D6CDC2] text-[#8C8074] cursor-not-allowed border border-[#BDB0A2]'
                              : 'bg-[#CFA12D] hover:bg-[#B3871B] text-white cursor-pointer active:scale-95'
                          }`}
                          title={gold < acc.costGold ? `Need ${acc.costGold} Gold (Have ${gold})` : `Buy for ${acc.costGold} Gold`}
                        >
                          <CoinIcon className="w-3.5 h-3.5" />
                          <span>Buy ({acc.costGold} Gold)</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Cozy Pet Home Customization */}
          <div className="bg-[#FFFDF7] border-2 border-[#4A3B2C] rounded-2xl p-5 space-y-4 shadow-sm">
            <div>
              <h3 className="font-pixel text-base font-bold text-[#2A1F16] flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-[#8B5A2B]" />
                <span>Pet Home Station in Town</span>
              </h3>
              <p className="text-xs text-[#7A6B58]">
                Customize your companion's 3D resting house, bowls, and favorite toys in the town!
              </p>
            </div>

            {/* Bed Style */}
            <div className="space-y-2">
              <label className="text-xs font-pixel font-bold text-[#4A3B2C]">Bed Architecture:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                {PET_HOME_STYLES.map((style) => {
                  const isSelected = petState.home.bedStyle === style.id;

                  return (
                    <button
                      key={style.id}
                      onClick={() => onCustomizeHome({ bedStyle: style.id }, 0)}
                      className={`p-3 rounded-xl border-2 text-left space-y-1 transition-all ${
                        isSelected
                          ? 'border-[#8B5A2B] bg-[#F7EFE4] shadow-xs'
                          : 'border-[#DECDB8] bg-white hover:border-[#8B5A2B]'
                      }`}
                    >
                      <div className="font-pixel text-xs font-bold text-[#2A1F16]">
                        {style.name}
                      </div>
                      <p className="text-[10px] text-[#6B5A49] leading-tight">{style.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bowl Color */}
            <div className="space-y-2">
              <label className="text-xs font-pixel font-bold text-[#4A3B2C]">Dishware Finish:</label>
              <div className="flex flex-wrap gap-2">
                {(['cream', 'brass', 'mint', 'terracotta'] as const).map((color) => {
                  const isSelected = petState.home.bowlColor === color;
                  return (
                    <button
                      key={color}
                      onClick={() => onCustomizeHome({ bowlColor: color }, 0)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-pixel font-bold capitalize transition-all ${
                        isSelected
                          ? 'bg-[#8B5A2B] text-white shadow-xs'
                          : 'bg-[#F2ECE0] text-[#615140] hover:bg-[#E6DAC8]'
                      }`}
                    >
                      {color} Bowls
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Favorite Toy */}
            <div className="space-y-2">
              <label className="text-xs font-pixel font-bold text-[#4A3B2C]">Favorite Toy:</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'ball', label: 'Bouncy Pink Ball', emoji: '🎾' },
                  { id: 'bone', label: 'Chew Bone', emoji: '🦴' },
                  { id: 'duck', label: 'Rubber Duck', emoji: '🦆' },
                  { id: 'feather', label: 'Feather Wand', emoji: '🪶' },
                ].map((toy) => {
                  const isSelected = petState.home.favoriteToy === toy.id;
                  return (
                    <button
                      key={toy.id}
                      onClick={() =>
                        onCustomizeHome({ favoriteToy: toy.id as PetSystemState['home']['favoriteToy'] }, 0)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-pixel font-bold flex items-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-[#8B5A2B] text-white shadow-xs'
                          : 'bg-[#F2ECE0] text-[#615140] hover:bg-[#E6DAC8]'
                      }`}
                    >
                      <span>{toy.emoji}</span>
                      <span>{toy.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* SUB-TAB 4: GROWTH JOURNAL */}
      {activeSubTab === 'journal' && (
        !activePet ? (
          <div className="bg-[#FFFFFF] border border-[#EFE4D6] rounded-3xl p-6 sm:p-8 text-center space-y-3.5 shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-[#E8E0F7] border border-[#D4C3EF] flex items-center justify-center text-3xl shadow-xs">
              📖
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#433835]">
              Companion Journal Awaits
            </h3>
            <p className="text-xs sm:text-sm text-[#7A6B58] max-w-md mx-auto leading-relaxed">
              Every milestone, care routine, and growth memory will be recorded in this cozy diary once you adopt your companion.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setActiveSubTab('adopt')}
                className="px-5 py-2.5 bg-[#5E8C61] hover:bg-[#4E7651] text-white font-display font-bold text-xs sm:text-sm rounded-2xl shadow-xs transition-all active:scale-95 inline-flex items-center gap-2 min-h-[44px]"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Choose a Companion to Adopt</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Pet Growth & Bond Overview Header */}
            <div className="bg-[#FFFDF7] border-2 border-[#EFE4D6] rounded-3xl p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#433835]">
                    {activePet.name}'s Growth Journal
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-xl bg-[#FFF0BD] text-[#7E570C] border border-[#F5DE88] text-[11px] font-bold font-display capitalize">
                    {activePet.stage} stage
                  </span>
                </div>
                <p className="text-xs text-[#7A6B58] mt-0.5">
                  A cozy chronicle of every step, cuddle, and milestone you share together.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-display font-bold text-[#285E3B] bg-[#DDF0E3] px-3 py-1.5 rounded-2xl border border-[#BEDDC7]">
                <Heart className="w-3.5 h-3.5 fill-[#285E3B]" />
                <span>{activePet.careXp} Total Care XP</span>
              </div>
            </div>

            {/* Growth Stages Visual Tracker */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {[
                {
                  stage: 'baby',
                  title: 'Baby Companion',
                  req: '0 XP',
                  reached: activePet.careXp >= 0,
                  perk: 'Playful hops in town',
                },
                {
                  stage: 'young',
                  title: 'Young Explorer',
                  req: '100 XP',
                  reached: activePet.careXp >= 100,
                  perk: '+1 Gold per daily step',
                },
                {
                  stage: 'adult',
                  title: 'Adult Companion',
                  req: '250 XP',
                  reached: activePet.careXp >= 250,
                  perk: '+2 Gold per step & full coat',
                },
              ].map((step) => (
                <div
                  key={step.stage}
                  className={`p-3 rounded-2xl border transition-all ${
                    activePet.stage === step.stage
                      ? 'bg-[#FFF0BD]/50 border-[#F5DE88] shadow-xs'
                      : step.reached
                      ? 'bg-[#DDF0E3]/40 border-[#BEDDC7]'
                      : 'bg-[#FAF4EB]/50 border-[#EFE4D6] opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold font-display">
                    <span className="text-[#433835]">{step.title}</span>
                    <span className={step.reached ? 'text-[#285E3B]' : 'text-[#8F817E]'}>
                      {step.reached ? '✓ Reached' : step.req}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7A6B58] mt-0.5">{step.perk}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chronological Journal Entries Section */}
          <div className="bg-[#FFFDF7] border-2 border-[#EFE4D6] rounded-3xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#EFE4D6] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E8E0F7] border border-[#D4C3EF] flex items-center justify-center text-sm">
                  📖
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#433835]">
                    Chronological Story & Memories
                  </h4>
                  <p className="text-[11px] text-[#8F817E]">
                    {activePet.journalEntries && activePet.journalEntries.length > 0
                      ? `${activePet.journalEntries.length} memories recorded`
                      : 'A gentle beginning for your friendship'}
                  </p>
                </div>
              </div>
            </div>

            {/* Entries List or Friendly Empty State */}
            {!activePet.journalEntries || activePet.journalEntries.length === 0 ? (
              <div className="py-10 px-4 text-center rounded-2xl bg-[#FAF4EB]/60 border border-dashed border-[#D9CDBB] flex flex-col items-center justify-center space-y-2.5">
                <div className="w-14 h-14 rounded-2xl bg-[#F7DDE5] border border-[#F2C1CE] flex items-center justify-center text-2xl shadow-xs">
                  🐾
                </div>
                <div className="font-display text-sm sm:text-base font-bold text-[#433835]">
                  Your pet's little story starts here.
                </div>
                <p className="text-xs text-[#7A6B58] max-w-sm leading-relaxed">
                  Cuddle, feed, or groom your companion, or take care of daily steps together to write
                  your very first cozy memories in this journal!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {[...activePet.journalEntries]
                  .sort((a, b) => {
                    const timeA = typeof a.timestamp === 'number' ? a.timestamp : new Date(a.timestamp).getTime();
                    const timeB = typeof b.timestamp === 'number' ? b.timestamp : new Date(b.timestamp).getTime();
                    return timeB - timeA;
                  })
                  .map((entry) => {
                    const badgeStyles: Record<string, { bg: string; border: string; text: string }> = {
                      adoption: { bg: 'bg-[#F7DDE5]', border: 'border-[#F2C1CE]', text: 'text-[#8F3E57]' },
                      growth: { bg: 'bg-[#FFF0BD]', border: 'border-[#F5DE88]', text: 'text-[#7E570C]' },
                      care: { bg: 'bg-[#DDF0E3]', border: 'border-[#BEDDC7]', text: 'text-[#285E3B]' },
                      affection: { bg: 'bg-[#FFE4D1]', border: 'border-[#F8C6A5]', text: 'text-[#93481E]' },
                      accessory: { bg: 'bg-[#E8E0F7]', border: 'border-[#D4C3EF]', text: 'text-[#5A3C8B]' },
                    };
                    const style = badgeStyles[entry.type] || badgeStyles.care;
                    const dateFormatted = new Date(entry.timestamp).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    });

                    return (
                      <div
                        key={entry.id}
                        className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#EFE4D6] shadow-xs flex items-start gap-3 transition-transform hover:-translate-y-0.5"
                      >
                        <div
                          className={`w-10 h-10 rounded-2xl border flex items-center justify-center text-xl shrink-0 ${style.bg} ${style.border}`}
                        >
                          {entry.emoji || '🐾'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                            <span className="font-display text-xs sm:text-sm font-bold text-[#433835]">
                              {entry.title}
                            </span>
                            <span className="text-[10px] text-[#A89A97]">{dateFormatted}</span>
                          </div>
                          <p className="text-xs text-[#7A6B58] leading-relaxed">
                            {entry.description}
                          </p>
                          {(entry.goldAwarded || entry.xpAwarded) && (
                            <div className="mt-1.5 flex items-center gap-2">
                              {entry.goldAwarded && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7E570C] bg-[#FFF0BD]/70 px-2 py-0.5 rounded-lg border border-[#F5DE88]">
                                  <CoinIcon className="w-2.5 h-2.5" /> +{entry.goldAwarded} Gold
                                </span>
                              )}
                              {entry.xpAwarded && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#285E3B] bg-[#DDF0E3]/70 px-2 py-0.5 rounded-lg border border-[#BEDDC7]">
                                  +{entry.xpAwarded} Care XP
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
