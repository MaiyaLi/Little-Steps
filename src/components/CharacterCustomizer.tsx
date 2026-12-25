/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import {
  CharacterCustomization,
  CharacterGender,
  DressStyle,
  HairStyle,
  HairColor,
  SkinTone,
  EyeColor,
  Expression,
  TopStyle,
  BottomStyle,
  ClothingColor,
  ShoeStyle,
  ShoeColor,
  CharacterAccessory,
} from '../types/game';
import {
  createPlayerAvatar,
  AVATAR_SKIN_COLORS,
  AVATAR_HAIR_COLORS,
  AVATAR_CLOTHING_COLORS,
  AVATAR_SHOE_COLORS,
  AVATAR_EYE_COLORS,
  SHARED_MODEL_MATERIALS,
} from '../3d/proceduralModels';
import { disposeObject3D } from '../3d/dispose';
import {
  detectDefaultGraphicsQuality,
  getGraphicsQualityConfig,
  GraphicsQualityPreset,
} from '../utils/graphicsQuality';
import {
  Sparkles,
  RotateCcw,
  Dice5,
  Check,
  X,
  Smile,
  Shirt,
  Glasses,
  ZoomIn,
  ZoomOut,
  RotateCw,
  User,
} from 'lucide-react';
import { DoodleStar, DoodleFlower, DoodleHeart } from './CuteDoodles';

interface CharacterCustomizerProps {
  initialCustomization?: CharacterCustomization;
  graphicsQuality?: GraphicsQualityPreset;
  onSave: (customization: CharacterCustomization) => void;
  onClose: () => void;
}

const HAIR_STYLES: { id: HairStyle; label: string; icon: string }[] = [
  { id: 'bob_cut', label: 'Bob Cut', icon: '💇' },
  { id: 'short_tidy', label: 'Short & Tidy', icon: '✂️' },
  { id: 'curly_soft', label: 'Soft Curls', icon: '🫧' },
  { id: 'wavy_long', label: 'Wavy Long', icon: '🌊' },
  { id: 'ponytail', label: 'Ponytail', icon: '🎀' },
  { id: 'double_buns', label: 'Space Buns', icon: '🍡' },
  { id: 'messy_shag', label: 'Messy Shag', icon: '🌾' },
  { id: 'straight_bangs', label: 'Straight Fringe', icon: '🌸' },
  { id: 'side_braid', label: 'Side Braid', icon: '✨' },
  { id: 'fluffy_afro', label: 'Fluffy Afro', icon: '☁️' },
  { id: 'undercut', label: 'Swept Undercut', icon: '⚡' },
  { id: 'pixie_cut', label: 'Pixie Cut', icon: '🍃' },
  { id: 'space_buns', label: 'Twin Buns', icon: '🪐' },
  { id: 'half_updo', label: 'Half Updo', icon: '💫' },
  { id: 'low_ponytail', label: 'Low Ponytail', icon: '🎀' },
  { id: 'wavy_bob', label: 'Wavy Bob', icon: '🌷' },
];

const EXPRESSIONS: { id: Expression; label: string; icon: string }[] = [
  { id: 'gentle_smile', label: 'Gentle Smile', icon: '☺️' },
  { id: 'cheerful', label: 'Cheerful Grin', icon: '😄' },
  { id: 'calm', label: 'Calm & Serene', icon: '😌' },
  { id: 'shy_blush', label: 'Shy Blush', icon: '😳' },
  { id: 'winking', label: 'Playful Wink', icon: '😉' },
];

const TOP_STYLES: { id: TopStyle; label: string; icon: string }[] = [
  { id: 'sweater', label: 'Knit Sweater', icon: '🧶' },
  { id: 'hoodie', label: 'Warm Hoodie', icon: '🧣' },
  { id: 'tshirt', label: 'Casual T-Shirt', icon: '👕' },
  { id: 'long_sleeve', label: 'Long Sleeve Tee', icon: '👚' },
  { id: 'blouse', label: 'Frill Blouse', icon: '🪡' },
  { id: 'cardigan', label: 'Cardigan & Tee', icon: '☕' },
  { id: 'crop_top', label: 'Cute Crop Top', icon: '☀️' },
  { id: 'button_shirt', label: 'Button Shirt', icon: '👔' },
  { id: 'dungarees', label: 'Dungarees', icon: '👖' },
  { id: 'vest', label: 'Sweater Vest', icon: '🦺' },
  { id: 'turtleneck', label: 'Turtleneck', icon: '❄️' },
  { id: 'polo', label: 'Collared Polo', icon: '🎾' },
];

const DRESS_STYLES: { id: DressStyle; label: string; icon: string }[] = [
  { id: 'casual_dress', label: 'Casual A-Line Dress', icon: '👗' },
  { id: 'sundress', label: 'Ribbon Sundress', icon: '🌻' },
  { id: 'sweater_dress', label: 'Cozy Sweater Dress', icon: '🧶' },
  { id: 'formal_dress', label: 'Tiered Party Dress', icon: '✨' },
  { id: 'patterned_dress', label: 'Trimmed Smock Dress', icon: '🌸' },
  { id: 'apron_dress', label: 'Cottage Apron Dress', icon: '🥐' },
  { id: 'cottage_dress', label: 'Vintage Prairie Dress', icon: '🌼' },
];

const BOTTOM_STYLES: { id: BottomStyle; label: string; icon: string }[] = [
  { id: 'jeans', label: 'Classic Jeans', icon: '👖' },
  { id: 'pants', label: 'Comfy Slacks', icon: '🩳' },
  { id: 'shorts', label: 'Sunny Shorts', icon: '🩳' },
  { id: 'skirt', label: 'A-Line Skirt', icon: '👗' },
  { id: 'pleated_skirt', label: 'Pleated Skirt', icon: '🎀' },
  { id: 'long_skirt', label: 'Flowing Maxi Skirt', icon: '🌾' },
  { id: 'sweatpants', label: 'Sweatpants', icon: '☁️' },
  { id: 'cargo_pants', label: 'Cargo Trousers', icon: '🎒' },
  { id: 'overalls_shorts', label: 'Short Dungarees', icon: '🪵' },
];

const SHOE_STYLES: { id: ShoeStyle; label: string; icon: string }[] = [
  { id: 'sneakers', label: 'Casual Sneakers', icon: '👟' },
  { id: 'boots', label: 'Sturdy Boots', icon: '🥾' },
  { id: 'flats', label: 'Ballet Bow Flats', icon: '🩰' },
  { id: 'sandals', label: 'Summer Sandals', icon: '👡' },
  { id: 'loafers', label: 'Classic Loafers', icon: '👞' },
  { id: 'slip_ons', label: 'Cozy Slip-ons', icon: '🥿' },
  { id: 'clogs', label: 'Wooden Clogs', icon: '🪵' },
  { id: 'rain_boots', label: 'Bright Rain Boots', icon: '☔' },
];

const ACCESSORIES: { id: CharacterAccessory; label: string; icon: string }[] = [
  { id: 'none', label: 'None', icon: '🚫' },
  { id: 'wire_glasses', label: 'Wire Glasses', icon: '👓' },
  { id: 'sunglasses', label: 'Sunglasses', icon: '🕶️' },
  { id: 'beret', label: 'Artist Beret', icon: '🎨' },
  { id: 'sun_hat', label: 'Straw Sun Hat', icon: '👒' },
  { id: 'hair_bow', label: 'Hair Ribbon Bow', icon: '🎀' },
  { id: 'hair_clips', label: 'Pastel Hair Clips', icon: '📎' },
  { id: 'shoulder_bag', label: 'Shoulder Bag', icon: '👜' },
  { id: 'cozy_scarf', label: 'Cozy Scarf', icon: '🧣' },
  { id: 'cat_ears', label: 'Cat Ears Headband', icon: '🐱' },
  { id: 'flower_clip', label: 'Daisy Flower Clip', icon: '🌼' },
  { id: 'beanie', label: 'Slouchy Beanie', icon: '❄️' },
  { id: 'straw_boater', label: 'Boater Hat', icon: '👒' },
  { id: 'earmuffs', label: 'Fluffy Earmuffs', icon: '🎧' },
];

const DEFAULT_CUSTOMIZATION: CharacterCustomization = {
  gender: 'feminine',
  outfitConfig: 'separates',
  outfitType: 'two_piece',
  hairStyle: 'bob_cut',
  hairColor: 'soft_brown',
  skinTone: 'peach',
  eyeColor: 'dark_cocoa',
  expression: 'gentle_smile',
  topStyle: 'sweater',
  topColor: 'sky_blue',
  bottomStyle: 'jeans',
  bottomColor: 'denim',
  shoeStyle: 'boots',
  shoeColor: 'brown',
  accessory: 'none',
};

export function CharacterCustomizer({
  initialCustomization,
  graphicsQuality,
  onSave,
  onClose,
}: CharacterCustomizerProps) {
  const effectiveQuality = graphicsQuality || detectDefaultGraphicsQuality();
  const [custom, setCustom] = useState<CharacterCustomization>(
    initialCustomization || DEFAULT_CUSTOMIZATION
  );
  const [activeTab, setActiveTab] = useState<'hair_face' | 'clothing' | 'accessories'>('hair_face');

  // 3D Preview Canvas references
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const avatarGroupRef = useRef<THREE.Group | null>(null);
  const rotationY = useRef(0);
  const isDragging = useRef(false);
  const lastPointerX = useRef(0);
  const zoomLevel = useRef(2.55);

  // Initialize Three.js viewport
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const qConfig = getGraphicsQualityConfig(effectiveQuality);
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf6f9f5);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.58, zoomLevel.current);
    camera.lookAt(0, 0.52, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: qConfig.antialias, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qConfig.secondaryMaxDpr));
    renderer.shadowMap.enabled = qConfig.secondaryShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const hemiLight = new THREE.HemisphereLight(0xfffaec, 0xb8d9bc, 1.1);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const sun = new THREE.DirectionalLight(0xfff6e6, 1.35);
    sun.position.set(4, 7, 5);
    sun.castShadow = qConfig.secondaryShadows;
    sun.shadow.mapSize.width = qConfig.secondaryShadowSize;
    sun.shadow.mapSize.height = qConfig.secondaryShadowSize;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xddeef9, 0.6);
    rim.position.set(-4, 4, -4);
    scene.add(rim);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.40, 0.015, 32),
      new THREE.MeshStandardMaterial({ color: 0xeadcc9, roughness: 0.9 })
    );
    pedestal.position.y = -0.008;
    pedestal.receiveShadow = qConfig.secondaryShadows;
    scene.add(pedestal);

    const avatar = createPlayerAvatar(custom);
    avatar.position.y = 0;
    scene.add(avatar);
    avatarGroupRef.current = avatar;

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

      if (avatarGroupRef.current) {
        if (!isDragging.current) {
          const head = avatarGroupRef.current.getObjectByName('char_head');
          if (head) {
            head.position.y = 0.86 + Math.sin(elapsed * 2.2) * 0.006;
          }
        }
        avatarGroupRef.current.rotation.y = rotationY.current;
      }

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
      avatarGroupRef.current = null;
      sceneRef.current = null;
      rendererRef.current = null;
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [effectiveQuality]);

  // Update avatar whenever custom changes (dispose previous avatar geometries & materials)
  useEffect(() => {
    if (!sceneRef.current) return;
    if (avatarGroupRef.current) {
      sceneRef.current.remove(avatarGroupRef.current);
      disposeObject3D(avatarGroupRef.current, SHARED_MODEL_MATERIALS);
      avatarGroupRef.current = null;
    }
    const newAvatar = createPlayerAvatar(custom);
    newAvatar.rotation.y = rotationY.current;
    sceneRef.current.add(newAvatar);
    avatarGroupRef.current = newAvatar;
  }, [custom]);

  // Orbit rotation controls
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    lastPointerX.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;
    rotationY.current += dx * 0.015;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const [cameraMode, setCameraMode] = useState<'full' | 'torso' | 'shoes'>('full');

  const handleCameraPreset = (mode: 'full' | 'torso' | 'shoes') => {
    setCameraMode(mode);
    if (!cameraRef.current) return;
    if (mode === 'full') {
      zoomLevel.current = 2.55;
      cameraRef.current.position.set(0, 0.58, 2.55);
      cameraRef.current.lookAt(0, 0.52, 0);
    } else if (mode === 'torso') {
      zoomLevel.current = 1.75;
      cameraRef.current.position.set(0, 0.72, 1.75);
      cameraRef.current.lookAt(0, 0.68, 0);
    } else if (mode === 'shoes') {
      zoomLevel.current = 1.5;
      cameraRef.current.position.set(0, 0.22, 1.5);
      cameraRef.current.lookAt(0, 0.08, 0);
    }
  };

  const handleAnglePreset = (angle: number) => {
    rotationY.current = angle;
  };

  const handleZoom = (amount: number) => {
    if (!cameraRef.current) return;
    zoomLevel.current = Math.max(1.3, Math.min(3.4, zoomLevel.current + amount));
    cameraRef.current.position.z = zoomLevel.current;
  };

  const handleRotate = (angleDelta: number) => {
    rotationY.current += angleDelta;
  };

  // Randomize look while strictly obeying mutually exclusive outfit rules
  const handleRandomize = () => {
    const hairKeys = Object.keys(AVATAR_HAIR_COLORS) as HairColor[];
    const skinKeys = Object.keys(AVATAR_SKIN_COLORS) as SkinTone[];
    const clothKeys = Object.keys(AVATAR_CLOTHING_COLORS) as ClothingColor[];
    const eyeKeys = Object.keys(AVATAR_EYE_COLORS) as EyeColor[];
    const shoeColorKeys = Object.keys(AVATAR_SHOE_COLORS) as ShoeColor[];
    const genderKeys: CharacterGender[] = ['feminine', 'masculine'];
    const outfitConfigs: ('separates' | 'one_piece')[] = ['separates', 'one_piece'];

    const rand = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const chosenConfig = rand(outfitConfigs);

    if (chosenConfig === 'one_piece') {
      setCustom({
        gender: rand(genderKeys),
        hairStyle: rand(HAIR_STYLES.map((h) => h.id)),
        hairColor: rand(hairKeys),
        skinTone: rand(skinKeys),
        eyeColor: rand(eyeKeys),
        expression: rand(EXPRESSIONS.map((e) => e.id)),
        outfitConfig: 'one_piece',
        outfitType: 'dress',
        dressStyle: rand(DRESS_STYLES.map((d) => d.id)),
        dressColor: rand(clothKeys),
        topStyle: undefined,
        topColor: undefined,
        bottomStyle: undefined,
        bottomColor: undefined,
        shoeStyle: rand(SHOE_STYLES.map((s) => s.id)),
        shoeColor: rand(shoeColorKeys),
        accessory: rand(ACCESSORIES.map((a) => a.id)),
      });
    } else {
      setCustom({
        gender: rand(genderKeys),
        hairStyle: rand(HAIR_STYLES.map((h) => h.id)),
        hairColor: rand(hairKeys),
        skinTone: rand(skinKeys),
        eyeColor: rand(eyeKeys),
        expression: rand(EXPRESSIONS.map((e) => e.id)),
        outfitConfig: 'separates',
        outfitType: 'two_piece',
        topStyle: rand(TOP_STYLES.map((t) => t.id)),
        topColor: rand(clothKeys),
        bottomStyle: rand(BOTTOM_STYLES.map((b) => b.id)),
        bottomColor: rand(clothKeys),
        dressStyle: undefined,
        dressColor: undefined,
        shoeStyle: rand(SHOE_STYLES.map((s) => s.id)),
        shoeColor: rand(shoeColorKeys),
        accessory: rand(ACCESSORIES.map((a) => a.id)),
      });
    }
  };

  // Mutually Exclusive Outfit Switching Handlers
  const isDressMode = custom.outfitConfig === 'one_piece' || custom.outfitType === 'dress';

  const handleSelectDress = (dressId: DressStyle) => {
    setCustom((prev) => ({
      ...prev,
      outfitConfig: 'one_piece',
      outfitType: 'dress',
      dressStyle: dressId,
      dressColor: prev.dressColor || 'soft_pink',
      // Automatically remove separate tops and bottoms
      topStyle: undefined,
      topColor: undefined,
      bottomStyle: undefined,
      bottomColor: undefined,
    }));
  };

  const handleSelectTop = (topId: TopStyle) => {
    setCustom((prev) => ({
      ...prev,
      outfitConfig: 'separates',
      outfitType: 'two_piece',
      topStyle: topId,
      topColor: prev.topColor || 'sky_blue',
      bottomStyle: prev.bottomStyle || 'jeans',
      bottomColor: prev.bottomColor || 'denim',
      // Automatically remove dress
      dressStyle: undefined,
      dressColor: undefined,
    }));
  };

  const handleSelectBottom = (bottomId: BottomStyle) => {
    setCustom((prev) => ({
      ...prev,
      outfitConfig: 'separates',
      outfitType: 'two_piece',
      bottomStyle: bottomId,
      bottomColor: prev.bottomColor || 'denim',
      topStyle: prev.topStyle || 'sweater',
      topColor: prev.topColor || 'sky_blue',
      // Automatically remove dress
      dressStyle: undefined,
      dressColor: undefined,
    }));
  };

  const handleSwitchOutfitConfig = (config: 'separates' | 'one_piece') => {
    if (config === 'one_piece') {
      setCustom((prev) => ({
        ...prev,
        outfitConfig: 'one_piece',
        outfitType: 'dress',
        dressStyle: prev.dressStyle || 'casual_dress',
        dressColor: prev.dressColor || 'soft_pink',
        topStyle: undefined,
        topColor: undefined,
        bottomStyle: undefined,
        bottomColor: undefined,
      }));
    } else {
      setCustom((prev) => ({
        ...prev,
        outfitConfig: 'separates',
        outfitType: 'two_piece',
        topStyle: prev.topStyle || 'sweater',
        topColor: prev.topColor || 'sky_blue',
        bottomStyle: prev.bottomStyle || 'jeans',
        bottomColor: prev.bottomColor || 'denim',
        dressStyle: undefined,
        dressColor: undefined,
      }));
    }
  };

  const handleSaveOutfit = () => {
    const sanitized: CharacterCustomization = { ...custom };
    if (sanitized.outfitConfig === 'one_piece' || sanitized.outfitType === 'dress') {
      sanitized.outfitConfig = 'one_piece';
      sanitized.outfitType = 'dress';
      sanitized.topStyle = undefined;
      sanitized.topColor = undefined;
      sanitized.bottomStyle = undefined;
      sanitized.bottomColor = undefined;
      if (!sanitized.dressStyle || sanitized.dressStyle === 'none') {
        sanitized.dressStyle = 'casual_dress';
      }
    } else {
      sanitized.outfitConfig = 'separates';
      sanitized.outfitType = 'two_piece';
      sanitized.dressStyle = undefined;
      sanitized.dressColor = undefined;
      if (!sanitized.topStyle) sanitized.topStyle = 'sweater';
      if (!sanitized.bottomStyle) sanitized.bottomStyle = 'jeans';
    }
    onSave(sanitized);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#433835]/55 flex items-center justify-center p-0 sm:p-4 select-none">
      <div className="bg-[#FFFDF7] border-0 sm:border-2 border-[#EFE4D6] rounded-none sm:rounded-3xl max-w-4xl w-full h-full sm:h-[92vh] sm:max-h-[820px] shadow-[0_16px_48px_rgba(101,91,89,0.18)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-3.5 py-2.5 sm:px-5 sm:py-4 border-b border-[#EFE4D6] bg-[#FFFFFF] flex items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-2xl bg-[#DDF0E3] border border-[#BEDDC7] flex items-center justify-center text-lg sm:text-xl shadow-xs shrink-0">
              👒
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-sm sm:text-lg font-bold text-[#433835] truncate">
                  Character Dressing Room
                </h2>
                <DoodleStar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5C75A] shrink-0" />
              </div>
              <p className="text-[11px] sm:text-xs text-[#8F817E] truncate">
                Customize your cozy avatar for 3D exploration!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleRandomize}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#FFF0BD] hover:bg-[#FCE69B] text-[#7E570C] border border-[#F5DE88] text-xs font-bold font-display flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 min-h-[38px]"
              title="Surprise me with a cute random combination"
            >
              <Dice5 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Surprise Me!</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB] transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center"
              aria-label="Close customizer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body: Left 3D Viewport, Right Customization Panels */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Left: 3D Live Interactive Avatar Viewport */}
          <div className="relative w-full md:w-[380px] lg:w-[420px] h-[35vh] sm:h-[40vh] md:h-full bg-[#F6F9F5] border-b md:border-b-0 md:border-r border-[#EFE4D6] flex flex-col shrink-0">
            {/* 3D Canvas element */}
            <div
              ref={canvasContainerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="w-full flex-1 cursor-grab active:cursor-grabbing touch-none"
              title="Drag horizontally to rotate your character"
            />

            {/* Orbit / Zoom & Angle controls in top corners */}
            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none z-10">
              <div className="flex items-center gap-1 pointer-events-auto bg-[#FFFDF7]/90 p-1 rounded-xl border border-[#EAE0D0] shadow-xs">
                <button
                  type="button"
                  onClick={() => handleAnglePreset(0)}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold font-display text-[#433835] hover:bg-white"
                  title="Front View"
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => handleAnglePreset(Math.PI / 2)}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold font-display text-[#433835] hover:bg-white"
                  title="Side View"
                >
                  Side
                </button>
                <button
                  type="button"
                  onClick={() => handleAnglePreset(Math.PI)}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold font-display text-[#433835] hover:bg-white"
                  title="Back View"
                >
                  Back
                </button>
              </div>

              <div className="flex items-center gap-1 pointer-events-auto bg-[#FFFDF7]/90 p-1 rounded-xl border border-[#EAE0D0] shadow-xs">
                <button
                  type="button"
                  onClick={() => handleRotate(-Math.PI / 4)}
                  className="p-1 rounded-lg hover:bg-white text-[#433835] active:scale-95 transition-all"
                  title="Turn Left"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRotate(Math.PI / 4)}
                  className="p-1 rounded-lg hover:bg-white text-[#433835] active:scale-95 transition-all"
                  title="Turn Right"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(-0.25)}
                  className="p-1 rounded-lg hover:bg-white text-[#433835] active:scale-95 transition-all"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(0.25)}
                  className="p-1 rounded-lg hover:bg-white text-[#433835] active:scale-95 transition-all"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Camera Framing Mode Selector */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-center gap-1.5 pointer-events-none z-10">
              <div className="flex items-center gap-1 pointer-events-auto bg-[#FFFDF7] p-1 rounded-2xl border border-[#EAE0D0] shadow-xs">
                <button
                  type="button"
                  onClick={() => handleCameraPreset('full')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold font-display transition-all ${
                    cameraMode === 'full'
                      ? 'bg-[#433835] text-white shadow-xs'
                      : 'text-[#7A6B58] hover:text-[#433835]'
                  }`}
                >
                  Full Body
                </button>
                <button
                  type="button"
                  onClick={() => handleCameraPreset('torso')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold font-display transition-all ${
                    cameraMode === 'torso'
                      ? 'bg-[#433835] text-white shadow-xs'
                      : 'text-[#7A6B58] hover:text-[#433835]'
                  }`}
                >
                  Outfit Focus
                </button>
                <button
                  type="button"
                  onClick={() => handleCameraPreset('shoes')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold font-display transition-all ${
                    cameraMode === 'shoes'
                      ? 'bg-[#8F3E57] text-white shadow-xs'
                      : 'text-[#8F3E57] hover:bg-[#F7DDE5]'
                  }`}
                  title="Focus closely on footwear"
                >
                  Shoes Close-up 👟
                </button>
              </div>
            </div>
          </div>

          {/* Right: Options & Pickers Panel */}
          <div className="flex-1 flex flex-col min-h-0 bg-[#FFFDF7]">
            {/* Gender Silhouette Selector */}
            <div className="px-4 py-2.5 border-b border-[#EFE4D6] bg-[#FFFFFF] flex items-center justify-between gap-2 shrink-0">
              <span className="text-xs font-bold font-display text-[#433835] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#8F3E57]" />
                Character Silhouette:
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCustom((prev) => ({ ...prev, gender: 'feminine' }))}
                  className={`px-3 py-1 rounded-xl text-xs font-bold font-display transition-all ${
                    (custom.gender || 'feminine') === 'feminine'
                      ? 'bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE] shadow-xs'
                      : 'bg-[#FAF4EB] text-[#7A6B58] hover:bg-[#F2E8DC]'
                  }`}
                >
                  🌸 Feminine
                </button>
                <button
                  type="button"
                  onClick={() => setCustom((prev) => ({ ...prev, gender: 'masculine' }))}
                  className={`px-3 py-1 rounded-xl text-xs font-bold font-display transition-all ${
                    custom.gender === 'masculine'
                      ? 'bg-[#DDECF9] text-[#2D5A7B] border border-[#BDD9F2] shadow-xs'
                      : 'bg-[#FAF4EB] text-[#7A6B58] hover:bg-[#F2E8DC]'
                  }`}
                >
                  🌿 Masculine
                </button>
              </div>
            </div>

            {/* Category Subtabs */}
            <div className="flex items-center gap-2 px-4 pt-3 pb-2 border-b border-[#EFE4D6] bg-[#FAF4EB]">
              <button
                onClick={() => setActiveTab('hair_face')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'hair_face'
                    ? 'bg-[#F7DDE5] text-[#8F3E57] border border-[#F2C1CE] shadow-xs'
                    : 'text-[#8F817E] hover:text-[#433835]'
                }`}
              >
                <Smile className="w-3.5 h-3.5" />
                <span>Hair & Face</span>
              </button>

              <button
                onClick={() => setActiveTab('clothing')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'clothing'
                    ? 'bg-[#DDF0E3] text-[#285E3B] border border-[#BEDDC7] shadow-xs'
                    : 'text-[#8F817E] hover:text-[#433835]'
                }`}
              >
                <Shirt className="w-3.5 h-3.5" />
                <span>Clothing</span>
              </button>

              <button
                onClick={() => setActiveTab('accessories')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === 'accessories'
                    ? 'bg-[#E8E0F7] text-[#5A3C8B] border border-[#D4C3EF] shadow-xs'
                    : 'text-[#8F817E] hover:text-[#433835]'
                }`}
              >
                <Glasses className="w-3.5 h-3.5" />
                <span>Accessories</span>
              </button>
            </div>

            {/* Scrollable Customization Content */}
            <div className="flex-1 overflow-y-auto touch-pan-y overscroll-y-contain p-4 space-y-5 pb-8">
              {/* TAB 1: HAIR & FACE */}
              {activeTab === 'hair_face' && (
                <div className="space-y-4">
                  {/* Hairstyle Selection */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Hairstyle ({HAIR_STYLES.length} styles)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {HAIR_STYLES.map((h) => (
                        <button
                          key={h.id}
                          onClick={() => setCustom((prev) => ({ ...prev, hairStyle: h.id }))}
                          className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all min-h-[46px] ${
                            custom.hairStyle === h.id
                              ? 'bg-[#F7DDE5] border-[#F2C1CE] text-[#8F3E57] shadow-xs font-bold'
                              : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                          }`}
                        >
                          <span className="text-base">{h.icon}</span>
                          <span className="text-xs truncate">{h.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hair Color Picker */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Hair Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(AVATAR_HAIR_COLORS) as HairColor[]).map((cKey) => (
                        <button
                          key={cKey}
                          onClick={() => setCustom((prev) => ({ ...prev, hairColor: cKey }))}
                          className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                            custom.hairColor === cKey
                              ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                              : 'border-white hover:scale-105'
                          }`}
                          style={{ backgroundColor: AVATAR_HAIR_COLORS[cKey] }}
                          title={cKey.replace('_', ' ')}
                        >
                          {custom.hairColor === cKey && (
                            <Check className="w-3.5 h-3.5 text-white drop-shadow-sm" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Skin Tone Picker */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Skin Tone
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(AVATAR_SKIN_COLORS) as SkinTone[]).map((sKey) => (
                        <button
                          key={sKey}
                          onClick={() => setCustom((prev) => ({ ...prev, skinTone: sKey }))}
                          className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                            custom.skinTone === sKey
                              ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                              : 'border-white hover:scale-105'
                          }`}
                          style={{ backgroundColor: AVATAR_SKIN_COLORS[sKey] }}
                          title={sKey.replace('_', ' ')}
                        >
                          {custom.skinTone === sKey && (
                            <Check className="w-3.5 h-3.5 text-[#433835] drop-shadow-sm" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Facial Expression */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Facial Expression
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {EXPRESSIONS.map((exp) => (
                        <button
                          key={exp.id}
                          onClick={() => setCustom((prev) => ({ ...prev, expression: exp.id }))}
                          className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all min-h-[46px] ${
                            custom.expression === exp.id
                              ? 'bg-[#FFE4D1] border-[#F8C6A5] text-[#93481E] shadow-xs font-bold'
                              : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                          }`}
                        >
                          <span className="text-base">{exp.icon}</span>
                          <span className="text-xs truncate">{exp.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Eye Color */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Eye Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(AVATAR_EYE_COLORS) as EyeColor[]).map((eKey) => (
                        <button
                          key={eKey}
                          onClick={() => setCustom((prev) => ({ ...prev, eyeColor: eKey }))}
                          className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                            custom.eyeColor === eKey
                              ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                              : 'border-white hover:scale-105'
                          }`}
                          style={{ backgroundColor: AVATAR_EYE_COLORS[eKey] }}
                          title={eKey.replace('_', ' ')}
                        >
                          {custom.eyeColor === eKey && (
                            <Check className="w-3.5 h-3.5 text-white drop-shadow-sm" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CLOTHING */}
              {activeTab === 'clothing' && (
                <div className="space-y-4">
                  {/* Outfit Configuration Switcher */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#6F7F68] font-bold font-display px-1">
                      <span>{isDressMode ? 'Configuration B: One-Piece Outfit' : 'Configuration A: Separate Outfit'}</span>
                      <span className="text-[10px] text-[#8F817E] font-normal">Mutually Exclusive</span>
                    </div>
                    <div className="p-1 bg-[#FAF4EB] border border-[#EFE4D6] rounded-2xl flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleSwitchOutfitConfig('separates')}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold font-display transition-all ${
                          !isDressMode
                            ? 'bg-white text-[#433835] shadow-xs border border-[#E4D8C8]'
                            : 'text-[#8F817E] hover:text-[#433835]'
                        }`}
                      >
                        👕 Top & Bottoms
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchOutfitConfig('one_piece')}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold font-display transition-all ${
                          isDressMode
                            ? 'bg-white text-[#8F3E57] shadow-xs border border-[#F2C1CE]'
                            : 'text-[#8F817E] hover:text-[#433835]'
                        }`}
                      >
                        👗 One-Piece Dress
                      </button>
                    </div>
                  </div>

                  {/* If Dress selected */}
                  {isDressMode ? (
                    <>
                      <div>
                        <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                          Dress Style ({DRESS_STYLES.length} styles)
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {DRESS_STYLES.map((d) => (
                            <button
                              key={d.id}
                              onClick={() => handleSelectDress(d.id)}
                              className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all min-h-[46px] ${
                                (custom.dressStyle || 'casual_dress') === d.id
                                  ? 'bg-[#F7DDE5] border-[#F2C1CE] text-[#8F3E57] shadow-xs font-bold'
                                  : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                              }`}
                            >
                              <span className="text-base">{d.icon}</span>
                              <span className="text-xs truncate">{d.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                          Dress Color
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {(Object.keys(AVATAR_CLOTHING_COLORS) as ClothingColor[]).map((cKey) => (
                            <button
                              key={cKey}
                              onClick={() => setCustom((prev) => ({ ...prev, dressColor: cKey }))}
                              className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                                (custom.dressColor || 'soft_pink') === cKey
                                  ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                                  : 'border-white hover:scale-105'
                              }`}
                              style={{ backgroundColor: AVATAR_CLOTHING_COLORS[cKey] }}
                              title={cKey.replace('_', ' ')}
                            >
                              {(custom.dressColor || 'soft_pink') === cKey && (
                                <Check className="w-3.5 h-3.5 text-[#433835] drop-shadow-sm" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Top Style */}
                      <div>
                        <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                          Top / Shirt Style ({TOP_STYLES.length} styles)
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {TOP_STYLES.map((t) => (
                            <button
                              key={t.id}
                              onClick={() => handleSelectTop(t.id)}
                              className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all min-h-[46px] ${
                                custom.topStyle === t.id
                                  ? 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B] shadow-xs font-bold'
                                  : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                              }`}
                            >
                              <span className="text-base">{t.icon}</span>
                              <span className="text-xs truncate">{t.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Top Color */}
                      <div>
                        <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                          Top Color
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {(Object.keys(AVATAR_CLOTHING_COLORS) as ClothingColor[]).map((cKey) => (
                            <button
                              key={cKey}
                              onClick={() => setCustom((prev) => ({ ...prev, topColor: cKey }))}
                              className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                                custom.topColor === cKey
                                  ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                                  : 'border-white hover:scale-105'
                              }`}
                              style={{ backgroundColor: AVATAR_CLOTHING_COLORS[cKey] }}
                              title={cKey.replace('_', ' ')}
                            >
                              {custom.topColor === cKey && (
                                <Check className="w-3.5 h-3.5 text-[#433835] drop-shadow-sm" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Style */}
                      <div>
                        <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                          Bottoms / Pants / Skirt ({BOTTOM_STYLES.length} styles)
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {BOTTOM_STYLES.map((b) => (
                            <button
                              key={b.id}
                              onClick={() => handleSelectBottom(b.id)}
                              className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all min-h-[46px] ${
                                custom.bottomStyle === b.id
                                  ? 'bg-[#DDF0E3] border-[#BEDDC7] text-[#285E3B] shadow-xs font-bold'
                                  : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                              }`}
                            >
                              <span className="text-base">{b.icon}</span>
                              <span className="text-xs truncate">{b.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Color */}
                      <div>
                        <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                          Bottom Color
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {(Object.keys(AVATAR_CLOTHING_COLORS) as ClothingColor[]).map((cKey) => (
                            <button
                              key={cKey}
                              onClick={() => setCustom((prev) => ({ ...prev, bottomColor: cKey }))}
                              className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                                custom.bottomColor === cKey
                                  ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                                  : 'border-white hover:scale-105'
                              }`}
                              style={{ backgroundColor: AVATAR_CLOTHING_COLORS[cKey] }}
                              title={cKey.replace('_', ' ')}
                            >
                              {custom.bottomColor === cKey && (
                                <Check className="w-3.5 h-3.5 text-[#433835] drop-shadow-sm" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Shoes */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Shoes Style ({SHOE_STYLES.length} styles)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {SHOE_STYLES.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setCustom((prev) => ({ ...prev, shoeStyle: s.id }))}
                          className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all min-h-[46px] ${
                            custom.shoeStyle === s.id
                              ? 'bg-[#FFE4D1] border-[#F8C6A5] text-[#93481E] shadow-xs font-bold'
                              : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                          }`}
                        >
                          <span className="text-base">{s.icon}</span>
                          <span className="text-xs truncate">{s.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Shoes Color */}
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Shoes Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(AVATAR_SHOE_COLORS) as ShoeColor[]).map((scKey) => (
                        <button
                          key={scKey}
                          onClick={() => setCustom((prev) => ({ ...prev, shoeColor: scKey }))}
                          className={`w-9 h-9 rounded-2xl border-2 flex items-center justify-center shadow-xs transition-transform ${
                            custom.shoeColor === scKey
                              ? 'scale-110 border-[#433835] ring-2 ring-[#BEDDC7]'
                              : 'border-white hover:scale-105'
                          }`}
                          style={{ backgroundColor: AVATAR_SHOE_COLORS[scKey] }}
                          title={scKey.replace('_', ' ')}
                        >
                          {custom.shoeColor === scKey && (
                            <Check className="w-3.5 h-3.5 text-white drop-shadow-sm" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: ACCESSORIES */}
              {activeTab === 'accessories' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold font-display text-[#433835] mb-2">
                      Accessories & Hats ({ACCESSORIES.length} options)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ACCESSORIES.map((acc) => (
                        <button
                          key={acc.id}
                          onClick={() => setCustom((prev) => ({ ...prev, accessory: acc.id }))}
                          className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all min-h-[50px] ${
                            custom.accessory === acc.id
                              ? 'bg-[#E8E0F7] border-[#D4C3EF] text-[#5A3C8B] shadow-xs font-bold'
                              : 'bg-white border-[#EFE4D6] text-[#655B59] hover:bg-[#FAF4EB]'
                          }`}
                        >
                          <span className="text-xl">{acc.icon}</span>
                          <div>
                            <span className="text-xs font-display block">{acc.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions Footer */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3.5 border-t border-[#EFE4D6] bg-[#FFFFFF] flex items-center justify-between gap-2 shrink-0">
              <button
                onClick={() => setCustom(initialCustomization || DEFAULT_CUSTOMIZATION)}
                className="px-3 sm:px-3.5 py-2 rounded-2xl bg-[#FAF4EB] hover:bg-[#F2ECE0] text-[#7A6B58] border border-[#EAE0D0] text-xs font-bold font-display flex items-center gap-1.5 transition-colors min-h-[42px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={onClose}
                  className="px-3 sm:px-4 py-2 rounded-2xl text-[#8F817E] hover:text-[#433835] hover:bg-[#FAF4EB] text-xs font-bold font-display transition-colors min-h-[42px]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveOutfit}
                  className="px-4 sm:px-5 py-2 rounded-2xl bg-[#DDF0E3] hover:bg-[#CFEBD7] text-[#285E3B] border border-[#BEDDC7] text-xs font-bold font-display shadow-xs flex items-center gap-1.5 transition-transform active:scale-95 min-h-[44px]"
                >
                  <Check className="w-4 h-4" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
