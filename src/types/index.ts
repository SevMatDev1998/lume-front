import type { StaticImageData } from "next/image";
import { PROFESSIONS } from "@/constants/professions";
import { VISIT_PURPOSES, VISIT_TYPES } from "@/constants/booking";

export type Profession = (typeof PROFESSIONS)[number];
export type VisitType = (typeof VISIT_TYPES)[number];
export type VisitPurpose = (typeof VISIT_PURPOSES)[number];
export type InquiryStatus = "NEW" | "IN_PROGRESS" | "CLOSED";
export type BookingStatus = "NEW" | "CONFIRMED" | "DONE" | "CANCELLED";
export type OptionType = "MAGNIFICATION" | "COLOR" | "SIZE" | "TEMPLE_TIP";

export interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  profession: Profession | null;
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
}

export type ProfileInput = Partial<
  Pick<User, "firstName" | "lastName" | "phone" | "profession">
>;

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export interface Inquiry {
  id: string;
  selection: string | null;
  comment: string | null;
  status: InquiryStatus;
  createdAt: string;
  product: { id: string; name: string; slug: string } | null;
}

export interface InquiryInput {
  productSlug?: string;
  selection?: string;
  comment?: string;
}

export interface Booking {
  id: string;
  startsAt: string;
  visitType: VisitType;
  purpose: VisitPurpose;
  comment: string | null;
  status: BookingStatus;
  createdAt: string;
}

export type BookingInput = Pick<
  Booking,
  "startsAt" | "visitType" | "purpose"
> & { comment?: string };

export interface BookingSchedule {
  timeZone: string;
  daysAhead: number;
  slots: string[];
}

export interface LoupeHotspot {
  x: number;
  y: number;
  title: string;
  text: string;
}

export interface LoupeMagnification {
  value: string;
  fieldOfView: string;
  depthOfField: string;
  image: StaticImageData;
  use: string;
}

export interface ShowcaseHero {
  hero: {
    image: StaticImageData;
    background: string;
    imageClassName?: string;
    intro: string;
    highlight: string;
  };
  stats: { value: string; label: string }[];
}

export interface ShowcaseFeature {
  title: string;
  image: StaticImageData;
  subtitle?: string;
  paragraphs?: readonly string[];
  points?: string[];
}

export type ArticleSection = Partial<Pick<ShowcaseFeature, "title" | "paragraphs" | "points">>;

export interface ProfessionCard {
  slug: string;
  title: string;
  text: string;
  image: StaticImageData;
}

export interface ProfessionPage {
  title: string;
  intro: string;
  image: StaticImageData;
  article: ArticleSection[];
  more: ArticleSection[];
  sectors?: (ShowcaseFeature & { loupe: string })[];
  faq?: { question: string; answer: string[] }[];
}

export interface LightPage extends ShowcaseHero {
  features: ShowcaseFeature[];
}

export interface LoupePage extends ShowcaseHero {
  details: { image: StaticImageData; spots: LoupeHotspot[] }[];
  magnifications: LoupeMagnification[];
  viewer: { eyebrow: string; title: string; text: string };
  light?: { image: StaticImageData; paragraphs: string[] };
  frames: { name: string; image: StaticImageData }[];
}

export interface MagnificationRow extends Omit<LoupeMagnification, "value" | "image" | "use"> {
  title: string;
  text: string;
  loupe: string;
  loupeSlug: string;
  image: StaticImageData;
  benefits: string[];
}

export interface FrameDetail {
  slug: string;
  intro: string[];
  description: string;
  gallery: readonly StaticImageData[];
  colorGroups: { name: string; colors: readonly { name: string; hex: string; image: StaticImageData }[] }[];
  accessories: { name: string; href: string; image?: StaticImageData }[];
  loupes: readonly string[];
  sizes: readonly string[];
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  images: string[];
  pdfUrl: string | null;
  category: { slug: string; name: string } | null;
  subcategory: { slug: string; name: string };
  specs: { label: string; value: string }[];
  options: Partial<Record<OptionType, string[]>>;
}
