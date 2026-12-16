"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ReactNode, useRef, useState } from "react";
import fovIcon from "@/assets/magnifications/rows/icon-fov.png";
import dofIcon from "@/assets/magnifications/rows/icon-dof.png";
import { productRoute } from "@/enums/route.enum";
import { MagnificationRow } from "@/types";
import { EV_BODY, EV_H2, EV_SECTION, EV_WRAP } from "@/components/catalog/examvisionStyles";
import { cn } from "@/utils/cn";

const HEADING = "mt-0 mb-[.6em] text-[18px] leading-[1.2] font-normal text-black lg:text-[22px]";
const ICON_LIST = "m-0 list-none p-0 text-[15px] [&_li]:my-5 [&_li]:flex [&_li]:items-center [&_li]:leading-[1.2]";

const Checkmark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="14" viewBox="0 0 18 14" className="shrink-0">
    <path
      d="M.208,10.615a.669.669,0,0,1,0-.969l.969-.969a.669.669,0,0,1,.969,0l.069.069,3.808,4.085a.335.335,0,0,0,.485,0l9.277-9.623h.069a.669.669,0,0,1,.969,0l.969.969a.669.669,0,0,1,0,.969h0L6.715,16.638a.669.669,0,0,1-.969,0l-5.4-5.815-.138-.208Z"
      transform="translate(0 -3)"
      fill="#990000"
    />
  </svg>
);

const Column = ({ className, children }: { className: string; children: ReactNode }) => (
  <div className={cn("w-full shrink-0 grow-0 basis-full p-5 min-[30rem]:basis-1/2", className)}>{children}</div>
);

const AccordionItem = ({ row }: { row: MagnificationRow }) => {
  const t = useTranslations("viewer.specs");
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const container = containerRef.current;
    if (!container) return;
    const start = container.offsetHeight;
    const closing = open;
    setOpen(!closing);
    if (closing) {
      const finish = (event: TransitionEvent) => {
        if (event.propertyName !== "height") return;
        setExpanded(false);
        container.removeEventListener("transitionend", finish);
      };
      container.addEventListener("transitionend", finish);
    } else {
      setExpanded(true);
    }
    const target = closing ? 0 : container.scrollHeight;
    container.style.height = `${start}px`;
    setTimeout(() => {
      container.style.height = `${target}px`;
    }, 25);
  };

  return (
    <div className="border-t-[0.5px] border-black/70 last:border-b-[0.5px]">
      <button
        type="button"
        aria-expanded={open}
        onClick={toggle}
        className="relative z-1 m-0 w-full cursor-pointer pt-[30px] pr-[50px] pb-[32px] text-left font-ev text-[20px] leading-[1.2] font-normal text-black md:px-0 md:pt-[40px] md:pb-[44px] lg:text-[1.948vw] min-[77.5rem]:text-[30px]"
      >
        {row.title}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          className={cn(
            "absolute top-1/2 right-[15px] [transition:transform_.3s_cubic-bezier(.175,.885,.32,1.275)]",
            open ? "[transform:translate3d(0,-50%,0)_rotate(135deg)]" : "[transform:translateY(-50%)]",
          )}
        >
          <rect width="18" height="2" rx="1" transform="rotate(90 5 5)" />
          <rect width="18" height="2" rx="1" transform="translate(0 8)" />
        </svg>
      </button>
      <div
        ref={containerRef}
        className={cn(
          "h-0 overflow-hidden will-change-[height] [transition:height_.4s_cubic-bezier(.22,.61,.36,1),transform_.6s_cubic-bezier(.25,.46,.45,.94)]",
          expanded &&
            "[transform:translateY(-20px)] [transition:height_.4s_cubic-bezier(.22,.61,.36,1),transform_1s_cubic-bezier(.22,.61,.36,1)] md:[transform:translateY(-40px)]",
        )}
      >
        <div className={EV_BODY}>
          <div className="-mx-5 flex flex-wrap items-start">
            <div className="w-full p-5 lg:w-3/4">{row.text}</div>
          </div>
          <div className="-mx-5 flex flex-wrap items-start lg:mt-5">
            <Column className="lg:basis-1/6">
              <h4 className={HEADING}>{t("system")}</h4>
              <ul className="m-0 list-none p-0">
                <li>
                  <Link
                    href={productRoute("loupes", row.loupeSlug)}
                    className="text-[#a70100] underline hover:text-[#a70100]"
                  >
                    {row.loupe}
                  </Link>
                </li>
              </ul>
            </Column>
            <Column className="lg:basis-1/3">
              <Image
                src={row.image}
                alt=""
                unoptimized
                width={300}
                className="h-auto max-w-full lg:mt-[5px] lg:block"
              />
            </Column>
            <Column className="lg:basis-1/4">
              <h4 className={HEADING}>{t("title")}</h4>
              <ul className={ICON_LIST}>
                <li>
                  <Image src={fovIcon} alt="" width={20} height={20} unoptimized />
                  <span className="ml-[15px]">
                    {t("fieldOfView")} <b className="ml-2 font-bold">{row.fieldOfView}</b>
                  </span>
                </li>
                <li>
                  <Image src={dofIcon} alt="" width={20} height={20} unoptimized />
                  <span className="ml-[15px]">
                    {t("depthOfField")} <b className="ml-2 font-bold">{row.depthOfField}</b>
                  </span>
                </li>
              </ul>
            </Column>
            <Column className="lg:basis-1/4">
              <h4 className={HEADING}>{t("benefits")}</h4>
              <ul className={ICON_LIST}>
                {row.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Checkmark />
                    <span className="ml-2">{benefit}</span>
                  </li>
                ))}
              </ul>
            </Column>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MagnificationAccordion = ({
  id,
  title,
  rows,
}: {
  id: string;
  title: string;
  rows: MagnificationRow[];
}) => (
  <section id={id} className={cn("scroll-mt-header", EV_SECTION)}>
    <div className={EV_WRAP}>
      <h2 className={EV_H2}>{title}</h2>
      <div className="mt-[60px]">
        {rows.map((row) => (
          <AccordionItem key={row.title} row={row} />
        ))}
      </div>
    </div>
  </section>
);
