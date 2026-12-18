import { Link } from "@/i18n/navigation";
import { getMessages } from "next-intl/server";
import RouteEnum from "@/enums/route.enum";
import { Container } from "@/components/ui";
import { Logo } from "./Logo";
import { AuthLink } from "./AuthLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { ScrollHeader } from "./ScrollHeader";
import { dropdownNav, mainNav } from "./navigation";

const STAGGER_MS = 50;
const SLIDE_AWAY =
  "transition-[translate,opacity] duration-400 ease-[cubic-bezier(.25,.46,.45,.94)] min-[1440px]:group-data-[scroll=down]/header:-translate-y-header min-[1440px]:group-data-[scroll=down]/header:opacity-0";

export const Header = async () => {
  const messages = await getMessages();
  const main = mainNav(messages);
  const dropdown = dropdownNav(messages);
  const items = [
    ...dropdown.map(({ label, href, items }) => <NavDropdown key={href} label={label} href={href} items={items} />),
    ...main.map((item) => (
      <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-ink">
        {item.label}
      </Link>
    )),
  ];

  return (
    <>
      <Link
        href={RouteEnum.BOOKING}
        className="block bg-black py-1.5 text-center text-[13px] text-white transition-opacity hover:opacity-75"
      >
        {messages.common.bookVisit}
      </Link>
      <ScrollHeader className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur transition-[background-color,border-color,backdrop-filter] duration-500 data-[scroll=down]:pointer-events-none data-[scroll=down]:border-transparent data-[scroll=down]:bg-transparent data-[scroll=down]:backdrop-blur-none">
        <Container className="relative flex h-header items-center justify-end gap-4 sm:justify-between 2xl:gap-6">
          <div className="pointer-events-auto absolute left-1/2 -translate-x-1/2 rounded-xl transition-[background-color,box-shadow,translate,opacity] duration-500 max-[1440px]:group-data-[scroll=down]/header:-translate-y-header max-[1440px]:group-data-[scroll=down]/header:opacity-0 sm:static sm:translate-x-0 min-[1440px]:-ml-5 min-[1440px]:px-5 min-[1440px]:py-3 min-[1440px]:group-data-[scroll=down]/header:bg-white min-[1440px]:group-data-[scroll=down]/header:shadow-[0_0_24px_rgb(0_0_0/0.12)]">
            <Logo />
          </div>
          <nav className="hidden items-center gap-4 font-nav text-sm leading-[1.3125rem] text-black 2xl:gap-8 min-[1440px]:flex">
            {items.map((item, index) => (
              <div key={item.key} className={SLIDE_AWAY} style={{ transitionDelay: `${index * STAGGER_MS}ms` }}>
                {item}
              </div>
            ))}
          </nav>
          <div
            className={`hidden items-center gap-4 min-[1440px]:flex ${SLIDE_AWAY}`}
            style={{ transitionDelay: `${items.length * STAGGER_MS}ms` }}
          >
            <LanguageSwitcher />
            <AuthLink className="font-nav text-sm leading-[1.3125rem] whitespace-nowrap text-black underline-offset-4 hover:underline" />
          </div>
          <div className="pointer-events-auto -mr-2 rounded-xl transition-[background-color,box-shadow] duration-500 group-data-[scroll=down]/header:bg-white group-data-[scroll=down]/header:shadow-[0_0_24px_rgb(0_0_0/0.12)] min-[1440px]:hidden">
            <MobileMenu nav={{ main, dropdown }} />
          </div>
        </Container>
      </ScrollHeader>
    </>
  );
};
