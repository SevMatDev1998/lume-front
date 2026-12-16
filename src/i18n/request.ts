import { locale as rootLocale } from "next/root-params";
import { hasLocale, type Locale, type Messages } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { BOOKING_TIME_ZONE } from "@/utils/calendar";
import { routing } from "./routing";

const MESSAGES: Record<Locale, () => Promise<{ default: Messages }>> = {
  hy: () => import("@/messages/hy"),
  ru: () => import("@/messages/ru"),
  en: () => import("@/messages/en"),
};

export default getRequestConfig(async ({ locale: override }) => {
  const requested = override ?? (await rootLocale());
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return { locale, messages: (await MESSAGES[locale]()).default, timeZone: BOOKING_TIME_ZONE };
});
