import { Link } from "@/i18n/navigation";
import { getMessages } from "next-intl/server";
import RouteEnum, { catalogSectionRoute } from "@/enums/route.enum";
import { CATALOG_SECTIONS } from "@/constants/catalog";
import { Container } from "@/components/ui";
import { Logo } from "./Logo";
import { mainNav } from "./navigation";

export const Footer = async () => {
  const messages = await getMessages();
  const { common, layout, catalog } = messages;

  return (
    <footer className="mt-auto border-t border-line bg-soft">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-sm text-muted">{layout.dealer}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 text-xs tracking-wider text-muted uppercase">{common.products}</span>
          {CATALOG_SECTIONS.map((section) => (
            <Link key={section.slug} href={catalogSectionRoute(section.slug)} className="hover:underline">
              {catalog.sections[section.slug].title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 text-xs tracking-wider text-muted uppercase">{layout.company}</span>
          {mainNav(messages).map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
          <Link href={RouteEnum.ACCOUNT} className="hover:underline">
            {common.myAccount}
          </Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 text-xs tracking-wider text-muted uppercase">{layout.contact}</span>
          <span>+374 77 210119</span>
          <span>artush.stomatology@gmail.com</span>
          <span>{layout.address}</span>
        </div>
      </Container>
      <Container className="border-t border-line py-5 text-xs text-muted">
        {layout.copyright}
      </Container>
    </footer>
  );
};
