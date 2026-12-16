import { getMessages, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Fragment, ReactNode } from "react";
import allMagnificationsPhoto from "@/assets/magnifications/all-mags.jpg";
import headingPhoto from "@/assets/magnifications-heading.jpg";
import RouteEnum, { catalogSectionRoute } from "@/enums/route.enum";
import { cn } from "@/utils/cn";
import { getCategoryProducts } from "@/api/catalog";
import { optionValues } from "@/utils/catalog";
import { ButtonLink, Container } from "@/components/ui";
import { ContentSection, InfoCard } from "@/components/sections/ContentSection";
import { PageHeading } from "@/components/sections/PageHeading";
import { ZoomViewer } from "@/components/catalog/ZoomViewer";
import { MagnificationAccordion } from "@/components/catalog/MagnificationAccordion";
import { EV_H2, EV_SECTION, EV_TEXT, EV_WRAP } from "@/components/catalog/examvisionStyles";
import {
  GALILEAN_MAGNIFICATIONS,
  KEPLER_MAGNIFICATIONS,
  LENS_SYSTEMS,
  SYSTEM_OVERVIEWS,
} from "@/constants/magnifications";
import { mergeText } from "@/utils/messages";

const pdfLink = (index: number) => {
  const PdfLink = (text: ReactNode) => (
    <a href={SYSTEM_OVERVIEWS[index].pdf} target="_blank" rel="noreferrer">
      {text}
    </a>
  );
  return PdfLink;
};

export const MagnificationsSection = async () => {
  const t = await getTranslations("magnifications");
  const [loupes, { common, magnifications }] = await Promise.all([getCategoryProducts("loupes"), getMessages()]);
  const lensSystems = mergeText(LENS_SYSTEMS, magnifications.lensSystems);
  const [galilean, kepler] = magnifications.lensSystems;

  return (
    <>
      <PageHeading
        eyebrow={common.products}
        title={magnifications.title}
        image={headingPhoto}
        className="[--heading-bg:#3a3d3e] [&_h1]:max-w-[9em]"
        imageWrapperClassName="lg:w-[72%]"
        imageClassName="lg:object-[100%_top] lg:[transform-origin:38%_22%] lg:[transform:scale(1.7)]"
        overlayClassName="lg:from-(--heading-bg) lg:from-0% lg:via-(--heading-bg)/50 lg:via-18% lg:to-transparent lg:to-45%"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              {common.bookVisit}
            </ButtonLink>
            <ButtonLink
              href="#range"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {magnifications.range}
            </ButtonLink>
          </>
        }
      >
        {magnifications.intro}
      </PageHeading>

      <section className="border-t border-line">
        <Container className="flex flex-col gap-10 py-14 sm:py-20">
          <h2 className="max-w-4xl text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
            {magnifications.clarity}
          </h2>
          <ZoomViewer />
        </Container>
      </section>

      <section className="scroll-mt-header border-t border-line">
        <Container className="py-14">
          <div className="flex flex-col gap-6">
            <div className="relative aspect-1697/1239 overflow-hidden rounded-xl bg-soft">
              <Image
                src={allMagnificationsPhoto}
                alt={magnifications.overview.alt}
                fill
                unoptimized
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover"
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {magnifications.overview.title}
            </h2>
            <div className="flex max-w-2xl flex-col gap-2 text-muted">
              {magnifications.overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {SYSTEM_OVERVIEWS.map((overview) => (
                <a
                  key={overview.title}
                  href={overview.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-2"
                >
                  <div className="relative aspect-2400/1751 overflow-hidden rounded-xl bg-soft">
                    <Image
                      src={overview.image}
                      alt={t("overview.itemAlt", { title: overview.title })}
                      fill
                      unoptimized
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-sm font-semibold">{overview.title}</p>
                  <p className="text-xs text-muted">{magnifications.overview.printable}</p>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContentSection
        title={magnifications.reasonsTitle}
        intro={magnifications.reasonsIntro}
        className="[&_h2]:text-[1.875rem] sm:[&_h2]:text-[2.344rem] [&_h2+div]:text-xl [&_h3]:text-xl [&_h3+div]:text-[1.094rem]"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {magnifications.reasons.map((reason) => (
            <InfoCard key={reason.title} title={reason.title}>
              <p>{reason.text}</p>
              {reason.points && (
                <ul className="mt-2 flex list-disc flex-col gap-1 pl-4">
                  {reason.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </InfoCard>
          ))}
        </div>
      </ContentSection>

      <section id="range" className={cn("scroll-mt-header", EV_SECTION)}>
        <div className={EV_WRAP}>
          <h2 className={EV_H2}>
            {magnifications.systemsTitle}
          </h2>
          <div className={EV_TEXT}>
            <p>
              <strong>{magnifications.systemsLead}</strong>
              <br />
              {t.rich("systemsText", {
                galilean: (text) => <a href="#galilean">{text}</a>,
                kepler: (text) => <a href="#kepler">{text}</a>,
              })}
            </p>
            <ul>
              {Object.entries(magnifications.systems).map(([slug, texts]) => {
                const model = loupes.find((loupe) => loupe.slug === slug);
                if (!model) return null;
                return (
                  <li key={slug}>
                    <strong>{model.name}</strong> (
                    {optionValues(model, "MAGNIFICATION").join(", ")})
                    <br />
                    {texts.join(" ")}
                  </li>
                );
              })}
            </ul>
            <p>{t.rich("note", { strong: (text) => <strong>{text}</strong> })}</p>
          </div>
        </div>
      </section>

      <section className={EV_SECTION}>
        <div className={EV_WRAP}>
          <h2 className={EV_H2}>
            {magnifications.lensTitle}
          </h2>
          <div className={EV_TEXT}>
            <p>
              {magnifications.lensIntro}
            </p>
            {lensSystems.map((system) => (
              <Fragment key={system.title}>
                <p>
                  <strong>{system.title}</strong>
                </p>
                <p>
                  {system.lines.map((line, index) => (
                    <Fragment key={line}>
                      {index > 0 && <br />}
                      {line}
                      {system.lightsLine === index && (
                        <>
                          {system.lightsLink.before}
                          <Link href={catalogSectionRoute("lights")}>{system.lightsLink.text}</Link>
                          {system.lightsLink.after}
                        </>
                      )}
                    </Fragment>
                  ))}
                </p>
                <p>
                  {t.rich(system.overviews.length === 1 ? "seeOne" : "seeTwo", {
                    firstTitle: SYSTEM_OVERVIEWS[system.overviews[0]].title,
                    secondTitle: SYSTEM_OVERVIEWS[system.overviews.at(-1)!].title,
                    first: pdfLink(system.overviews[0]),
                    second: pdfLink(system.overviews.at(-1)!),
                    rows: (text) => <a href={`#${system.anchor}`}>{text}</a>,
                  })}
                </p>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <MagnificationAccordion
        id="galilean"
        title={galilean.title}
        rows={mergeText(GALILEAN_MAGNIFICATIONS, magnifications.galilean)}
      />

      <MagnificationAccordion
        id="kepler"
        title={kepler.title}
        rows={mergeText(KEPLER_MAGNIFICATIONS, magnifications.kepler)}
      />
    </>
  );
};
