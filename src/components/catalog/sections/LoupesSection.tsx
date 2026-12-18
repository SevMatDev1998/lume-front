import { getMessages } from "next-intl/server";
import headingPhoto from "@/assets/loupes-heading.jpg";
import RouteEnum, { catalogSectionRoute } from "@/enums/route.enum";
import { getCategoryProducts } from "@/api/catalog";
import { ButtonLink, Container } from "@/components/ui";
import { ModelCard } from "@/components/catalog/ModelCard";
import { PageHeading } from "@/components/sections/PageHeading";
import { LoupeSolutions } from "@/components/catalog/LoupeSolutions";

export const LoupesSection = async () => {
  const [products, { common, loupes }] = await Promise.all([getCategoryProducts("loupes"), getMessages()]);

  return (
    <>
      <PageHeading
        eyebrow={common.products}
        title={loupes.title}
        image={headingPhoto}
        className="[--heading-bg:#3a3d3e]"
        imageClassName="max-lg:object-[calc(50%-10px)_top] lg:[transform:translate(22%,18%)_scale(1.5)] xl:[transform:translate(8%,18%)_scale(1.5)]"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              {common.bookVisit}
            </ButtonLink>
            <ButtonLink
              href={RouteEnum.CONFIGURATOR}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {loupes.designOwn}
            </ButtonLink>
          </>
        }
      >
        {loupes.intro}
      </PageHeading>

      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((model) => (
            <ModelCard key={model.slug} product={model} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={catalogSectionRoute("magnifications")} variant="outline">
            {loupes.compare}
          </ButtonLink>
        </div>
      </Container>

      <LoupeSolutions />
    </>
  );
};
