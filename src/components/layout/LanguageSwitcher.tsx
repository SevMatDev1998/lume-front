"use client";

import { useLocale, useTranslations } from "next-intl";
import { MouseEvent } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/utils/cn";

const LABELS = { hy: "ՀԱՅ", ru: "РУС", en: "ENG" };

const keepQuery = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  window.location.assign(event.currentTarget.href + window.location.search + window.location.hash);
};

export const LanguageSwitcher = ({ className }: { className?: string }) => {
  const t = useTranslations("layout");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center gap-2.5 text-xs", className)}>
      {routing.locales.map((locale) => (
        <a
          key={locale}
          href={getPathname({ href: pathname, locale })}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current || undefined}
          onClick={keepQuery}
          className={locale === current ? "font-semibold text-ink" : "text-muted hover:text-ink"}
        >
          {LABELS[locale]}
        </a>
      ))}
    </div>
  );
};
