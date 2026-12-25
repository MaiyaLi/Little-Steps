/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GraphicsQualityPreset = 'high' | 'balanced' | 'performance';

export interface GraphicsQualityConfig {
  preset: GraphicsQualityPreset;
  maxDpr: number;
  antialias: boolean;
  shadowsEnabled: boolean;
  shadowMapSize: number;
  terrainSegments: number;
  maxBackgroundTrees: number;
  showClouds: boolean;
  crownFadeEnabled: boolean;
  secondaryMaxDpr: number;
  secondaryShadows: boolean;
  secondaryShadowSize: number;
  thumbnailSize: number;
}

export function normalizeGraphicsQuality(
  value: unknown,
  fallback?: GraphicsQualityPreset
): GraphicsQualityPreset {
  if (value === 'high' || value === 'balanced' || value === 'performance') {
    return value;
  }
  if (value === 'low') {
    return 'performance';
  }
  return fallback ?? detectDefaultGraphicsQuality();
}

export function detectDefaultGraphicsQuality(): GraphicsQualityPreset {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'balanced';
  }

  const nav = navigator as Navigator & { deviceMemory?: number; hardwareConcurrency?: number };
  const ua = nav.userAgent || '';
  const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isCoarsePointer =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const isNarrowScreen = window.innerWidth > 0 && window.innerWidth <= 900;
  const isMobileDevice = isMobileUa || (isCoarsePointer && isNarrowScreen);

  const memoryGb = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined;

  if (
    (memoryGb !== undefined && memoryGb <= 3) ||
    (cores !== undefined && cores <= 4 && isMobileDevice)
  ) {
    return 'performance';
  }

  if (isMobileDevice || (memoryGb !== undefined && memoryGb <= 6)) {
    return 'balanced';
  }

  return 'high';
}

export function getGraphicsQualityConfig(preset: GraphicsQualityPreset): GraphicsQualityConfig {
  switch (preset) {
    case 'performance':
      return {
        preset: 'performance',
        maxDpr: 1.0,
        antialias: false,
        shadowsEnabled: false,
        shadowMapSize: 512,
        terrainSegments: 72,
        maxBackgroundTrees: 48,
        showClouds: false,
        crownFadeEnabled: false,
        secondaryMaxDpr: 1.0,
        secondaryShadows: false,
        secondaryShadowSize: 512,
        thumbnailSize: 128,
      };
    case 'balanced':
      return {
        preset: 'balanced',
        maxDpr: 1.5,
        antialias: true,
        shadowsEnabled: true,
        shadowMapSize: 1024,
        terrainSegments: 96,
        maxBackgroundTrees: 72,
        showClouds: true,
        crownFadeEnabled: true,
        secondaryMaxDpr: 1.35,
        secondaryShadows: true,
        secondaryShadowSize: 512,
        thumbnailSize: 144,
      };
    case 'high':
    default:
      return {
        preset: 'high',
        maxDpr: 2.0,
        antialias: true,
        shadowsEnabled: true,
        shadowMapSize: 2048,
        terrainSegments: 128,
        maxBackgroundTrees: 96,
        showClouds: true,
        crownFadeEnabled: true,
        secondaryMaxDpr: 1.75,
        secondaryShadows: true,
        secondaryShadowSize: 1024,
        thumbnailSize: 160,
      };
  }
}
