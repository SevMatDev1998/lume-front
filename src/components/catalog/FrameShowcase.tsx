"use client";

import Image, { StaticImageData } from "next/image";
import { Link } from "@/i18n/navigation";
import { useMessages, useTranslations, type Messages } from "next-intl";
import { ReactNode, useState } from "react";
import { productRoute } from "@/enums/route.enum";
import { FrameDetail } from "@/types";
import { optionLabel } from "@/utils/catalog";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

type ColourGroup = FrameDetail["colorGroups"][number];

type FrameShowcaseProps = {
  frame: FrameDetail;
  title: string;
  loupeNames: Record<string, string>;
};

type Item = { label: string; title: string; body: ReactNode; group?: ColourGroup; photo?: StaticImageData };

const PILL_BG = "bg-[rgb(232_232_237/0.72)] backdrop-blur-xl";
const BODY =
  "text-[14px] leading-[1.4286] tracking-[-0.016em] lg:text-[19px] lg:leading-[1.42] lg:tracking-[-0.018em]";
const ROUND_BUTTON =
  "flex size-9 items-center justify-center rounded-full text-[#1d1d1f] transition hover:bg-[rgb(232_232_237/0.92)] disabled:text-[#1d1d1f]/30";
const SIZE_CHIP =
  "rounded-full border border-[#1d1d1f]/25 px-3.5 py-1.5 text-[14px] font-semibold text-[#1d1d1f] lg:px-4 lg:text-[17px]";
const LINK_CHIP = cn(SIZE_CHIP, "transition hover:border-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white");

const ChevronUp = () => (
  <svg viewBox="0 0 36 36" className="size-9 fill-current" aria-hidden>
    <path d="M12.5 20c0-.4.1-.8.4-1.1l5.5-5.5c.6-.6 1.5-.6 2.1 0l5.5 5.5c.6.6.6 1.5 0 2.1-.6.6-1.5.6-2.1 0L19.5 16.6 15 21c-.6.6-1.5.6-2.1 0-.3-.3-.4-.6-.4-1Z" transform="translate(-1.5 0)" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" className="stroke-current" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
    <circle cx="12" cy="12" r="11.3" className="fill-none stroke-[#1d1d1f]" />
    <path d="M12 7.5v9M7.5 12h9" className="stroke-[#1d1d1f]" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

type BuildItemsInput = FrameShowcaseProps & { t: ReturnType<typeof useTranslations<"viewer.frame">>; messages: Messages };

const buildItems = ({ frame, title, loupeNames, t, messages }: BuildItemsInput): Item[] => {
  const [gallery1, , gallery3, gallery4, accessoriesPhoto = gallery1] = frame.gallery;
  const colourItems = frame.colorGroups.map((group, index) => ({
    label: index === 0 ? t("colours") : group.name,
    title: t("heading", { title: group.name }),
    body: t(index === 0 ? "chooseFinish" : "chooseColour", { count: group.colors.length }),
    group,
  }));

  return [
    ...colourItems,
    { label: t("design"), title: t("heading", { title: t("design") }), body: frame.description, photo: gallery1 },
    {
      label: t("loupeSystems"),
      title: t("heading", { title: t("loupeSystemsCount", { count: frame.loupes.length }) }),
      body: (
        <>
          {t("fits", { title })}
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
      label: t("sizes"),
      title: t("heading", { title: t("sizes") }),
      body: (
        <span className="mt-4 flex flex-wrap gap-2">
          {frame.sizes.map((size) => (
            <span key={size} className={SIZE_CHIP}>
              {optionLabel(messages.options, size)}
            </span>
          ))}
        </span>
      ),
      photo: gallery4,
    },
    {
      label: t("accessories"),
      title: t("heading", { title: t("accessories") }),
      body: (
        <>
          {t("accessoriesText")}
          <span className="mt-4 flex flex-wrap gap-2">
            {frame.accessories.map((accessory) => (
              <Link
                key={accessory.name}
                href={accessory.href}
                className={cn(
                  LINK_CHIP,
                  "inline-flex min-h-[46px] items-center gap-2 py-1 pr-3.5 text-[14px] leading-[1.286] tracking-[-0.016em] lg:min-h-[58px] lg:gap-2.5 lg:pr-5 lg:text-[17px] lg:leading-[1.235] lg:tracking-[-0.022em]",
                  accessory.image ? "pl-1 lg:pl-1" : "pl-3.5 lg:pl-5",
                )}
              >
                {accessory.image && (
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-white lg:size-12">
                    <Image src={accessory.image} alt="" fill unoptimized sizes="48px" className="object-contain p-1" />
                  </span>
                )}
                {accessory.name}
              </Link>
            ))}
          </span>
        </>
      ),
      photo: accessoriesPhoto,
    },
  ];
};

export const FrameShowcase = ({ frame, title, loupeNames }: FrameShowcaseProps) => {
  const t = useTranslations("viewer.frame");
  const tCommon = useTranslations("common");
  const messages = useMessages();
  const colourName = (name: string) => optionLabel(messages.options, name);
  const items = buildItems({ frame, title, loupeNames, t, messages });
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(frame.colorGroups.map((group) => [group.name, group.colors[0].name])),
  );

  const current = items[active];
  const currentColour = current.group?.colors.find((colour) => colour.name === selected[current.group!.name]);
  const image = currentColour?.image ?? current.photo ?? frame.gallery[0];
  const isProduct = Boolean(current.group);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const select = (index: number) => {
    if (index === active || closing) return;
    setClosing(true);
    setTimeout(() => {
      setActive(index);
      setClosing(false);
    }, 250);
  };

  const openItem = (index: number) => {
    setActive(index);
    setOpen(true);
  };

  const renderIcon = (item: Item) =>
    item.group ? (
      <span
        className="size-6 rounded-full ring-1 ring-black/10"
        style={{ backgroundColor: item.group.colors.find((colour) => colour.name === selected[item.group!.name])?.hex }}
      />
    ) : (
      <PlusIcon />
    );

  const renderCard = (item: Item) => (
    <>
      <p className={cn(BODY, "text-[#1d1d1f]")}>
        <strong className="font-semibold">{item.title}</strong> {item.body}
        {item.group && currentColour && ` ${t("shown", { title, colour: colourName(currentColour.name) })}`}
      </p>
      {item.group && (
        <div className="mt-6 flex flex-wrap justify-center gap-3.5">
          {item.group.colors.map((colour) => {
            const isSelected = selected[item.group!.name] === colour.name;
            return (
              <button
                key={colour.name}
                type="button"
                title={colourName(colour.name)}
                aria-label={colourName(colour.name)}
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
    </>
  );

  return (
    <section id={frame.slug} className="scroll-mt-header bg-white text-[#1d1d1f]">
      <Container className="flex flex-col gap-12 py-20 sm:py-28">
        <div className="flex max-w-[41rem] flex-col gap-6">
          <h2 className="text-[40px] leading-[1.1] font-semibold min-[735px]:text-[48px] min-[735px]:leading-[1.083] min-[735px]:tracking-[-0.003em] min-[1069px]:text-[64px] min-[1069px]:leading-[1.0625] min-[1069px]:tracking-[-0.009em]">
            {t("closer", { title })}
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

        <div className="relative -mx-4 flex h-[min(85svh,44rem)] flex-col overflow-hidden rounded-[28px] bg-[#f5f5f7] sm:mx-0 lg:grid lg:h-auto lg:min-h-[46rem] lg:grid-cols-[minmax(0,32rem)_1fr]">
          <div className="relative min-h-0 flex-1 after:absolute after:inset-x-0 after:bottom-0 after:h-20 after:bg-linear-to-t after:from-[#f5f5f7] lg:order-last lg:after:hidden">
            <Image
              key={image.src}
              src={image}
              alt={currentColour ? `${title}, ${current.group!.name}: ${colourName(currentColour.name)}` : title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn(
                "transition-[opacity,scale] duration-700 ease-out starting:scale-[1.03] starting:opacity-0",
                isProduct
                  ? "object-contain mix-blend-multiply brightness-[1.02] p-6 lg:p-12"
                  : "object-cover lg:rounded-[28px]",
              )}
            />
          </div>

          <div className="relative -mt-6 flex shrink-0 flex-col items-center gap-3 pb-5 lg:hidden">
            {open ? (
              <>
                <div
                  key={active}
                  className={cn(
                    "relative max-h-[45svh] w-[min(calc(100%-5rem),25rem)] overflow-y-auto rounded-[28px] p-6 pr-12 transition-[opacity,translate,scale] duration-500 ease-out starting:translate-y-2 starting:opacity-0",
                    closing && "translate-y-1 scale-[0.97] opacity-0 duration-250 ease-in",
                    PILL_BG,
                  )}
                >
                  <button
                    type="button"
                    aria-label={tCommon("close")}
                    onClick={() => setOpen(false)}
                    className={cn(ROUND_BUTTON, "absolute top-3 right-3 size-8 bg-[#1d1d1f]/10")}
                  >
                    <CloseIcon />
                  </button>
                  {renderCard(current)}
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    aria-label={t("previous")}
                    disabled={active === 0}
                    onClick={() => select(active - 1)}
                    className={cn(ROUND_BUTTON, "-rotate-90", PILL_BG)}
                  >
                    <ChevronUp />
                  </button>
                  <button
                    type="button"
                    aria-label={t("next")}
                    disabled={active === items.length - 1}
                    onClick={() => select(active + 1)}
                    className={cn(ROUND_BUTTON, "rotate-90", PILL_BG)}
                  >
                    <ChevronUp />
                  </button>
                </div>
              </>
            ) : (
              <ul className="flex w-full snap-x snap-mandatory scroll-px-5 gap-2.5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {items.map((item, index) => (
                  <li key={item.label} className="shrink-0 snap-start">
                    <button
                      type="button"
                      onClick={() => openItem(index)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-full py-3 pr-5 pl-3 text-[14px] leading-[1.286] font-semibold tracking-[-0.016em] text-[#1d1d1f] transition",
                        PILL_BG,
                      )}
                    >
                      {renderIcon(item)}
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="hidden items-center gap-8 lg:flex lg:py-16 lg:pr-0 lg:pl-6">
            <div className="hidden shrink-0 flex-col gap-4 lg:flex">
              <button
                type="button"
                aria-label={t("previous")}
                disabled={active === 0}
                onClick={() => select(active - 1)}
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
                aria-label={t("next")}
                disabled={active === items.length - 1}
                onClick={() => select(active + 1)}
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
                    key={`${item.label}-card`}
                    className={cn(
                      "w-full max-w-[26.5rem] origin-top-left rounded-[28px] p-7 transition-[opacity,translate,scale] duration-500 ease-out starting:translate-y-2 starting:opacity-0",
                      closing && "translate-y-1 scale-[0.97] opacity-0 duration-250 ease-in",
                      PILL_BG,
                    )}
                  >
                    {renderCard(item)}
                  </li>
                ) : (
                  <li
                    key={item.label}
                    className="transition-opacity duration-300 ease-out starting:opacity-0"
                  >
                    <button
                      type="button"
                      aria-expanded={false}
                      onClick={() => select(index)}
                      className={cn(
                        "flex items-center gap-3.5 rounded-full py-4 pr-7 pl-4 text-[17px] leading-[1.235] font-semibold tracking-[-0.022em] text-[#1d1d1f] transition hover:bg-[rgb(232_232_237/0.92)]",
                        PILL_BG,
                      )}
                    >
                      {renderIcon(item)}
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
