"use client";

import { useEffect, useState } from "react";

interface MotionPhotoStackProps {
  fotos: string[];
  alt: string;
  width: number;
  height: number;
  /** Controlled index (e.g., product detail carousel or hero slideshow) */
  activeIndex?: number;
  /** Continuously slow-cycle through photos like a subtle fashion GIF */
  autoCycle?: boolean;
  /** Slow-cycle while hovered (ProductCard) */
  cycleOnHover?: boolean;
  /** External hover state when parent card handles hover */
  hovered?: boolean;
  /** Interval between automatic frames in ms */
  intervalMs?: number;
  /** Crossfade + motion blur duration in ms */
  durationMs?: number;
  /** Disable animation */
  disabled?: boolean;
  /** Dim with subtle grayscale for sold items without clashing with blur filter */
  grayscale?: boolean;
  /** Additional image classes (e.g. object-top) */
  imgClassName?: string;
  priority?: boolean;
}

export function MotionPhotoStack({
  fotos,
  alt,
  width,
  height,
  activeIndex: controlledIndex,
  autoCycle = false,
  cycleOnHover = false,
  hovered = false,
  intervalMs = 3800,
  durationMs = 1500,
  disabled = false,
  grayscale = false,
  imgClassName = "",
  priority = false,
}: MotionPhotoStackProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const count = fotos.length;

  // Auto-cycle mode ("Disponibles ahora" spotlight)
  useEffect(() => {
    if (disabled || !autoCycle || count <= 1 || controlledIndex !== undefined) {
      return;
    }
    const id = setInterval(() => {
      setInternalIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [disabled, autoCycle, count, intervalMs, controlledIndex]);

  // Hover-cycle mode (ProductCard)
  useEffect(() => {
    if (disabled || !cycleOnHover || count <= 1 || controlledIndex !== undefined) {
      return;
    }
    if (!hovered) {
      setInternalIndex(0);
      return;
    }
    setInternalIndex(1);
    if (count <= 2) return;
    const id = setInterval(() => {
      setInternalIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [disabled, cycleOnHover, hovered, count, intervalMs, controlledIndex]);

  const currentIdx =
    controlledIndex !== undefined
      ? controlledIndex % Math.max(1, count)
      : internalIndex;

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {fotos.map((src, idx) => {
        const isActive = idx === currentIdx;
        const isPrevious = idx === (currentIdx - 1 + count) % count;
        const eagerLoad = priority || autoCycle || hovered;

        return (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={idx === 0 ? alt : `${alt} — vista ${idx + 1}`}
            width={width}
            height={height}
            loading={eagerLoad ? "eager" : "lazy"}
            fetchPriority={priority && idx === 0 ? "high" : undefined}
            style={{
              transitionDuration: `${durationMs}ms`,
              opacity: isActive ? 1 : 0,
              filter: `${grayscale ? "grayscale(65%) " : ""}${
                isActive ? "blur(0px)" : "blur(10px)"
              }`,
              transform: isActive
                ? "scale(1.01) translateX(0px)"
                : isPrevious
                ? "scale(1.08) translateX(-10px)"
                : "scale(1.08) translateX(10px)",
            }}
            className={`motion-photo-layer absolute inset-0 h-full w-full object-cover ${
              isActive ? "z-10" : "z-0 pointer-events-none"
            } ${imgClassName}`}
          />
        );
      })}
    </div>
  );
}
