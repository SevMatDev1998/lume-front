"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ZOOM_STEPS } from "@/constants/magnifications";
import { productRoute } from "@/enums/route.enum";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils/cn";

const LAST = ZOOM_STEPS.length - 1;

const formatZoom = (value: number) => `${value.toFixed(1)}×`;

export const ZoomViewer = () => {
  const t = useTranslations("viewer.zoom");
  const [active, setActive] = useState(0);
  const current = ZOOM_STEPS[active];
  const progress = (active / LAST) * 100;

  return (
    <div className="flex flex-col gap-8">
      <div className="relative flex flex-col gap-3">
        <div
          role="img"
          aria-label={t("label")}
          className="relative aspect-square overflow-hidden rounded-2xl bg-white select-none sm:aspect-video"
        >
          {ZOOM_STEPS.map((step, index) => (
            <Image
              key={step.value}
              src={step.image}
              alt=""
              fill
              unoptimized
              loading="eager"
              draggable={false}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className={cn(
                "object-contain p-[6%] transition-opacity duration-500 sm:px-0 sm:py-[4%]",
                index === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 sm:absolute sm:bottom-4 sm:left-4">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl bg-ink px-4 py-2.5 text-white sm:bg-ink/85 sm:px-5 sm:py-3 sm:backdrop-blur-md">
            <b className="text-2xl font-semibold tabular-nums sm:text-4xl">
              {formatZoom(current.value)}
            </b>
            {current.loupes.map(({ slug, name }) => (
              <Link
                key={slug}
                href={productRoute("loupes", slug)}
                className="text-sm underline underline-offset-4 hover:no-underline sm:text-base"
              >
                {name}
              </Link>
            ))}
          </span>
          <span className="shrink-0 rounded-full bg-soft px-4 py-1.5 text-sm text-muted sm:hidden">
            {t("simulated")}
          </span>
        </div>
        <span className="absolute top-4 right-4 rounded-full bg-black/45 px-4 py-1.5 text-sm text-white backdrop-blur-md max-sm:hidden">
          {t("simulated")}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-xl font-semibold">
            {t("title", {
              from: formatZoom(ZOOM_STEPS[0].value),
              to: formatZoom(ZOOM_STEPS[LAST].value),
            })}
          </p>
          <p className="text-[17px] leading-[1.6] font-light text-muted">
            {t("text")}
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <input
            type="range"
            min={0}
            max={LAST}
            step={1}
            value={active}
            aria-label={t("magnification")}
            aria-valuetext={t("times", { value: current.value.toFixed(1) })}
            onChange={(event) => setActive(Number(event.target.value))}
            style={{
              background: `linear-gradient(to right, var(--color-ink) ${progress}%, var(--color-line) ${progress}%)`,
            }}
            className="h-1 w-full cursor-pointer appearance-none rounded-full accent-ink [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink"
          />
          <div className="grid grid-cols-6 gap-y-1 sm:flex sm:justify-between">
            {ZOOM_STEPS.map((step, index) => (
              <button
                key={step.value}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-full px-1.5 py-1.5 text-xs font-medium tabular-nums transition-colors sm:px-2 sm:text-sm",
                  index === active
                    ? "bg-ink text-page"
                    : "text-muted hover:text-ink",
                )}
              >
                {step.value.toFixed(1)}×
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
