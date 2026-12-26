import { getMessages } from "next-intl/server";
import Image from "next/image";
import headingPhoto from "@/assets/lights-heading.jpg";
import batteryPhoto from "@/assets/lights-battery.jpg";
import accessoriesPhoto from "@/assets/lights-accessories.jpg";
import RouteEnum, { catalogSectionRoute } from "@/enums/route.enum";
import { LIGHT_CARD_IMAGES } from "@/constants/lights";
import { ModelCard } from "@/components/catalog/ModelCard";
import { getCategoryProducts } from "@/data/products";
import { ButtonLink, CircleLink, Container, ReadMore } from "@/components/ui";
import { ContentSection, InfoCard } from "@/components/sections/ContentSection";
import { PageHeading } from "@/components/sections/PageHeading";

export const LightsSection = async () => {
  const { common, lights } = await getMessages();
  const products = getCategoryProducts("lights");
  const { battery, charging, illumination, accessories } = lights;

  return (
    <>
      <PageHeading
        eyebrow={common.products}
        title={lights.title}
        image={headingPhoto}
        className="[--heading-bg:#3a3d3e]"
        imageClassName="max-sm:object-[50%_75%]"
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
              {lights.viewRange}
            </ButtonLink>
          </>
        }
      >
        {lights.intro}
      </PageHeading>

      <ContentSection id="range" title={lights.range}>
        <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
          {products.map((light) => {
            const cardImage = LIGHT_CARD_IMAGES[light.slug];
            return (
              <div key={light.slug} className="w-[calc(50%-8px)] lg:w-[calc(25%-18px)]">
                <ModelCard
                  product={
                    cardImage
                      ? { ...light, images: [cardImage, ...light.images] }
                      : light
                  }
                />
              </div>
            );
          })}
        </div>
      </ContentSection>

      <section className="bg-[#f6f6f6]">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[56fr_44fr] lg:gap-0">
          <div className="relative aspect-4/3">
            <Image
              src={batteryPhoto}
              alt={battery.alt}
              fill
              unoptimized
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex max-w-md flex-col lg:pl-20 xl:max-w-none xl:pl-32">
            <h2 className="mb-8 text-4xl font-light tracking-tight xl:text-5xl">
              {battery.title}
            </h2>
            <div className="flex flex-col gap-3 text-lg leading-relaxed font-light text-muted">
              {battery.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContentSection
        title={charging.title}
        intro={
          <>
            <p>
              {charging.intro[0]}
            </p>
            <p className="mt-2">
              {charging.intro[1]}
            </p>
          </>
        }
      >
        <div className="flex flex-col gap-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {charging.tips.map((tip) => (
              <InfoCard key={tip.title} title={tip.title}>
                {tip.text}
              </InfoCard>
            ))}
          </div>
          <p className="max-w-2xl text-muted">
            {charging.outro}
          </p>
          <ReadMore>
            <div className="grid gap-8 pt-2 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold">{charging.caution}</h3>
                <ul className="flex list-disc flex-col gap-2 pl-4 text-muted">
                  {charging.cautions.map((caution) => (
                    <li key={caution}>{caution}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-5">
                {charging.care.map((item) => (
                  <div key={item.title} className="flex flex-col gap-1">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </ReadMore>
        </div>
      </ContentSection>

      <ContentSection
        title={illumination.title}
        intro={illumination.intro}
      >
        <div className="flex max-w-3xl flex-col gap-4">
          <h3 className="text-xl font-semibold">{illumination.subtitle}</h3>
          {illumination.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-muted">
              {paragraph}
            </p>
          ))}
          <ReadMore>
            <div className="flex flex-col gap-6 pt-2">
              {illumination.details.map((detail) => (
                <div key={detail.title} className="flex flex-col gap-2">
                  <h3 className="font-semibold">{detail.title}</h3>
                  {detail.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </ReadMore>
        </div>
      </ContentSection>

      <section className="bg-[#f6f6f6]">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[56fr_44fr] lg:gap-0">
          <div className="relative aspect-4/3">
            <Image
              src={accessoriesPhoto}
              alt={accessories.alt}
              fill
              unoptimized
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="flex max-w-md flex-col lg:pl-20 xl:max-w-none xl:pl-32">
            <h2 className="mb-8 text-4xl font-light tracking-tight xl:text-5xl">
              {accessories.title}
            </h2>
            <p className="text-lg leading-relaxed font-light text-muted">
              {accessories.text}
            </p>
            <CircleLink
              href={`${catalogSectionRoute("accessories")}#lights`}
              className="mt-12"
            >
              {accessories.link}
            </CircleLink>
          </div>
        </Container>
      </section>
    </>
  );
};
