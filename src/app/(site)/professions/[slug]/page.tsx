import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RouteEnum, { productRoute } from "@/enums/route.enum";
import { PROFESSION_PAGES } from "@/constants/professionPages";
import { ButtonLink, CircleLink } from "@/components/ui";
import { ContactCta } from "@/components/sections/ContactCta";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { PageHeading } from "@/components/sections/PageHeading";
import { LoupesLightsGateway } from "@/components/professions/LoupesLightsGateway";
import { ProfessionArticle } from "@/components/professions/ProfessionArticle";
import { ProfessionFaq } from "@/components/professions/ProfessionFaq";

type Props = { params: Promise<{ slug: string }> };

const findPage = async ({ params }: Props) => {
  const { slug } = await params;
  return PROFESSION_PAGES.find((page) => page.slug === slug);
};

export const dynamicParams = false;

export const generateStaticParams = () => PROFESSION_PAGES.map(({ slug }) => ({ slug }));

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const page = await findPage(props);
  return { title: page?.title, description: page?.intro };
};

export default async function ProfessionPage(props: Props) {
  const page = await findPage(props);
  if (!page) notFound();

  return (
    <>
      <PageHeading
        eyebrow="Profession"
        title={page.title}
        image={page.image}
        className="[--heading-bg:#1c1c1e] [&_h1]:max-w-[11em]"
        imageClassName="object-[right_top] max-lg:object-[right_top]"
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
        {page.intro}
      </PageHeading>

      <ProfessionArticle article={page.article} more={page.more} />

      {page.sectors?.map(({ loupe, ...sector }, index) => (
        <FeatureBlock key={sector.title} {...sector} alt={sector.title} flipped={index % 2 === 1} className="border-b-0">
          <CircleLink href={productRoute("loupes", loupe)} className="mt-4">
            Explore loupe
          </CircleLink>
        </FeatureBlock>
      ))}

      {page.faq && <ProfessionFaq faq={page.faq} />}

      <LoupesLightsGateway />
      <ContactCta />
    </>
  );
}
