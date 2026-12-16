import { getMessages } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import headingPhoto from "@/assets/catalog-heading.jpg";
import RouteEnum, { catalogSectionRoute } from "@/enums/route.enum";
import { CATALOG_SECTIONS } from "@/constants/catalog";
import { ButtonLink, CircleLink } from "@/components/ui";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { FittingCta } from "@/components/sections/FittingCta";
import { PageHeading } from "@/components/sections/PageHeading";
import { cn } from "@/utils/cn";

export const generateMetadata = async () => pageMetadata(RouteEnum.CATALOG, (await getMessages()).catalog.meta);

export default async function CatalogPage() {
  const { common, catalog } = await getMessages();

  return (
    <>
      <PageHeading
        eyebrow="Lume · ExamVision"
        title={catalog.meta.title}
        image={headingPhoto}
        className="[--heading-bg:#2b323b]"
        imageClassName="lg:object-[50%_30%] lg:origin-left lg:translate-x-[5%] lg:translate-y-[6%] lg:scale-[1.35] max-lg:origin-[40%_36%] max-lg:scale-[1.85] max-sm:scale-100"
        imageWrapperClassName="lg:left-0 lg:w-full max-sm:bottom-auto max-sm:aspect-4/3"
        overlayClassName="max-sm:bg-linear-to-t max-sm:from-(--heading-bg) max-sm:via-transparent max-sm:via-35% lg:bg-[linear-gradient(to_top,var(--heading-bg),transparent_25%),linear-gradient(to_right,var(--heading-bg)_20%,color-mix(in_srgb,var(--heading-bg)_70%,transparent)_35%,color-mix(in_srgb,var(--heading-bg)_15%,transparent)_50%,transparent_62%)]"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              {common.bookVisit}
            </ButtonLink>
            <ButtonLink
              href="#sections"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {catalog.viewProducts}
            </ButtonLink>
          </>
        }
      >
        <p>
          {catalog.intro}
        </p>
      </PageHeading>

      <div id="sections" className="theme-dark">
        {CATALOG_SECTIONS.map((section, index) => (
          <FeatureBlock
            key={section.slug}
            title={catalog.sections[section.slug].title}
            image={section.image}
            paragraphs={catalog.sections[section.slug].paragraphs}
            alt={catalog.sections[section.slug].title}
            flipped={index % 2 === 1}
            className={cn("border-b-0", "background" in section && section.background)}
            blend={"background" in section}
            imageClassName={"imageClassName" in section ? section.imageClassName : undefined}
            textClassName={"textClassName" in section ? section.textClassName : undefined}
            wide
          >
            <CircleLink href={catalogSectionRoute(section.slug)} className="mt-6">
              {common.explore}
            </CircleLink>
          </FeatureBlock>
        ))}
      </div>

      <FittingCta />
    </>
  );
}
