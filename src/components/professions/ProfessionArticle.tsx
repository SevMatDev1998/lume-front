"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { ArticleSection, ProfessionPage } from "@/types";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

const Sections = ({ sections }: { sections: ArticleSection[] }) =>
  sections.map(({ title, paragraphs, points }, index) => (
    <div key={title ?? index} className="flex flex-col gap-4">
      {title && <h3 className="text-2xl font-normal tracking-tight text-ink sm:text-[1.7rem]">{title}</h3>}
      {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {points && (
        <ul className="flex list-disc flex-col gap-2 pl-5">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  ));

export const ProfessionArticle = ({ article, more }: Pick<ProfessionPage, "article" | "more">) => {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-[#f6f6f6]">
      <Container className="flex max-w-5xl flex-col gap-10 py-14 text-[17px] leading-[1.6] font-light text-muted sm:py-20">
        <Sections sections={article} />
        {more.length > 0 && (
          <>
            <div
              className={cn(
                "grid [transition:grid-template-rows_.7s_cubic-bezier(.23,1,.32,1),opacity_.5s]",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="flex flex-col gap-10 overflow-hidden" inert={!open}>
                <Sections sections={more} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="group flex items-center gap-4 self-start text-xs font-bold tracking-widest text-ink uppercase"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-ink text-xl font-light text-white [transition:transform_.3s_cubic-bezier(.175,.885,.32,1.275)] group-aria-expanded:[transform:rotate(135deg)]">
                +
              </span>
              {open ? t("showLess") : t("readMore")}
            </button>
          </>
        )}
      </Container>
    </section>
  );
};
