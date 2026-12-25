/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as THREE from 'three';
import { createItemModel, SHARED_MODEL_MATERIALS } from './proceduralModels';
import { disposeObject3D } from './dispose';

const MAX_CACHE_ENTRIES = 160;
const THUMBNAIL_SIZE = 144;
const FRAME_BUDGET_MS = 7;

// Bounded LRU cache for rendered 3D thumbnail URLs (blob: or data:)
const thumbnailCache = new Map<string, string>();
const blobUrls = new Set<string>();

interface QueueTask {
  key: string;
  itemId: string;
  variant?: string;
  resolves: Array<(url: string) => void>;
}

const pendingMap = new Map<string, QueueTask>();
const pendingQueue: QueueTask[] = [];
let isProcessingQueue = false;

let sharedRenderer: THREE.WebGLRenderer | null = null;
let sharedScene: THREE.Scene | null = null;
let sharedCamera: THREE.PerspectiveCamera | null = null;
let isRendererFailed = false;

// Reusable scratch objects (zero per-thumbnail allocations)
const _box = new THREE.Box3();
const _center = new THREE.Vector3();
const _size = new THREE.Vector3();

function getCacheKey(itemId: string, variant?: string): string {
  return variant && variant !== 'default' ? `${itemId}__${variant}` : itemId;
}

function setCachedUrl(key: string, url: string, isBlob: boolean): void {
  if (thumbnailCache.has(key)) {
    thumbnailCache.delete(key);
  }
  while (thumbnailCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = thumbnailCache.keys().next().value;
    if (!oldestKey) break;
    const oldestUrl = thumbnailCache.get(oldestKey);
    thumbnailCache.delete(oldestKey);
    if (oldestUrl && blobUrls.has(oldestUrl)) {
      URL.revokeObjectURL(oldestUrl);
      blobUrls.delete(oldestUrl);
    }
  }
  thumbnailCache.set(key, url);
  if (isBlob) {
    blobUrls.add(url);
  }
}

export function clearThumbnailCache(): void {
  blobUrls.forEach((url) => URL.revokeObjectURL(url));
  blobUrls.clear();
  thumbnailCache.clear();
}

function initSharedRenderer(): boolean {
  if (sharedRenderer && sharedScene && sharedCamera) return true;
  if (isRendererFailed || typeof window === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    canvas.width = THUMBNAIL_SIZE;
    canvas.height = THUMBNAIL_SIZE;

    sharedRenderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: 'low-power',
    });

    sharedRenderer.setSize(THUMBNAIL_SIZE, THUMBNAIL_SIZE, false);
    sharedRenderer.setPixelRatio(1);
    sharedRenderer.outputColorSpace = THREE.SRGBColorSpace;
    sharedRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    sharedRenderer.toneMappingExposure = 1.15;

    sharedScene = new THREE.Scene();

    const hemiLight = new THREE.HemisphereLight(0xfffaee, 0x93a388, 1.2);
    hemiLight.position.set(0, 10, 0);
    sharedScene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e0, 1.4);
    keyLight.position.set(4, 6, 5);
    sharedScene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdcebf5, 0.6);
    rimLight.position.set(-4, 3, -4);
    sharedScene.add(rimLight);

    sharedCamera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);

    return true;
  } catch (err) {
    console.warn('Failed to initialize 3D thumbnail renderer, using fallback:', err);
    isRendererFailed = true;
    return false;
  }
}

function renderModelToDataUrlSync(itemId: string, variant?: string): string {
  const ready = initSharedRenderer();
  if (!ready || !sharedRenderer || !sharedScene || !sharedCamera) {
    return createSvgFallback(itemId);
  }

  let model: THREE.Group | null = null;
  try {
    model = createItemModel(itemId, variant);
    sharedScene.add(model);

    _box.setFromObject(model);
    _box.getCenter(_center);
    _box.getSize(_size);
    model.position.sub(_center);

    const maxDim = Math.max(_size.x, _size.y, _size.z, 0.4);
    const distance = maxDim * 2.35;

    sharedCamera.position.set(distance * 0.88, distance * 0.72, distance * 0.95);
    sharedCamera.lookAt(0, 0, 0);
    sharedCamera.updateProjectionMatrix();

    sharedRenderer.render(sharedScene, sharedCamera);
    return sharedRenderer.domElement.toDataURL('image/png');
  } catch (err) {
    console.warn(`Could not render 3D preview for ${itemId}:`, err);
    return createSvgFallback(itemId);
  } finally {
    if (model && sharedScene) {
      sharedScene.remove(model);
      disposeObject3D(model, SHARED_MODEL_MATERIALS);
    }
  }
}

function renderModelToUrlAsync(itemId: string, variant?: string): Promise<string> {
  const ready = initSharedRenderer();
  if (!ready || !sharedRenderer || !sharedScene || !sharedCamera) {
    return Promise.resolve(createSvgFallback(itemId));
  }

  let model: THREE.Group | null = null;
  try {
    model = createItemModel(itemId, variant);
    sharedScene.add(model);

    _box.setFromObject(model);
    _box.getCenter(_center);
    _box.getSize(_size);
    model.position.sub(_center);

    const maxDim = Math.max(_size.x, _size.y, _size.z, 0.4);
    const distance = maxDim * 2.35;

    sharedCamera.position.set(distance * 0.88, distance * 0.72, distance * 0.95);
    sharedCamera.lookAt(0, 0, 0);
    sharedCamera.updateProjectionMatrix();

    sharedRenderer.render(sharedScene, sharedCamera);

    const canvas = sharedRenderer.domElement;
    if (typeof canvas.toBlob === 'function') {
      return new Promise<string>((resolve) => {
        try {
          canvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              resolve(url);
            } else {
              resolve(canvas.toDataURL('image/png'));
            }
          }, 'image/png');
        } catch {
          resolve(canvas.toDataURL('image/png'));
        }
      });
    }

    return Promise.resolve(canvas.toDataURL('image/png'));
  } catch (err) {
    console.warn(`Could not render 3D preview for ${itemId}:`, err);
    return Promise.resolve(createSvgFallback(itemId));
  } finally {
    if (model && sharedScene) {
      sharedScene.remove(model);
      disposeObject3D(model, SHARED_MODEL_MATERIALS);
    }
  }
}

function scheduleNextBatch(): void {
  if (isProcessingQueue || pendingQueue.length === 0) return;
  isProcessingQueue = true;

  const runBatch = () => {
    const start = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const step = async () => {
      while (pendingQueue.length > 0) {
        const task = pendingQueue.shift()!;
        pendingMap.delete(task.key);

        const cached = thumbnailCache.get(task.key);
        if (cached) {
          task.resolves.forEach((fn) => fn(cached));
        } else {
          const url = await renderModelToUrlAsync(task.itemId, task.variant);
          setCachedUrl(task.key, url, url.startsWith('blob:'));
          task.resolves.forEach((fn) => fn(url));
        }

        const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - start;
        if (elapsed >= FRAME_BUDGET_MS) {
          break;
        }
      }

      isProcessingQueue = false;
      if (pendingQueue.length > 0) {
        scheduleNextBatch();
      }
    };

    void step();
  };

  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(runBatch);
  } else {
    setTimeout(runBatch, 0);
  }
}

/**
 * Checks whether a 3D thumbnail is already cached in memory.
 */
export function getCachedDecorationThumbnail(itemId: string, variant?: string): string | null {
  const key = getCacheKey(itemId, variant);
  const existing = thumbnailCache.get(key);
  if (!existing) return null;
  // Touch LRU order
  thumbnailCache.delete(key);
  thumbnailCache.set(key, existing);
  return existing;
}

/**
 * Enqueues a non-blocking 3D thumbnail render inside a budgeted async frame queue.
 * Eliminates UI freezes when opening large decoration catalogs.
 */
export function requestDecorationThumbnail(itemId: string, variant?: string): Promise<string> {
  const key = getCacheKey(itemId, variant);
  const cached = getCachedDecorationThumbnail(itemId, variant);
  if (cached) {
    return Promise.resolve(cached);
  }

  return new Promise<string>((resolve) => {
    const existingTask = pendingMap.get(key);
    if (existingTask) {
      existingTask.resolves.push(resolve);
    } else {
      const task: QueueTask = {
        key,
        itemId,
        variant,
        resolves: [resolve],
      };
      pendingMap.set(key, task);
      pendingQueue.push(task);
    }
    scheduleNextBatch();
  });
}

/**
 * Synchronous helper preserved for error-fallback cases; prefers cached URL or cleans up model immediately.
 */
export function getDecorationThumbnail(itemId: string, variant?: string): string {
  const cached = getCachedDecorationThumbnail(itemId, variant);
  if (cached) return cached;

  const dataUrl = renderModelToDataUrlSync(itemId, variant);
  setCachedUrl(getCacheKey(itemId, variant), dataUrl, false);
  return dataUrl;
}

/**
 * Clean SVG placeholder/fallback with pastel styling before async 3D snapshot completes or if WebGL fails
 */
export function createSvgFallback(itemId: string): string {
  const isPlant =
    itemId.includes('flower') ||
    itemId.includes('tree') ||
    itemId.includes('shrub') ||
    itemId.includes('monstera') ||
    itemId.includes('plant');
  const isPet = itemId.includes('pet');
  const isCafe = itemId.includes('cafe') || itemId.includes('coffee') || itemId.includes('tea');

  let iconEmoji = '🏡';
  if (isPlant) iconEmoji = '🌿';
  else if (isPet) iconEmoji = '🐾';
  else if (isCafe) iconEmoji = '☕';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144">
    <rect width="144" height="144" rx="16" fill="#F8F4EC"/>
    <circle cx="72" cy="72" r="42" fill="#ECE4D4"/>
    <text x="72" y="84" font-size="38" text-anchor="middle" font-family="sans-serif">${iconEmoji}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
