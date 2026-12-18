"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { MouseEvent, useRef } from "react";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink } from "@/components/ui";
import useAuth from "@/hooks/useAuth";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import type { SiteNav } from "./navigation";

export const MobileMenu = ({ nav }: { nav: SiteNav }) => {
  const t = useTranslations("layout");
  const tCommon = useTranslations("common");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { status } = useAuth();

  const closeOnLinkClick = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest("a")) dialogRef.current?.close();
  };

  return (
    <div className="min-[1440px]:hidden">
      <button
        onClick={() => dialogRef.current?.showModal()}
        aria-label={t("openMenu")}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        className="flex size-10 items-center justify-center text-xl"
      >
        ☰
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label={t("menu")}
        onClick={closeOnLinkClick}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink backdrop:bg-transparent open:flex open:flex-col"
      >
        <div className="flex h-header shrink-0 items-center justify-between border-b border-line px-4 sm:px-6">
          <Logo />
          <form method="dialog">
            <button aria-label={t("closeMenu")} className="-mr-2 flex size-10 items-center justify-center text-xl">
              ✕
            </button>
          </form>
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto px-4 pt-2 pb-6 sm:px-6">
          {nav.dropdown.map((menu) => (
            <details key={menu.href} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {menu.label}
                <span className="text-sm text-muted transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="flex flex-col pb-3">
                <Link href={menu.href} className="py-2 text-sm font-medium">
                  {menu.allLabel}
                </Link>
                {menu.items.map((item) => (
                  <Link key={item.href} href={item.href} className="py-2 text-sm text-muted">
                    {item.title}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          {nav.main.map((item) => (
            <Link key={item.href} href={item.href} className="border-b border-line py-4 text-lg font-semibold">
              {item.label}
            </Link>
          ))}
          <div className="mt-auto flex flex-col gap-2 pt-6">
            <LanguageSwitcher className="justify-center gap-6 py-3 text-sm" />
            <ButtonLink href={RouteEnum.BOOKING} block>
              {tCommon("bookVisit")}
            </ButtonLink>
            {status === "user" ? (
              <ButtonLink href={RouteEnum.ACCOUNT} variant="outline" block>
                {tCommon("myAccount")}
              </ButtonLink>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <ButtonLink href={RouteEnum.LOGIN} variant="outline" block>
                  {tCommon("logIn")}
                </ButtonLink>
                <ButtonLink href={RouteEnum.REGISTER} variant="outline" block>
                  {tCommon("signUp")}
                </ButtonLink>
              </div>
            )}
          </div>
        </nav>
      </dialog>
    </div>
  );
};
