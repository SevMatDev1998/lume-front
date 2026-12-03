import headingPhoto from "@/assets/catalog-accessories.jpg";
import { productRoute } from "@/enums/route.enum";
import { LIGHT_ACCESSORIES, LOUPE_ACCESSORIES } from "@/constants/accessories";
import { ButtonLink, CircleLink } from "@/components/ui";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";

const AccessoryBlocks = ({
  items,
  startFlipped,
}: {
  items: (typeof LOUPE_ACCESSORIES)[number][];
  startFlipped?: boolean;
}) =>
  items.map(({ slug, title, subtitle, image, paragraphs, pdf }, index) => (
    <FeatureBlock
      key={slug}
      title={title}
      subtitle={subtitle}
      image={image}
      paragraphs={paragraphs}
      alt={title}
      flipped={(index % 2 === 1) !== Boolean(startFlipped)}
      className="border-b-0"
    >
      {pdf && (
        <a href={pdf.href} target="_blank" rel="noreferrer" className="text-lg font-light underline">
          {pdf.label}
        </a>
      )}
      <CircleLink href={productRoute("accessories", slug)} className="mt-4">
        Explore
      </CircleLink>
    </FeatureBlock>
  ));

export const AccessoriesSection = () => (
  <>
    <PageHeading
      eyebrow="ExamVision"
      title="Accessories"
      image={headingPhoto}
      className="[--heading-bg:#2c2c2e]"
      fullScreen
      actions={
        <>
          <ButtonLink href="#loupes" variant="light">
            Loupes accessories
          </ButtonLink>
          <ButtonLink
            href="#lights"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-ink"
          >
            Lights accessories
          </ButtonLink>
        </>
      }
    >
      ExamVision provides a range of products which complement and complete your loupes. Our specialists in optics and
      ergonomics ensure a solution tailored entirely to you.
    </PageHeading>

    <SectionIntro id="loupes" title="Loupe Accessories">
      <p>
        The ExamVision range of loupe and light accessories adds unique design features and functionality to your
        loupes.
      </p>
    </SectionIntro>
    <AccessoryBlocks items={LOUPE_ACCESSORIES} />

    <div className="bg-[#f6f6f6]">
      <SectionIntro id="lights" title="Lights Accessories">
        <p>ExamVision provides a range of products which complement and complete your light.</p>
      </SectionIntro>
      <AccessoryBlocks items={LIGHT_ACCESSORIES} startFlipped />
    </div>
  </>
);
