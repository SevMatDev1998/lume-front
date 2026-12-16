import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { catalogSectionRoute } from "@/enums/route.enum";
import { pageMetadata } from "@/i18n/metadata";
import { CATALOG_SECTIONS, findCatalogSection } from "@/constants/catalog";
import { Container } from "@/components/ui";
import { CatalogSubnav } from "@/components/catalog/CatalogSubnav";
import { SECTION_CONTENT } from "@/components/catalog/sections";
import { ContactCta } from "@/components/sections/ContactCta";

export function generateStaticParams() {
  return CATALOG_SECTIONS.map((section) => ({ section: section.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/catalog/[section]">): Promise<Metadata> {
  const section = findCatalogSection((await params).section);
  if (!section) return {};
  const { title, description } = (await getMessages()).catalog.sections[section.slug];
  return pageMetadata(catalogSectionRoute(section.slug), { title, description });
}

const SectionContent = async ({ params }: Pick<PageProps<"/[locale]/catalog/[section]">, "params">) => {
  const section = findCatalogSection((await params).section);
  if (!section) notFound();
  const Content = SECTION_CONTENT[section.slug];

  return (
    <>
      <CatalogSubnav active={section.slug} />
      <Content />
      {section.slug !== "loupes" && <ContactCta />}
    </>
  );
};

export default async function CatalogSectionPage({ params }: PageProps<"/[locale]/catalog/[section]">) {
  const { common } = await getMessages();

  return (
    <Suspense fallback={<Container className="min-h-96 py-14 text-muted">{common.loading}</Container>}>
      <SectionContent params={params} />
    </Suspense>
  );
}
