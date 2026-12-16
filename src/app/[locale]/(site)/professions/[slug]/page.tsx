import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/i18n/metadata";
import { ProfessionPage as Page } from "@/types";
import { mergeText } from "@/utils/messages";
import RouteEnum, { productRoute, professionPageRoute } from "@/enums/route.enum";
import { PROFESSION_PAGES } from "@/constants/professionPages";
import { ButtonLink, CircleLink } from "@/components/ui";
import { ContactCta } from "@/components/sections/ContactCta";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { PageHeading } from "@/components/sections/PageHeading";
import { LoupesLightsGateway } from "@/components/professions/LoupesLightsGateway";
import { ProfessionArticle } from "@/components/professions/ProfessionArticle";
import { ProfessionFaq } from "@/components/professions/ProfessionFaq";

type Props = PageProps<"/[locale]/professions/[slug]">;

const findPage = async ({ params }: Props) => {
  const pages: Partial<Record<string, Page>> = mergeText(PROFESSION_PAGES, (await getMessages()).professionPages);
  return pages[(await params).slug];
};

export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(PROFESSION_PAGES).map((slug) => ({ slug }));

export const generateMetadata = async (props: Props) => {
  const page = await findPage(props);
  return pageMetadata(professionPageRoute((await props.params).slug), { title: page?.title, description: page?.intro });
};

export default async function ProfessionPage(props: Props) {
  const page = await findPage(props);
  if (!page) notFound();
  const { common, professions } = await getMessages();

  return (
    <>
      <PageHeading
        eyebrow={professions.profession}
        title={page.title}
        image={page.image}
        className="[--heading-bg:#1c1c1e] [&_h1]:max-w-[11em]"
        imageClassName="object-[right_top] max-lg:object-[right_top]"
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
        {page.intro}
      </PageHeading>

      <ProfessionArticle article={page.article} more={page.more} />

      {page.sectors?.map(({ loupe, ...sector }, index) => (
        <FeatureBlock key={sector.title} {...sector} alt={sector.title} flipped={index % 2 === 1} className="border-b-0">
          <CircleLink href={productRoute("loupes", loupe)} className="mt-4">
            {professions.exploreLoupe}
          </CircleLink>
        </FeatureBlock>
      ))}

      {page.faq && <ProfessionFaq faq={page.faq} />}

      <LoupesLightsGateway />
      <ContactCta />
    </>
  );
}
