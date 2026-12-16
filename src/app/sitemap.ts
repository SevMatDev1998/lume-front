import type { MetadataRoute } from "next";
import { getCatalog } from "@/api/catalog";
import { CATALOG_SECTIONS } from "@/constants/catalog";
import { PROFESSION_GATEWAY } from "@/constants/professions";
import RouteEnum, { catalogSectionRoute, productRoute, professionPageRoute } from "@/enums/route.enum";
import { languageUrls, localizedUrl } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";

const PAGES = [
  RouteEnum.HOME,
  RouteEnum.CATALOG,
  RouteEnum.CONFIGURATOR,
  RouteEnum.PROFESSIONS,
  RouteEnum.SERVICE,
  RouteEnum.SUPPORT,
  RouteEnum.BOOKING,
  RouteEnum.CONTACT,
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = (await getCatalog()).flatMap(({ category, slug }) =>
    category ? [productRoute(category.slug, slug)] : [],
  );
  const hrefs = [
    ...PAGES,
    ...CATALOG_SECTIONS.map(({ slug }) => catalogSectionRoute(slug)),
    ...PROFESSION_GATEWAY.map(({ slug }) => professionPageRoute(slug)),
    ...products,
  ];

  return hrefs.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(href, locale),
      alternates: { languages: languageUrls(href) },
    })),
  );
}
