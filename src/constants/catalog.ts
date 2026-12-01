import loupesPhoto from "@/assets/catalog-loupes.jpg";
import lightsPhoto from "@/assets/catalog-lights.jpg";
import magnificationsPhoto from "@/assets/catalog-magnifications.jpg";
import opticsPhoto from "@/assets/catalog-optics.jpg";
import framesPhoto from "@/assets/catalog-frames.jpg";
import accessoriesPhoto from "@/assets/catalog-accessories.jpg";
import { OptionType } from "@/types";

export const CATALOG_SECTIONS = [
  {
    slug: "loupes",
    image: loupesPhoto,
    imageClassName: "scale-125 origin-[92%_62%]",
    paragraphs: [
      "Discover ExamVision TTL loupes, expertly handcrafted in Denmark and customized to your exact specifications. Combining premium optical components with exceptional Danish craftsmanship, they deliver outstanding clarity, precision, and comfort.",
      "Available in magnifications from 2.3x to 7.6x, tailored to your professional needs.",
    ],
    background: "bg-black",
    title: "Loupes",
    description: "Five loupe systems, Galilean and Kepler. Magnification from 2.3x to 7.6x, made to your measurements.",
  },
  {
    slug: "lights",
    image: lightsPhoto,
    paragraphs: [
      "Enhance your loupes with specialized clinical lighting designed for precision-focused professionals. Bright, white, shadow-free illumination ensures optimal visibility and a clearly defined field of view, helping you achieve the highest level of accuracy in your daily practice.",
    ],
    background: "bg-black",
    title: "LED Lights",
    description: "Bright, white, shadow-free light exactly in your field of view.",
  },
  {
    slug: "magnifications",
    image: magnificationsPhoto,
    background: "bg-black",
    paragraphs: [
      "ExamVision range of precision-engineered loupes, featuring five specialized systems: Galilean Essential, Galilean HD, Kepler Kompakt, Kepler Reflekt, and Kepler Advanced.",
    ],
    title: "Magnifications",
    description: "Which magnification to choose and how the loupe systems differ.",
  },
  {
    slug: "optics-safety",
    image: opticsPhoto,
    background: "bg-black",
    paragraphs: [
      "At ExamVision, we specialize in advanced optical solutions tailored to each professional. Through expert guidance and a personalized approach, we help you achieve optimal vision, improved ergonomics, and greater comfort in your daily practice.",
    ],
    title: "Optics & Safety",
    description: "Lenses, blue light protection and prescription options.",
  },
  {
    slug: "frames",
    image: framesPhoto,
    imageClassName: "scale-140",
    textClassName: "lg:-mt-24",
    background: "bg-black lg:pt-16",
    paragraphs: [
      "Crafted from premium-quality, lightweight materials, ExamVision frames combine exceptional comfort, durability, a remarkably lightweight feel, and elegant aesthetics. Engineered to retain their shape, they provide lasting reliability and comfort throughout the working day.",
    ],
    title: "Frames",
    description: "Lightweight titanium and carbon frames in many colours.",
  },
  {
    slug: "accessories",
    image: accessoriesPhoto,
    background: "bg-black",
    paragraphs: [
      "Complete your ExamVision experience with a curated range of premium accessories, designed to complement your loupes and lighting systems while enhancing convenience and everyday functionality.",
    ],
    title: "Accessories",
    description: "Visionshields, cases, neck cords and temple tips.",
  },
] as const;

export const findCatalogSection = (slug: string) => CATALOG_SECTIONS.find((section) => section.slug === slug);

export const COLOR_SWATCHES: Record<string, string> = {
  Black: "#14181f",
  Raw: "#b9b4ab",
  Red: "#b3262e",
  "Rose Gold": "#c9927d",
  "Blue Slate": "#4f6475",
  "Lunar Grey": "#8b8f96",
  "Midnight Blue": "#1f2a4a",
  "Desert Rose": "#c69b8f",
  "Dusty Gold": "#b89b62",
  "Sage Green": "#8a9a7b",
  "Pure White": "#f1f1ef",
  "Azure Blue": "#2f6fae",
  "Urban Violet": "#5b4a6e",
  "City Green": "#3f5b4a",
  "Downtown Mocha": "#6b4f3f",
};

export const swatch = (color: string) => COLOR_SWATCHES[color] ?? "#9ca3af";

export const OPTION_LABELS: Record<OptionType, string> = {
  MAGNIFICATION: "Magnification",
  COLOR: "Colour",
  SIZE: "Size",
  TEMPLE_TIP: "Temple tips",
};
