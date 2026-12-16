import type { Messages } from "next-intl";
import RouteEnum, { catalogSectionRoute, professionPageRoute } from "@/enums/route.enum";
import { CATALOG_SECTIONS } from "@/constants/catalog";
import { PROFESSION_GATEWAY } from "@/constants/professions";

export const mainNav = ({ layout }: Messages) => [
  { href: RouteEnum.SERVICE, label: layout.service },
  { href: RouteEnum.SUPPORT, label: layout.support },
  { href: RouteEnum.CONFIGURATOR, label: layout.configurator },
  // { href: RouteEnum.ABOUT, label: "About" },
  { href: RouteEnum.CONTACT, label: layout.contact },
];

export const dropdownNav = ({ common, layout, catalog, professions }: Messages) => [
  {
    label: common.products,
    allLabel: layout.allProducts,
    href: RouteEnum.CATALOG,
    items: CATALOG_SECTIONS.map(({ slug }) => ({
      href: catalogSectionRoute(slug),
      title: catalog.sections[slug].title,
    })),
  },
  {
    label: layout.professions,
    allLabel: layout.allProfessions,
    href: RouteEnum.PROFESSIONS,
    items: PROFESSION_GATEWAY.map(({ slug }) => ({
      href: professionPageRoute(slug),
      title: professions.gateway[slug].title,
    })),
  },
];

export type SiteNav = { main: ReturnType<typeof mainNav>; dropdown: ReturnType<typeof dropdownNav> };
