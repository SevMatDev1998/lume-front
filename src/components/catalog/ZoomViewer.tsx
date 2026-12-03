"use client";

import Image from "next/image";
import { PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { ZOOM_LABELS, ZOOM_LAYERS, ZOOM_MARKS, ZOOM_RANGE } from "@/constants/magnifications";
import { cn } from "@/utils/cn";

const BASE_WIDTH = 1000;
const BASE = ZOOM_LAYERS[0];
const BASE_MAGNIFICATION = BASE.magnification;
const ASPECT = BASE.image.height / BASE.image.width;

const smoothstep = (value: number) => {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
};

const layerOpacity = (index: number, magnification: number) => {
  if (index === 0) return 1;
  const [from, to] = ZOOM_LAYERS[index].fadeIn;
  return smoothstep((magnification - from) / Math.max(0.01, to - from));
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const formatZoom = (value: number) => `${value.toFixed(1)}×`;

export const ZoomViewer = () => {
  const [value, setValue] = useState(ZOOM_RANGE.min);
  const valueRef = useRef(value);
  const pointRef = useRef({ x: 0.5, y: 0.5 });
  const draggingRef = useRef(false);
  const viewRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLImageElement | null)[]>([]);
  const frameRef = useRef(0);

  const draw = useCallback(() => {
    const view = viewRef.current;
    if (!view?.clientWidth) return;

    const magnification = valueRef.current;
    const viewWidth = view.clientWidth;
    const viewHeight = view.clientHeight;
    const size = Math.max(viewWidth, viewHeight / ASPECT);
    const boxWidth = size * (magnification / BASE_MAGNIFICATION);
    const boxHeight = boxWidth * ASPECT;
    const originX = pointRef.current.x * viewWidth;
    const originY = pointRef.current.y * viewHeight;
    let focusX = 0.5 + (originX - viewWidth / 2) / size;
    let focusY = 0.5 + (originY - viewHeight / 2) / (size * ASPECT);
    const opacities = ZOOM_LAYERS.map((_, index) => layerOpacity(index, magnification));

    const topLayer = opacities.findLastIndex((opacity, index) => index > 0 && opacity > 0);
    if (topLayer > 0) {
      const layer = ZOOM_LAYERS[topLayer];
      const half = 0.5 / (layer.magnification / BASE_MAGNIFICATION);
      const [centerX, centerY] = layer.center;
      const visibleWidth = viewWidth / boxWidth;
      const visibleHeight = viewHeight / boxHeight;
      const startX = focusX - originX / boxWidth;
      const startY = focusY - originY / boxHeight;
      const fitX =
        visibleWidth <= 2 * half
          ? clamp(startX, centerX - half, centerX + half - visibleWidth)
          : centerX - visibleWidth / 2;
      const fitY =
        visibleHeight <= 2 * half
          ? clamp(startY, centerY - half, centerY + half - visibleHeight)
          : centerY - visibleHeight / 2;
      focusX += (fitX - startX) * opacities[topLayer];
      focusY += (fitY - startY) * opacities[topLayer];
    }

    ZOOM_LAYERS.forEach((layer, index) => {
      const element = layerRefs.current[index];
      if (!element) return;
      const scale = layer.magnification / BASE_MAGNIFICATION;
      const [centerX, centerY] = layer.center;
      const left = originX + (centerX - 0.5 / scale - focusX) * boxWidth;
      const top = originY + (centerY - 0.5 / scale - focusY) * boxHeight;
      const opacity = opacities[index];
      element.style.transform = `translate(${left.toFixed(2)}px, ${top.toFixed(2)}px) scale(${(boxWidth / scale / BASE_WIDTH).toFixed(5)})`;
      element.style.opacity = opacity.toFixed(3);
      element.style.visibility = opacity > 0 ? "visible" : "hidden";
      element.style.filter = opacity > 0 && opacity < 1 ? `blur(${((1 - opacity) * 1.5).toFixed(2)}px)` : "none";
    });
  }, []);

  const update = useCallback(
    (next: number) => {
      valueRef.current = next;
      setValue(next);
      draw();
    },
    [draw],
  );

  const animateTo = useCallback(
    (target: number) => {
      cancelAnimationFrame(frameRef.current);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        update(target);
        return;
      }
      const from = valueRef.current;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / 650);
        update(from + (target - from) * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frameRef.current = requestAnimationFrame(step);
      };
      frameRef.current = requestAnimationFrame(step);
    },
    [update],
  );

  useEffect(() => {
    draw();
    addEventListener("resize", draw);
    return () => {
      removeEventListener("resize", draw);
      cancelAnimationFrame(frameRef.current);
    };
  }, [draw]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => animateTo(ZOOM_RANGE.intro), 400);
      },
      { threshold: 0.5 },
    );
    observer.observe(view);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [animateTo]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" && !draggingRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointRef.current = {
      x: clamp((event.clientX - rect.left) / rect.width, 0.05, 0.95),
      y: clamp((event.clientY - rect.top) / rect.height, 0.1, 0.9),
    };
    draw();
  };

  const label = ZOOM_LABELS.findLast((item) => value >= item.from)?.label;
  const progress = ((value - ZOOM_RANGE.min) / (ZOOM_RANGE.max - ZOOM_RANGE.min)) * 100;

  return (
    <div className="flex flex-col gap-8">
      <div
        ref={viewRef}
        role="img"
        aria-label="Simulated view through the loupe at the selected magnification"
        onPointerMove={handlePointerMove}
        onPointerDown={(event) => {
          draggingRef.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-video cursor-crosshair overflow-hidden rounded-2xl bg-soft select-none"
      >
        {ZOOM_LAYERS.map((layer, index) => (
          <Image
            key={layer.image.src}
            ref={(element) => {
              layerRefs.current[index] = element;
            }}
            src={layer.image}
            alt=""
            unoptimized
            loading="eager"
            draggable={false}
            onLoad={draw}
            style={{ width: BASE_WIDTH, visibility: index === 0 ? "visible" : "hidden" }}
            className="absolute top-0 left-0 h-auto max-w-none origin-top-left will-change-transform"
          />
        ))}
        <span className="absolute bottom-4 left-4 flex items-baseline gap-3 rounded-xl bg-black/45 px-5 py-3 text-white backdrop-blur-md">
          <b className="text-3xl font-semibold tabular-nums sm:text-4xl">{formatZoom(value)}</b>
          <span className="text-sm sm:text-base">{label}</span>
        </span>
        <span className="absolute top-4 right-4 rounded-full bg-black/45 px-4 py-1.5 text-sm text-white backdrop-blur-md">
          Simulated view
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-2">
          <p className="text-xl font-semibold">
            Continuous zoom, {formatZoom(ZOOM_RANGE.min)} to {ZOOM_RANGE.max}×
          </p>
          <p className="text-[17px] leading-[1.6] font-light text-muted">
            Drag the slider to zoom without steps or lens changes. On a computer, move over the
            image to look around.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <input
            type="range"
            min={ZOOM_RANGE.min}
            max={ZOOM_RANGE.max}
            step={0.1}
            value={value}
            aria-label="Magnification"
            aria-valuetext={`${value.toFixed(1)} times`}
            onChange={(event) => {
              cancelAnimationFrame(frameRef.current);
              update(Number(event.target.value));
            }}
            style={{
              background: `linear-gradient(to right, var(--color-ink) ${progress}%, var(--color-line) ${progress}%)`,
            }}
            className="h-1 w-full cursor-pointer appearance-none rounded-full accent-ink [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink"
          />
          <div className="flex justify-between">
            {ZOOM_MARKS.map((mark) => (
              <button
                key={mark}
                type="button"
                aria-pressed={Math.abs(mark - value) < 0.05}
                onClick={() => animateTo(mark)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium tabular-nums transition-colors",
                  Math.abs(mark - value) < 0.05 ? "bg-ink text-page" : "text-muted hover:text-ink",
                )}
              >
                {mark}×
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
