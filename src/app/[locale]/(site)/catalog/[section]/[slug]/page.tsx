import type { Metadata } from "next";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { pageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { catalogSectionRoute, productRoute, RouteEnum } from "@/enums/route.enum";
import { Badge, ButtonLink, Chip, Container } from "@/components/ui";
import { ProductGallery } from "@/components/product/ProductGallery";
import { OrderButton } from "@/components/product/OrderButton";
import { findCatalogSection, OPTION_TYPES } from "@/constants/catalog";
import { LOUPE_PAGES } from "@/constants/loupes";
import { LoupeShowcase } from "@/components/loupe/LoupeShowcase";
import { LIGHT_PAGES } from "@/constants/lightPages";
import { LightShowcase } from "@/components/light/LightShowcase";
import { PageHeading } from "@/components/sections/PageHeading";
import { getCatalog, getProduct } from "@/api/catalog";
import { LightPage, LoupePage, OptionType } from "@/types";
import { optionLabel, optionValues } from "@/utils/catalog";
import { mergeText } from "@/utils/messages";

const ORDER_OPTION_TYPES: OptionType[] = ["MAGNIFICATION", "COLOR", "SIZE"];

export async function generateStaticParams() {
  return (await getCatalog()).flatMap((product) =>
    product.category
      ? [{ section: product.category.slug, slug: product.slug }]
      : [],
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/catalog/[section]/[slug]">): Promise<Metadata> {
  const { section, slug } = await params;
  const product = await getProduct(slug);
  return product
    ? pageMetadata(productRoute(section, slug), { title: product.name, description: product.description ?? undefined })
    : {};
}

const ProductContent = async ({
  params,
}: Pick<PageProps<"/[locale]/catalog/[section]/[slug]">, "params">) => {
  const { section, slug } = await params;
  const product = await getProduct(slug);
  if (!product?.category || product.category.slug !== section) notFound();

  const t = await getTranslations("product");
  const messages = await getMessages();
  const { common, options } = messages;
  const subcategories: Record<string, string> = messages.product.subcategories;
  const subcategoryName = subcategories[product.subcategory.slug] ?? product.subcategory.name;
  const catalogSection = findCatalogSection(section);
  const categoryName = catalogSection ? messages.catalog.sections[catalogSection.slug].title : product.category.name;

  const optionGroups = OPTION_TYPES.map((type) => ({
    type,
    values: optionValues(product, type),
  })).filter(({ values }) => values.length > 0);
  const orderOption = ORDER_OPTION_TYPES.map((type) => ({
    type,
    values: optionValues(product, type),
  })).find(({ values }) => values.length > 1);

  const loupePages: Partial<Record<string, LoupePage>> = mergeText(LOUPE_PAGES, messages.loupes.pages);
  const lightPages: Partial<Record<string, LightPage>> = mergeText(LIGHT_PAGES, messages.lights.pages);
  const loupePage = loupePages[product.slug];
  const lightPage = lightPages[product.slug];
  const hero = (loupePage ?? lightPage)?.hero;

  return (
    <>
      {hero && (
        <PageHeading
          eyebrow={
            lightPage
              ? t("lightEyebrow")
              : t("systemEyebrow", { system: subcategoryName })
          }
          title={product.name}
          image={hero.image}
          className={hero.background}
          imageClassName={hero.imageClassName}
          fullScreen
          actions={
            <>
              <ButtonLink href={RouteEnum.BOOKING} variant="light">
                {common.bookVisit}
              </ButtonLink>
              <ButtonLink
                href={
                  lightPage
                    ? `${catalogSectionRoute(section)}#range`
                    : RouteEnum.CONFIGURATOR
                }
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-ink"
              >
                {lightPage ? t("allLights") : common.configure3d}
              </ButtonLink>
            </>
          }
        >
          <p className="max-sm:hidden">{hero.intro}</p>
          <p className="text-xl leading-snug font-semibold sm:text-2xl">
            {hero.highlight}
          </p>
        </PageHeading>
      )}
      {loupePage && <LoupeShowcase name={product.name} page={loupePage} />}
      {lightPage && <LightShowcase name={product.name} page={lightPage} />}
      {!hero && (
        <Container className="py-8">
          <nav className="mb-6 text-xs text-muted">
            <Link href={RouteEnum.CATALOG}>{common.products}</Link> /{" "}
            <Link href={catalogSectionRoute(section)}>
              {categoryName}
            </Link>{" "}
            / {product.name}
          </nav>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <ProductGallery images={product.images} name={product.name} />
            <div className="flex flex-col gap-5">
              <Badge>ExamVision · {subcategoryName}</Badge>
              <h1 className="text-3xl font-semibold">{product.name}</h1>
              {product.description && (
                <p className="text-muted">{product.description}</p>
              )}
              {optionGroups.map(({ type, values }) => (
                <div key={type}>
                  <p className="mb-2 text-xs tracking-wider text-muted uppercase">
                    {options.labels[type]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {values.map((value) => (
                      <Chip key={value} className="px-3 py-1 text-sm">
                        {optionLabel(options, value)}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-3">
                <OrderButton
                  productSlug={product.slug}
                  productName={product.name}
                  options={
                    orderOption && {
                      label: options.labels[orderOption.type],
                      values: orderOption.values,
                    }
                  }
                />
                <ButtonLink href={RouteEnum.CONFIGURATOR} variant="outline">
                  {common.configure3d}
                </ButtonLink>
                {product.pdfUrl && (
                  <ButtonLink
                    href={product.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="outline"
                  >
                    {t("downloadPdf")}
                  </ButtonLink>
                )}
              </div>
              {product.specs.length > 0 && (
                <dl className="grid grid-cols-2 gap-2">
                  {product.specs.map(({ label, value }) => (
                    <div key={label} className="rounded-lg bg-soft p-3">
                      <dt className="text-xs text-muted">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </Container>
      )}
    </>
  );
};

export default async function ProductPage({
  params,
}: PageProps<"/[locale]/catalog/[section]/[slug]">) {
  const { common } = await getMessages();

  return (
    <Suspense
      fallback={<Container className="py-8 text-muted">{common.loading}</Container>}
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
