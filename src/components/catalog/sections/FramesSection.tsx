import { getMessages } from "next-intl/server";
import headingPhoto from "@/assets/catalog-frames.jpg";
import RouteEnum from "@/enums/route.enum";
import { getCatalog } from "@/api/catalog";
import { FRAME_DETAILS } from "@/constants/frames";
import { BROCHURE_PDF } from "@/constants/optics";
import { ButtonLink, Container } from "@/components/ui";
import { APPLE_FONT } from "@/components/catalog/examvisionStyles";
import { FrameShowcase } from "@/components/catalog/FrameShowcase";
import { PageHeading } from "@/components/sections/PageHeading";

export const FramesSection = async () => {
  const [catalog, { common, frames }] = await Promise.all([getCatalog(), getMessages()]);
  const nameOf = (slug: string) =>
    catalog.find((product) => product.slug === slug)?.name;
  const loupeNames = Object.fromEntries(
    catalog
      .filter((product) => product.category?.slug === "loupes")
      .map((loupe) => [loupe.slug, loupe.name]),
  );

  return (
    <>
      <PageHeading
        eyebrow={common.products}
        title={frames.title}
        image={headingPhoto}
        className="[--heading-bg:#000]"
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
              {common.designOwnLoupe}
            </ButtonLink>
          </>
        }
      >
        <p>
          {frames.intro[0]}
          <br />
          {frames.intro[1]}
        </p>
      </PageHeading>

      <div className={APPLE_FONT}>
        {FRAME_DETAILS.map((frame) => (
          <FrameShowcase
            key={frame.slug}
            frame={{
              ...frame,
              ...frames.items[frame.slug],
              colorGroups: frame.colorGroups.map(({ id, colors }) => ({ name: frames.colorGroups[id], colors })),
              accessories: frame.accessories.map(({ id, ...accessory }) => ({
                ...accessory,
                name: frames.accessories[id],
              })),
            }}
            title={nameOf(frame.slug) ?? frame.slug}
            loupeNames={loupeNames}
          />
        ))}

        <section>
          <Container className="flex flex-col items-start gap-6 py-14 sm:py-20">
            <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">
              {common.downloads}
            </h2>
            <ButtonLink
              href={BROCHURE_PDF}
              target="_blank"
              rel="noreferrer"
            >
              {common.brochure}
            </ButtonLink>
          </Container>
        </section>
      </div>
    </>
  );
};
