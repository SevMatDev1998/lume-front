import type { Metadata } from "next";
import { type Locale } from "next-intl";
import { getLocale } from "next-intl/server";
import { getPathname } from "./navigation";
import { routing } from "./routing";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const localizedUrl = (href: string, locale: Locale) => new URL(getPathname({ href, locale }), SITE_URL).href;

export const languageUrls = (href: string) => ({
  ...Object.fromEntries(routing.locales.map((locale) => [locale, localizedUrl(href, locale)])),
  "x-default": localizedUrl(href, routing.defaultLocale),
});

export const pageMetadata = async (
  href: string,
  meta: Pick<Metadata, "title" | "description">,
): Promise<Metadata> => ({
  ...meta,
  alternates: { canonical: localizedUrl(href, await getLocale()), languages: languageUrls(href) },
});
