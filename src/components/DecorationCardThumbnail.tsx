/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  createSvgFallback,
  getCachedDecorationThumbnail,
  requestDecorationThumbnail,
} from '../3d/thumbnailRenderer';

interface DecorationCardThumbnailProps {
  itemId: string;
  variant?: string;
  alt: string;
  className?: string;
}

export function DecorationCardThumbnail({
  itemId,
  variant,
  alt,
  className = '',
}: DecorationCardThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackSrc = useMemo(() => createSvgFallback(itemId), [itemId]);
  const [thumbnailSrc, setThumbnailSrc] = useState<string>(
    () => getCachedDecorationThumbnail(itemId, variant) || fallbackSrc
  );
  const [isVisible, setIsVisible] = useState<boolean>(
    () => typeof IntersectionObserver === 'undefined' || Boolean(getCachedDecorationThumbnail(itemId, variant))
  );

  // Reset immediately when itemId/variant changes
  useEffect(() => {
    const cached = getCachedDecorationThumbnail(itemId, variant);
    if (cached) {
      setThumbnailSrc(cached);
      setIsVisible(true);
    } else {
      setThumbnailSrc(fallbackSrc);
    }
  }, [itemId, variant, fallbackSrc]);

  // Observe visibility so offscreen cards defer WebGL work until scrolled near view
  useEffect(() => {
    const cached = getCachedDecorationThumbnail(itemId, variant);
    if (cached) return;

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '160px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [itemId, variant]);

  // Enqueue non-blocking 3D render once visible
  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;

    const cached = getCachedDecorationThumbnail(itemId, variant);
    if (cached) {
      setThumbnailSrc(cached);
      return;
    }

    requestDecorationThumbnail(itemId, variant).then((url) => {
      if (!cancelled) {
        setThumbnailSrc(url);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isVisible, itemId, variant]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#FDFBF7] to-[#F4EEE3] border border-[#E3D8C8] ${className}`}
    >
      <img
        src={thumbnailSrc}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-contain p-1.5 transition-transform duration-200 group-hover:scale-105"
        onError={(e) => {
          const target = e.currentTarget;
          if (target.src !== fallbackSrc) {
            target.src = fallbackSrc;
          } else {
            target.style.display = 'none';
          }
        }}
      />
    </div>
  );
}
