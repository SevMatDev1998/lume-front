import { getMessages } from "next-intl/server";
import headingPhoto from "@/assets/catalog-accessories.jpg";
import { productRoute } from "@/enums/route.enum";
import { LIGHT_ACCESSORIES, LOUPE_ACCESSORIES } from "@/constants/accessories";
import { ShowcaseFeature } from "@/types";
import { ButtonLink, CircleLink } from "@/components/ui";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";

type AccessoryBlocksProps = {
  items: (ShowcaseFeature & { slug: string; pdf?: string })[];
  startFlipped?: boolean;
};

const AccessoryBlocks = async ({ items, startFlipped }: AccessoryBlocksProps) => {
  const { accessories, common } = await getMessages();

  return items.map(({ slug, title, subtitle, image, paragraphs, pdf }, index) => (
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
        <a href={pdf} target="_blank" rel="noreferrer" className="text-lg font-light underline">
          {accessories.sizes}
        </a>
      )}
      <CircleLink href={productRoute("accessories", slug)} className="mt-4">
        {common.explore}
      </CircleLink>
    </FeatureBlock>
  ));
};

export const AccessoriesSection = async () => {
  const { accessories } = await getMessages();
  const loupeItems = LOUPE_ACCESSORIES.map((item) => ({ ...item, ...accessories.items[item.slug] }));
  const lightItems = LIGHT_ACCESSORIES.map((item) => ({ ...item, ...accessories.items[item.slug] }));

  return (
    <>
      <PageHeading
        eyebrow="ExamVision"
        title={accessories.title}
        image={headingPhoto}
        className="[--heading-bg:#2c2c2e]"
        fullScreen
        actions={
          <>
            <ButtonLink href="#loupes" variant="light">
              {accessories.loupesLink}
            </ButtonLink>
            <ButtonLink
              href="#lights"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {accessories.lightsLink}
            </ButtonLink>
          </>
        }
      >
        {accessories.intro}
      </PageHeading>

      <SectionIntro id="loupes" title={accessories.loupesTitle}>
        <p>{accessories.loupesText}</p>
      </SectionIntro>
      <AccessoryBlocks items={loupeItems} />

      <div className="bg-[#f6f6f6]">
        <SectionIntro id="lights" title={accessories.lightsTitle}>
          <p>{accessories.lightsText}</p>
        </SectionIntro>
        <AccessoryBlocks items={lightItems} startFlipped />
      </div>
    </>
  );
};
