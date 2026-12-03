"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ReactNode, useState } from "react";
import { productRoute } from "@/enums/route.enum";
import { FRAME_DETAILS } from "@/constants/frames";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

type Frame = (typeof FRAME_DETAILS)[number];
type ColourGroup = Frame["colorGroups"][number];

type FrameShowcaseProps = {
  frame: Frame;
  title: string;
  loupeNames: Record<string, string>;
};

type Item = { label: string; title: string; body: ReactNode; group?: ColourGroup; photo?: StaticImageData };

const PILL_BG = "bg-[rgb(232_232_237/0.72)] backdrop-blur-xl";
const BODY = "text-[17px] leading-[1.47] tracking-[-0.022em]";
const LINK_CHIP =
  "rounded-full border border-[#1d1d1f]/25 px-3.5 py-1.5 text-[14px] font-semibold text-[#1d1d1f] transition hover:border-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white";

const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const countWord = (count: number) => COUNT_WORDS[count] ?? String(count);
const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const listOf = (items: string[]) => items.join(", ").replace(/, ([^,]*)$/, " and $1");

const ChevronUp = () => (
  <svg viewBox="0 0 36 36" className="size-9 fill-current" aria-hidden>
    <path d="M12.5 20c0-.4.1-.8.4-1.1l5.5-5.5c.6-.6 1.5-.6 2.1 0l5.5 5.5c.6.6.6 1.5 0 2.1-.6.6-1.5.6-2.1 0L19.5 16.6 15 21c-.6.6-1.5.6-2.1 0-.3-.3-.4-.6-.4-1Z" transform="translate(-1.5 0)" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
    <circle cx="12" cy="12" r="11.3" className="fill-none stroke-[#1d1d1f]" />
    <path d="M12 7.5v9M7.5 12h9" className="stroke-[#1d1d1f]" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const buildItems = (frame: Frame, title: string, loupeNames: Record<string, string>): Item[] => {
  const [design, details] = frame.description;
  const [gallery1, gallery2, gallery3, gallery4] = frame.gallery;
  const colourItems = frame.colorGroups.map((group, index) => ({
    label: index === 0 ? "Colours" : capitalise(group.name.toLowerCase()),
    title: `${capitalise(group.name.toLowerCase())}.`,
    body: `Choose from ${countWord(group.colors.length)} ${index === 0 ? "gorgeous finishes" : "colours"}.`,
    group,
  }));

  return [
    ...colourItems,
    { label: "Design", title: "Design.", body: design, photo: gallery1 },
    ...(details ? [{ label: "Made for you", title: "Made for you.", body: details, photo: gallery2 }] : []),
    {
      label: "Loupe systems",
      title: `${capitalise(countWord(frame.loupes.length))} loupe systems.`,
      body: (
        <>
          {title} fits every loupe below, fitted and balanced to your prescription.
          <span className="mt-4 flex flex-wrap gap-2">
            {frame.loupes.map((slug) => (
              <Link key={slug} href={productRoute("loupes", slug)} className={LINK_CHIP}>
                {loupeNames[slug] ?? slug}
              </Link>
            ))}
          </span>
        </>
      ),
      photo: gallery3,
    },
    {
      label: `${capitalise(countWord(frame.sizes.length))} sizes`,
      title: `${capitalise(countWord(frame.sizes.length))} sizes.`,
      body: `${title} comes in ${listOf(frame.sizes)}, measured and fitted to your face by our specialist.`,
      photo: gallery4,
    },
    {
      label: "Accessories",
      title: "Accessories.",
      body: (
        <>
          Complete your loupe with lights and everyday essentials.
          <span className="mt-4 flex flex-wrap gap-2">
            {frame.accessories.map((accessory) => (
              <Link key={accessory.name} href={accessory.href} className={LINK_CHIP}>
                {accessory.name}
              </Link>
            ))}
          </span>
        </>
      ),
      photo: gallery1,
    },
  ];
};

export const FrameShowcase = ({ frame, title, loupeNames }: FrameShowcaseProps) => {
  const items = buildItems(frame, title, loupeNames);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(frame.colorGroups.map((group) => [group.name, group.colors[0].name])),
  );

  const current = items[active];
  const currentColour = current.group?.colors.find((colour) => colour.name === selected[current.group!.name]);
  const image = currentColour?.image ?? current.photo ?? frame.gallery[0];
  const isProduct = Boolean(current.group);

  return (
    <section id={frame.slug} className="scroll-mt-header bg-white text-[#1d1d1f]">
      <Container className="flex flex-col gap-12 py-20 sm:py-28">
        <div className="flex max-w-[41rem] flex-col gap-6">
          <h2 className="text-[40px] leading-[1.1] font-semibold min-[735px]:text-[48px] min-[735px]:leading-[1.083] min-[735px]:tracking-[-0.003em] min-[1069px]:text-[64px] min-[1069px]:leading-[1.0625] min-[1069px]:tracking-[-0.009em]">
            Take a closer look at {title}.
          </h2>
          {frame.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[19px] leading-[1.421] font-semibold tracking-[.012em] text-[#86868b] min-[735px]:text-[21px] min-[735px]:leading-[1.381] min-[735px]:tracking-[.011em]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="relative grid overflow-hidden rounded-[28px] bg-[#f5f5f7] lg:min-h-[46rem] lg:grid-cols-[minmax(0,32rem)_1fr]">
          <div className="relative aspect-8/5 lg:order-last lg:aspect-auto">
            <Image
              key={image.src}
              src={image}
              alt={currentColour ? `${title}, ${current.group!.name}: ${currentColour.name}` : title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn(
                "transition-[opacity,scale] duration-700 ease-out starting:scale-[1.03] starting:opacity-0",
                isProduct ? "object-contain mix-blend-multiply brightness-[1.02] p-4 lg:p-12" : "rounded-[28px] object-cover",
              )}
            />
          </div>

          <div className="flex items-center gap-8 px-5 pb-8 sm:px-8 lg:py-16 lg:pr-0 lg:pl-6">
            <div className="hidden shrink-0 flex-col gap-4 lg:flex">
              <button
                type="button"
                aria-label="Previous item"
                disabled={active === 0}
                onClick={() => setActive(active - 1)}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full text-[#1d1d1f] transition disabled:text-[#1d1d1f]/30",
                  PILL_BG,
                  "hover:bg-[rgb(232_232_237/0.92)]",
                )}
              >
                <ChevronUp />
              </button>
              <button
                type="button"
                aria-label="Next item"
                disabled={active === items.length - 1}
                onClick={() => setActive(active + 1)}
                className={cn(
                  "flex size-9 rotate-180 items-center justify-center rounded-full text-[#1d1d1f] transition disabled:text-[#1d1d1f]/30",
                  PILL_BG,
                  "hover:bg-[rgb(232_232_237/0.92)]",
                )}
              >
                <ChevronUp />
              </button>
            </div>

            <ul className="flex w-full flex-col items-start gap-3.5">
              {items.map((item, index) =>
                index === active ? (
                  <li
                    key={item.label}
                    className={cn(
                      "w-full max-w-[26.5rem] rounded-[28px] p-7 transition-[opacity,translate] duration-500 ease-out starting:translate-y-2 starting:opacity-0",
                      PILL_BG,
                    )}
                  >
                    <p className={cn(BODY, "text-[#1d1d1f]")}>
                      <strong className="font-semibold">{item.title}</strong> {item.body}
                      {item.group && currentColour && (
                        <>
                          {" "}
                          {title} shown in {currentColour.name}.
                        </>
                      )}
                    </p>
                    {item.group && (
                      <div className="mt-6 flex flex-wrap justify-center gap-3.5">
                        {item.group.colors.map((colour) => {
                          const isSelected = selected[item.group!.name] === colour.name;
                          return (
                            <button
                              key={colour.name}
                              type="button"
                              title={colour.name}
                              aria-label={colour.name}
                              aria-pressed={isSelected}
                              onClick={() => setSelected({ ...selected, [item.group!.name]: colour.name })}
                              className={cn(
                                "size-9 rounded-full border-[3px] transition",
                                isSelected ? "border-[#e8e8ed] ring-2 ring-[#1d1d1f]" : "border-transparent ring-1 ring-black/10",
                              )}
                              style={{ backgroundColor: colour.hex }}
                            />
                          );
                        })}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={false}
                      onClick={() => setActive(index)}
                      className={cn(
                        "flex items-center gap-3.5 rounded-full py-4 pr-7 pl-4 text-[17px] leading-[1.235] font-semibold tracking-[-0.022em] text-[#1d1d1f] transition hover:bg-[rgb(232_232_237/0.92)]",
                        PILL_BG,
                      )}
                    >
                      {item.group ? (
                        <span
                          className="size-6 rounded-full ring-1 ring-black/10"
                          style={{
                            backgroundColor: item.group.colors.find((colour) => colour.name === selected[item.group!.name])
                              ?.hex,
                          }}
                        />
                      ) : (
                        <PlusIcon />
                      )}
                      {item.label}
                    </button>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
