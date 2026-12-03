import headingPhoto from "@/assets/optics-heading.jpg";
import Image from "next/image";
import { ButtonLink, Container } from "@/components/ui";
import { cn } from "@/utils/cn";
import { APPLE_DARK, APPLE_FONT } from "@/components/catalog/examvisionStyles";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";
import {
  BLP_NOTE,
  BLUE_LIGHT_PROTECTION,
  BROCHURE_PDF,
  OPTICAL_SOLUTIONS,
  OPTICAL_SPECIALISTS,
  PROTECTIVE_COATINGS,
  UV_CURING_WARNING,
} from "@/constants/optics";

const APPLE_THEME = cn(
  APPLE_DARK,
  APPLE_FONT,
  "[&_h2]:text-[32px] [&_h2]:leading-[1.125] [&_h2]:font-semibold [&_h2]:tracking-[.004em] sm:[&_h2]:text-[40px] sm:[&_h2]:leading-[1.1] sm:[&_h2]:tracking-[-0.02em] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[1.083] lg:[&_h2]:tracking-[-0.003em]",
  "[&_h3]:text-[24px] [&_h3]:leading-[1.167] [&_h3]:font-semibold [&_h3]:tracking-[.009em] lg:[&_h3]:text-[28px] lg:[&_h3]:leading-[1.143] lg:[&_h3]:tracking-[.007em]",
  "[&_:is(p,li)]:text-[17px] [&_:is(p,li)]:leading-[1.47] [&_:is(p,li)]:font-semibold [&_:is(p,li)]:tracking-[-0.022em] lg:[&_:is(p,li)]:text-[21px] lg:[&_:is(p,li)]:leading-[1.38] lg:[&_:is(p,li)]:tracking-[.011em]",
);

const APPLE_LOCKUP = cn(
  "[&>div>h2]:text-[40px] [&>div>h2]:leading-[1.1] [&>div>h2]:font-semibold [&>div>h2]:tracking-normal",
  "min-[735px]:[&>div>h2]:text-[48px] min-[735px]:[&>div>h2]:leading-[1.083] min-[735px]:[&>div>h2]:tracking-[-0.003em]",
  "min-[1069px]:[&>div>h2]:text-[64px] min-[1069px]:[&>div>h2]:leading-[1.0625] min-[1069px]:[&>div>h2]:tracking-[-0.009em]",
  "[&>div>div]:max-w-[41rem] [&>div>div>p]:text-[19px] [&>div>div>p]:leading-[1.421] [&>div>div>p]:font-semibold [&>div>div>p]:tracking-[.012em] [&>div>div>p]:text-muted",
  "min-[735px]:[&>div>div>p]:text-[21px] min-[735px]:[&>div>div>p]:leading-[1.381] min-[735px]:[&>div>div>p]:tracking-[.011em]",
);

export const OpticsSafetySection = () => (
  <>
    <PageHeading
      eyebrow="Products"
      title="Top-quality Optics and Specialist Advice"
      image={headingPhoto}
      className={cn("[--heading-bg:#332d27] [&_h1]:max-w-[10em] [&_h1]:font-semibold [&_h1]:tracking-[-0.015em] lg:[&_h1]:leading-[1.0625]", APPLE_FONT)}
      imageWrapperClassName="lg:w-[72%]"
      imageClassName="lg:object-[100%_top] lg:[transform-origin:48%_25%] lg:[transform:scale(1.7)]"
      overlayClassName="lg:from-(--heading-bg) lg:from-0% lg:via-(--heading-bg)/50 lg:via-18% lg:to-transparent lg:to-45%"
      fullScreen
      actions={
        <>
          <ButtonLink
            href="#optical-solutions"
            className="bg-[#0071e3] text-white hover:bg-[#0077ed]"
          >
            Optical solutions
          </ButtonLink>
          <ButtonLink
            href="#coatings"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-ink"
          >
            Coatings and filters
          </ButtonLink>
        </>
      }
    >
      ExamVision is a specialist in optics. As its official dealer in Armenia,
      we fit every loupe to you individually, for sharper vision and a better
      working posture.
    </PageHeading>

    <div className={APPLE_THEME}>
      <section className="border-b border-line">
        <Container className="flex flex-col gap-10 py-14 sm:py-20">
          <div className="flex flex-col gap-6">
            <h2 className="max-w-4xl text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
              Optical Specialists
            </h2>
            <p className="max-w-5xl text-[17px] leading-[1.6] font-light text-muted">
              ExamVision specialises in optics and optical solutions. We are
              proud to offer the most customisable loupes on the market, built
              from only the finest components and with a wide range of
              magnifications. Our ExamVision specialists can take your unique
              measurements at your place of work. Your loupes and magnification
              of choice will then be made to measure by optometrists in Denmark.
              All our products are the result of a perfect synergy between
              technology and handcraft. We produce and assemble each loupe based
              on individual measurements. They then undergo a rigorous quality
              control process before leaving the factory.
            </p>
          </div>
          <div className="flex max-w-5xl flex-col gap-10">
            {OPTICAL_SPECIALISTS.map((item) => (
              <div key={item.title} className="flex flex-col gap-4">
                <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                  {item.title}
                </h3>
                <p className="text-[17px] leading-[1.6] font-light text-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <div className="border-b border-line">
        <SectionIntro className={APPLE_LOCKUP} id="optical-solutions" title="Ultimate Optical Solutions">
          <p>Carrier lens solutions - 100% customised.</p>
        </SectionIntro>
        <Container className="grid max-w-[96rem] gap-x-6 gap-y-12 py-16 sm:py-22 md:grid-cols-2">
          {OPTICAL_SOLUTIONS.map(({ title, image, paragraphs }) => (
            <figure key={title} className="flex flex-col gap-8">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-white">
                <Image
                  src={image}
                  alt={title}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="flex flex-col gap-4.5 px-2">
                <h2 className="text-4xl leading-tight font-light tracking-tight sm:text-5xl">
                  {title}
                </h2>
                {paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="text-lg font-light text-muted">
                    {paragraph}
                  </p>
                ))}
              </figcaption>
            </figure>
          ))}
        </Container>
      </div>

      <div className="border-b border-line bg-soft">
        <SectionIntro className={APPLE_LOCKUP} id="coatings" title="Protective Coatings and Filters">
          <p>
            ExamVision offers you world class optics with the finest
            anti-reflective, protective coatings built into the carrier lenses.
            They provide you with a lightweight, high-quality loupe which is
            more scratch-resistant and has increased light transmission to
            protect and improve your vision. Effective, protective coatings
            offer you and your eyes protection against harmful UV and Blue
            light.
          </p>
        </SectionIntro>
        {PROTECTIVE_COATINGS.map((feature, index) => (
          <FeatureBlock
            key={feature.title}
            {...feature}
            alt={feature.title}
            flipped={index % 2 === 1}
            className="border-b-0"
          />
        ))}
      </div>

      <div className="border-b border-line">
        <SectionIntro className={APPLE_LOCKUP} title="Extra Protection Against Blue-Violet Light">
          <p>Protect yourself. High quality work depends on healthy eyes.</p>
        </SectionIntro>
        {BLUE_LIGHT_PROTECTION.map((feature, index) => (
          <FeatureBlock
            key={feature.title}
            {...feature}
            alt={feature.title}
            flipped={index % 2 === 1}
            className="border-b-0"
          >
            {index === BLUE_LIGHT_PROTECTION.length - 1 && (
              <>
                <p className="text-lg font-light text-muted">{BLP_NOTE}</p>
                <p className="text-lg font-light">
                  <span className="font-semibold">NOTE:</span>{" "}
                  {UV_CURING_WARNING}
                </p>
              </>
            )}
          </FeatureBlock>
        ))}
      </div>

      <section>
        <Container className="flex flex-col items-start gap-6 py-14 sm:py-20">
          <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
            Downloads
          </h2>
          <ButtonLink
            href={BROCHURE_PDF}
            target="_blank"
            rel="noreferrer"
            className="bg-[#0071e3] text-white hover:bg-[#0077ed]"
          >
            Corporate Brochure Dental (PDF)
          </ButtonLink>
        </Container>
      </section>
    </div>
  </>
);
