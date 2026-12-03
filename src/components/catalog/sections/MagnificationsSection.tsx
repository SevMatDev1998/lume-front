import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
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
  LOUPE_REASONS,
  LOUPE_SYSTEM_TEXTS,
  SYSTEM_OVERVIEWS,
} from "@/constants/magnifications";

export const MagnificationsSection = async () => {
  const loupes = await getCategoryProducts("loupes");

  return (
    <>
      <PageHeading
        eyebrow="Products"
        title="ExamVision Magnifications"
        image={headingPhoto}
        className="[--heading-bg:#3a3d3e] [&_h1]:max-w-[9em]"
        imageWrapperClassName="lg:w-[72%]"
        imageClassName="lg:object-[100%_top] lg:[transform-origin:38%_22%] lg:[transform:scale(1.7)]"
        overlayClassName="lg:from-(--heading-bg) lg:from-0% lg:via-(--heading-bg)/50 lg:via-18% lg:to-transparent lg:to-45%"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              Book a visit
            </ButtonLink>
            <ButtonLink
              href="#range"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              Range of magnification
            </ButtonLink>
          </>
        }
      >
        ExamVision offers you a wide range of magnifications available in five
        loupe systems: Galilean Essential, Galilean HD, Kepler Kompakt, Kepler
        Reflekt and Kepler Advanced.
      </PageHeading>

      <section className="border-t border-line">
        <Container className="flex flex-col gap-10 py-14 sm:py-20">
          <h2 className="max-w-4xl text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
            Every Detail, Every Contour, Rendered in Lifelike Clarity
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
                alt="All ExamVision magnifications by loupe system"
                fill
                unoptimized
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover"
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Galilean and Kepler System Overview
            </h2>
            <div className="flex max-w-2xl flex-col gap-2 text-muted">
              <p>
                Compare magnification, depth of field (DoF) and field of view
                (FoV) across our loupe systems.
              </p>
              <p>
                The Kepler system uses angular magnification, while the Galilean
                system uses linear magnification.
              </p>
              <p>
                Please note that the perceived magnification may vary depending
                on working distance and prescription and DoF varies depending on
                age. The examples shown here are based on a working distance of
                45 cm.
              </p>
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
                      alt={`Magnification overview for ${overview.title}`}
                      fill
                      unoptimized
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-sm font-semibold">{overview.title}</p>
                  <p className="text-xs text-muted">Printable overview (PDF)</p>
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContentSection
        title="Designed Meticulously to Meet Specific Demands and Needs"
        intro="Why use loupes and magnification?"
        className="[&_h2]:text-[1.875rem] sm:[&_h2]:text-[2.344rem] [&_h2+div]:text-xl [&_h3]:text-xl [&_h3+div]:text-[1.094rem]"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {LOUPE_REASONS.map((reason) => (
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
            A Wide Range of 15 Magnifications Available in Five Loupe Systems
          </h2>
          <div className={EV_TEXT}>
            <p>
              <strong>
                Five Different Loupe Systems to Suit your Choice of
                Magnification
              </strong>
              <br />
              ExamVision offers a range of five different loupe systems to suit
              our range of magnifications: Galilean Essential and Galilean HD
              are both based on <a href="#galilean">Galilean lens system</a>;
              Kepler Kompakt, Kepler Reflekt and Kepler Advanced which are all
              based on <a href="#kepler">Prismatic lens system.</a>
            </p>
            <ul>
              {Object.entries(LOUPE_SYSTEM_TEXTS).map(([slug, texts]) => {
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
            <p>
              <strong>PLEASE NOTE</strong>: It is very important not to select
              a magnification for your loupes that is higher than you need as
              you will be compromising your ergonomics and comfort. Ideally,
              anyone using more advanced loupes has a set of Galilean as well as
              Kepler with different magnifications and switches between them
              throughout the day depending on the task at hand.
            </p>
          </div>
        </div>
      </section>

      <section className={EV_SECTION}>
        <div className={EV_WRAP}>
          <h2 className={EV_H2}>
            Two Different Lens Systems for Perfect Loupe Magnification
          </h2>
          <div className={EV_TEXT}>
            <p>
              The examples below represent a linear magnification, based on a
              working distance of 45 cm.
            </p>
            {LENS_SYSTEMS.map((system) => (
              <Fragment key={system.title}>
                <p>
                  <strong>{system.title}</strong>
                </p>
                <p>
                  {system.lines.map((line, index) => (
                    <Fragment key={line}>
                      {index > 0 && <br />}
                      {line}
                      {system.lightsLink.line === index && (
                        <>
                          {system.lightsLink.before}
                          <Link href={catalogSectionRoute("lights")}>
                            {system.lightsLink.text}
                          </Link>
                          .
                        </>
                      )}
                    </Fragment>
                  ))}
                </p>
                <p>
                  {system.overviews.length === 1 ? (
                    <>
                      See a{" "}
                      <a
                        href={SYSTEM_OVERVIEWS[system.overviews[0]].pdf}
                        target="_blank"
                        rel="noreferrer"
                      >
                        printable overview here
                      </a>
                    </>
                  ) : (
                    <>
                      See a printable overview for{" "}
                      {system.overviews.map((index, position) => (
                        <Fragment key={index}>
                          {position > 0 && " and for "}
                          <a
                            href={SYSTEM_OVERVIEWS[index].pdf}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {SYSTEM_OVERVIEWS[index].title}
                          </a>
                        </Fragment>
                      ))}
                    </>
                  )}{" "}
                  or jump to <a href={`#${system.anchor}`}>magnifications</a>.
                </p>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <MagnificationAccordion id="galilean" title="Galilean Lens System" rows={GALILEAN_MAGNIFICATIONS} />

      <MagnificationAccordion id="kepler" title="Kepler Lens System" rows={KEPLER_MAGNIFICATIONS} />
    </>
  );
};
