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
    background: "bg-black",
  },
  {
    slug: "lights",
    image: lightsPhoto,
    background: "bg-black",
  },
  {
    slug: "magnifications",
    image: magnificationsPhoto,
    background: "bg-black",
  },
  {
    slug: "optics-safety",
    image: opticsPhoto,
    background: "bg-black",
  },
  {
    slug: "frames",
    image: framesPhoto,
    imageClassName: "scale-140",
    textClassName: "lg:-mt-24",
    background: "bg-black lg:pt-16",
  },
  {
    slug: "accessories",
    image: accessoriesPhoto,
    background: "bg-black",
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

export const OPTION_TYPES: OptionType[] = ["MAGNIFICATION", "COLOR", "SIZE", "TEMPLE_TIP"];
