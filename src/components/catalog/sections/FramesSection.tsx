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
  const catalog = await getCatalog();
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
        eyebrow="Products"
        title="ExamVision Frames"
        image={headingPhoto}
        className="[--heading-bg:#000]"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              Book a visit
            </ButtonLink>
            <ButtonLink
              href={RouteEnum.CONFIGURATOR}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              Design your own loupe
            </ButtonLink>
          </>
        }
      >
        <p>
          Selecting the right frame to support your loupes is just as important
          as selecting the correct magnification.
          <br />
          With ExamVision, you can expect an extensive range of colours and
          frames that not only provide support, comfort and functionality but
          also elevate your professional appearance.
        </p>
      </PageHeading>

      <div className={APPLE_FONT}>
        {FRAME_DETAILS.map((frame) => (
          <FrameShowcase
            key={frame.slug}
            frame={frame}
            title={nameOf(frame.slug) ?? frame.slug}
            loupeNames={loupeNames}
          />
        ))}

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
};
