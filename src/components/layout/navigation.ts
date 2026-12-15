import RouteEnum, { catalogSectionRoute, professionPageRoute } from "@/enums/route.enum";
import { CATALOG_SECTIONS } from "@/constants/catalog";
import { PROFESSION_GATEWAY } from "@/constants/professions";

export const MAIN_NAV = [
  { href: RouteEnum.SERVICE, label: "Service & Warranty" },
  { href: RouteEnum.SUPPORT, label: "Support" },
  { href: RouteEnum.CONFIGURATOR, label: "3D Configurator" },
  // { href: RouteEnum.ABOUT, label: "About" },
  { href: RouteEnum.CONTACT, label: "Contact" },
];

export const DROPDOWN_NAV = [
  {
    label: "Products",
    href: RouteEnum.CATALOG,
    items: CATALOG_SECTIONS.map((section) => ({ href: catalogSectionRoute(section.slug), title: section.title })),
  },
  {
    label: "Professions",
    href: RouteEnum.PROFESSIONS,
    items: PROFESSION_GATEWAY.map((profession) => ({ href: professionPageRoute(profession.slug), title: profession.title })),
  },
];
