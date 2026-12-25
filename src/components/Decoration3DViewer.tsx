/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { createItemModel, SHARED_MODEL_MATERIALS } from '../3d/proceduralModels';
import { getDecorationThumbnail } from '../3d/thumbnailRenderer';
import { disposeObject3D } from '../3d/dispose';
import {
  detectDefaultGraphicsQuality,
  getGraphicsQualityConfig,
  GraphicsQualityPreset,
} from '../utils/graphicsQuality';
import { RotateCw } from 'lucide-react';

interface Decoration3DViewerProps {
  itemId: string;
  variant?: string;
  className?: string;
  graphicsQuality?: GraphicsQualityPreset;
}

export function Decoration3DViewer({
  itemId,
  variant,
  className = '',
  graphicsQuality,
}: Decoration3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const effectiveQuality = graphicsQuality || detectDefaultGraphicsQuality();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const qualityConfig = getGraphicsQualityConfig(effectiveQuality);
    let renderer: THREE.WebGLRenderer;
    let animId = 0;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: qualityConfig.antialias,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setHasWebGlError(true);
      return;
    }

    const width = container.clientWidth || 240;
    const height = container.clientHeight || 240;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qualityConfig.secondaryMaxDpr));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = qualityConfig.secondaryShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const hemiLight = new THREE.HemisphereLight(0xfffaec, 0x8a9c7b, 1.1);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const sun = new THREE.DirectionalLight(0xfff3d6, 1.3);
    sun.position.set(4, 7, 5);
    sun.castShadow = qualityConfig.secondaryShadows;
    sun.shadow.mapSize.width = qualityConfig.secondaryShadowSize;
    sun.shadow.mapSize.height = qualityConfig.secondaryShadowSize;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdcebf5, 0.5);
    fill.position.set(-4, 4, -4);
    scene.add(fill);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.9, 0.04, 24),
      new THREE.MeshStandardMaterial({
        color: 0xede4d4,
        roughness: 0.85,
        metalness: 0.05,
      })
    );
    pedestal.position.y = -0.02;
    pedestal.receiveShadow = qualityConfig.secondaryShadows;
    scene.add(pedestal);

    let model: THREE.Group;
    try {
      model = createItemModel(itemId, variant);
    } catch {
      model = new THREE.Group();
    }

    const box = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    model.position.x = -center.x;
    model.position.z = -center.z;
    model.position.y = -box.min.y;

    const modelRoot = new THREE.Group();
    modelRoot.add(model);
    scene.add(modelRoot);

    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const distance = maxDim * 2.3;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    let cameraAngle = Math.PI / 4;
    let cameraElevation = 0.55;

    const updateCamera = () => {
      camera.position.x = distance * Math.cos(cameraAngle) * Math.cos(cameraElevation);
      camera.position.y = Math.max(0.4, distance * Math.sin(cameraElevation) + 0.2);
      camera.position.z = distance * Math.sin(cameraAngle) * Math.cos(cameraElevation);
      camera.lookAt(0, size.y * 0.35, 0);
    };
    updateCamera();

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let autoRotate = true;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      autoRotate = false;
      setIsInteracting(true);
      prevX = e.clientX;
      prevY = e.clientY;
      (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      cameraAngle -= dx * 0.015;
      cameraElevation = Math.max(0.15, Math.min(1.2, cameraElevation + dy * 0.01));
      updateCamera();
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      setIsInteracting(false);
      (e.target as HTMLElement)?.releasePointerCapture?.(e.pointerId);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', handlePointerDown);
    dom.addEventListener('pointermove', handlePointerMove);
    dom.addEventListener('pointerup', handlePointerUp);
    dom.addEventListener('pointercancel', handlePointerUp);

    let lastTime = performance.now();
    let isHidden = typeof document !== 'undefined' ? document.hidden : false;

    const animate = (time: number) => {
      if (isHidden) {
        animId = 0;
        return;
      }
      const dt = Math.min((time - lastTime) / 1000, 0.08);
      lastTime = time;

      if (autoRotate && !isDragging) {
        cameraAngle += dt * 0.45;
        updateCamera();
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      } else if (!isHidden && !animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(animate);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (!isHidden) {
      animId = requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animId) cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', handlePointerDown);
      dom.removeEventListener('pointermove', handlePointerMove);
      dom.removeEventListener('pointerup', handlePointerUp);
      dom.removeEventListener('pointercancel', handlePointerUp);
      disposeObject3D(scene, SHARED_MODEL_MATERIALS);
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, [itemId, variant, effectiveQuality]);

  if (hasWebGlError) {
    const fallbackSrc = getDecorationThumbnail(itemId, variant);
    return (
      <div className={`relative flex items-center justify-center bg-[#FAF6EE] rounded-2xl ${className}`}>
        <img src={fallbackSrc} alt="Decoration preview" className="w-3/4 h-3/4 object-contain" />
      </div>
    );
  }

  return (
    <div className={`relative select-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#FDFBF7] to-[#F3ECE1] border-2 border-[#D8CCBA] ${className}`}>
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute bottom-2 right-2 text-[10px] font-pixel text-[#8C7A65] bg-white/80 px-2 py-0.5 rounded-md pointer-events-none flex items-center gap-1 shadow-2xs">
        <RotateCw className={`w-3 h-3 ${isInteracting ? 'animate-spin' : ''}`} />
        <span>Drag to orbit</span>
      </div>
    </div>
  );
}
