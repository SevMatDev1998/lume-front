import type { Metadata } from "next";
import { DM_Serif_Display, Inter, Noto_Sans_Armenian, Roboto } from "next/font/google";
import { StoreProvider } from "@/providers/StoreProvider";
import "./globals.css";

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

export const metadata: Metadata = {
  title: {
    template: "%s | Lume",
    default: "Lume · Official ExamVision dealer in Armenia",
  },
  description: "Custom-made ExamVision loupes and LED lights for dentists, hygienists and surgeons in Armenia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${notoArmenian.variable} ${dmSerif.variable} ${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
