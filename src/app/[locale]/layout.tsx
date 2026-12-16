import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { DM_Serif_Display, Inter, Noto_Sans_Armenian, Roboto } from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/i18n/metadata";
import { StoreProvider } from "@/providers/StoreProvider";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const notoArmenian = Noto_Sans_Armenian({
  variable: "--font-armenian",
  subsets: ["armenian"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

const roboto = Roboto({
  variable: "--font-roboto-face",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "700"],
});

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async (): Promise<Metadata> => {
  const { title, description } = (await getMessages()).home.meta;
  return { metadataBase: new URL(SITE_URL), title: { template: "%s | Lume", default: title }, description };
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const { common, errors, layout, options, order, booking, configurator, viewer, auth, account, dates } =
    await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${notoArmenian.variable} ${dmSerif.variable} ${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider
          messages={{ common, errors, layout, options, order, booking, configurator, viewer, auth, account, dates }}
        >
          <StoreProvider>{children}</StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
