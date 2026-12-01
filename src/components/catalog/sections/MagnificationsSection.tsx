import Image from "next/image";
import Link from "next/link";
import allMagnificationsPhoto from "@/assets/magnifications/all-mags.jpg";
import RouteEnum, { productRoute } from "@/enums/route.enum";
import { getCategoryProducts } from "@/api/catalog";
import { optionValues } from "@/utils/catalog";
import { ButtonLink, Chip } from "@/components/ui";
import { ContentSection, InfoCard } from "@/components/sections/ContentSection";
import { PageHeading } from "@/components/sections/PageHeading";
import {
  GALILEAN_MAGNIFICATIONS,
  KEPLER_MAGNIFICATIONS,
  LENS_SYSTEMS,
  LOUPE_REASONS,
  LOUPE_SYSTEM_TEXTS,
  SYSTEM_OVERVIEWS,
} from "@/constants/magnifications";

const MAGNIFICATION_HEADERS = ["Magnification", "Loupe", "Field of view", "Depth of field"];

const MagnificationList = ({ rows }: { rows: typeof GALILEAN_MAGNIFICATIONS }) => (
  <div className="text-sm">
    <div className="hidden grid-cols-[1fr_1.5fr_1fr_1fr_1.5rem] gap-4 border-b border-line py-3 text-xs tracking-wider text-muted uppercase sm:grid">
      {MAGNIFICATION_HEADERS.map((header) => (
        <span key={header}>{header}</span>
      ))}
    </div>
    {rows.map((row) => (
      <details key={`${row.magnification}-${row.loupe}`} className="group border-b border-line">
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3 sm:grid-cols-[1fr_1.5fr_1fr_1fr_1.5rem] [&::-webkit-details-marker]:hidden">
          <span className="font-semibold">{row.magnification}</span>
          <span className="max-sm:order-first max-sm:col-span-2 max-sm:text-muted">{row.loupe}</span>
          <span className="max-sm:hidden">{row.fieldOfView}</span>
          <span className="max-sm:hidden">{row.depthOfField}</span>
          <span aria-hidden className="text-right text-lg leading-none transition-transform group-open:rotate-45 max-sm:row-start-2 max-sm:col-start-2">
            +
          </span>
        </summary>
        <div className="grid gap-6 pb-6 sm:grid-cols-[2fr_1fr]">
          <p className="text-muted">{row.text}</p>
          <div className="flex flex-col gap-3">
            <dl className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-soft p-3">
                <dt className="text-xs text-muted">Field of view</dt>
                <dd className="font-semibold">{row.fieldOfView}</dd>
              </div>
              <div className="rounded-lg bg-soft p-3">
                <dt className="text-xs text-muted">Depth of field</dt>
                <dd className="font-semibold">{row.depthOfField}</dd>
              </div>
            </dl>
            <ul className="flex list-disc flex-col gap-1 pl-4 text-muted">
              {row.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    ))}
  </div>
);

export const MagnificationsSection = async () => {
  const loupes = await getCategoryProducts("loupes");

  return (
    <>
      <PageHeading
        eyebrow="Products"
        title="ExamVision Magnifications"
        actions={
          <>
            <ButtonLink href="#range">Range of magnification</ButtonLink>
            <ButtonLink href={RouteEnum.BOOKING} variant="outline">
              Try them on
            </ButtonLink>
          </>
        }
      >
        ExamVision offers you a wide range of magnifications available in five loupe systems: Galilean Essential,
        Galilean HD, Kepler Kompakt, Kepler Reflekt and Kepler Advanced.
      </PageHeading>

      <ContentSection
        title="System Overview"
        intro={
          <>
            <p>
              This overview shows the magnification, depth of field (DoF), and field of view (FoV) for our different
              loupe systems. The Kepler system uses angular magnification, while the Galilean system uses linear
              magnification.
            </p>
            <p className="mt-2">
              Please note that the perceived magnification may vary depending on working distance and prescription and
              DoF varies depending on age. The examples shown here are based on a working distance of 45 cm. For more
              details on <a href="#galilean" className="underline">each magnification</a>, see below.
            </p>
          </>
        }
      >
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
      </ContentSection>

      <ContentSection title="Designed Meticulously to Meet Specific Demands and Needs" intro="Why use loupes and magnification?">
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

      <ContentSection
        id="range"
        title="A Wide Range of 15 Magnifications Available in Five Loupe Systems"
        intro="ExamVision offers a range of five different loupe systems to suit our range of magnifications: Galilean Essential and Galilean HD are both based on Galilean lens system; Kepler Kompakt, Kepler Reflekt and Kepler Advanced which are all based on Prismatic lens system."
      >
        <div className="flex flex-col gap-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {loupes.map((model) => (
              <Link
                key={model.slug}
                href={productRoute("loupes", model.slug)}
                className="flex flex-col gap-2 rounded-xl border border-line p-4 hover:border-ink"
              >
                <p className="font-semibold">{model.name}</p>
                <div className="flex flex-wrap gap-1">
                  {optionValues(model, "MAGNIFICATION").map((magnification) => (
                    <Chip key={magnification}>{magnification}</Chip>
                  ))}
                </div>
                {(LOUPE_SYSTEM_TEXTS[model.slug] ?? [model.description]).map((text) => (
                  <p key={text} className="text-xs text-muted">
                    {text}
                  </p>
                ))}
              </Link>
            ))}
          </div>
          <p className="max-w-3xl text-sm text-muted">
            <span className="font-semibold text-ink">Please note:</span> It is very important not to select a
            magnification for your loupes that is higher than you need as you will be compromising your ergonomics and
            comfort. Ideally, anyone using more advanced loupes has a set of Galilean as well as Kepler with different
            magnifications and switches between them throughout the day depending on the task at hand.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        title="Two Different Lens Systems for Perfect Loupe Magnification"
        intro="The examples below represent a linear magnification, based on a working distance of 45 cm."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {LENS_SYSTEMS.map((system) => (
            <InfoCard key={system.title} title={system.title}>
              {system.text}
            </InfoCard>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="galilean" title="Galilean Lens System">
        <MagnificationList rows={GALILEAN_MAGNIFICATIONS} />
      </ContentSection>

      <ContentSection title="Kepler Lens System">
        <MagnificationList rows={KEPLER_MAGNIFICATIONS} />
      </ContentSection>
    </>
  );
};
