import { getMessages, getTranslations } from "next-intl/server";
import headingPhoto from "@/assets/optics-heading.jpg";
import Image from "next/image";
import { ButtonLink, Container } from "@/components/ui";
import { cn } from "@/utils/cn";
import { APPLE_FONT, APPLE_LOCKUP, APPLE_THEME } from "@/components/catalog/examvisionStyles";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";
import {
  BLUE_LIGHT_PROTECTION,
  BROCHURE_PDF,
  OPTICAL_SOLUTIONS,
  PROTECTIVE_COATINGS,
} from "@/constants/optics";
import { ShowcaseFeature } from "@/types";
import { mergeText } from "@/utils/messages";

export const OpticsSafetySection = async () => {
  const t = await getTranslations("optics");
  const { common, optics } = await getMessages();
  const solutions: ShowcaseFeature[] = mergeText(OPTICAL_SOLUTIONS, optics.solutions);
  const coatings: ShowcaseFeature[] = mergeText(PROTECTIVE_COATINGS, optics.coatings);
  const blueLight: ShowcaseFeature[] = mergeText(BLUE_LIGHT_PROTECTION, optics.blueLight);

  return (
    <>
      <PageHeading
        eyebrow={common.products}
        title={optics.title}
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
              variant="light"
            >
              {optics.solutionsLink}
            </ButtonLink>
            <ButtonLink
              href="#coatings"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {optics.coatingsLink}
            </ButtonLink>
          </>
        }
      >
        {optics.intro}
      </PageHeading>

      <div className={APPLE_THEME}>
        <section className="border-b border-line">
          <Container className="flex flex-col gap-10 py-14 sm:py-20">
            <div className="flex flex-col gap-6">
              <h2 className="max-w-4xl text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
                {optics.specialistsTitle}
              </h2>
              <p className="max-w-5xl text-[17px] leading-[1.6] font-light text-muted">
                {optics.specialistsText}
              </p>
            </div>
            <div className="flex max-w-5xl flex-col gap-10">
              {optics.specialists.map((item) => (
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
          <SectionIntro className={APPLE_LOCKUP} id="optical-solutions" title={optics.solutionsTitle}>
            <p>{optics.solutionsText}</p>
          </SectionIntro>
          <Container className="grid max-w-[96rem] gap-x-6 gap-y-12 py-16 sm:py-22 md:grid-cols-2">
            {solutions.map(({ title, image, paragraphs }) => (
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
          <SectionIntro className={APPLE_LOCKUP} id="coatings" title={optics.coatingsTitle}>
            <p>
              {optics.coatingsText}
            </p>
          </SectionIntro>
          {coatings.map((feature, index) => (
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
          <SectionIntro className={APPLE_LOCKUP} title={optics.blueLightTitle}>
            <p>{optics.blueLightText}</p>
          </SectionIntro>
          {blueLight.map((feature, index) => (
            <FeatureBlock
              key={feature.title}
              {...feature}
              alt={feature.title}
              flipped={index % 2 === 1}
              className="border-b-0"
            >
              {index === blueLight.length - 1 && (
                <>
                  <p className="text-lg font-light text-muted">{optics.blpNote}</p>
                  <p className="text-lg font-light">
                    {t.rich("uvWarning", { strong: (text) => <span className="font-semibold">{text}</span> })}
                  </p>
                </>
              )}
            </FeatureBlock>
          ))}
        </div>

        <section>
          <Container className="flex flex-col items-start gap-6 py-14 sm:py-20">
            <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
              {common.downloads}
            </h2>
            <ButtonLink
              href={BROCHURE_PDF}
              target="_blank"
              rel="noreferrer"
              variant="light"
              className="text-black"
            >
              {common.brochure}
            </ButtonLink>
          </Container>
        </section>
      </div>
    </>
  );
};
