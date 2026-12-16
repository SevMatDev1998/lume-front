import type { Messages } from "next-intl";
import { CatalogProduct, OptionType } from "@/types";

export const optionValues = (product: CatalogProduct, type: OptionType) => product.options[type] ?? [];

export const specValue = (product: CatalogProduct, label: string) =>
  product.specs.find((spec) => spec.label === label)?.value;

export const optionLabel = ({ colors, sizes }: Messages["options"], value: string) => {
  const labels: Record<string, string> = { ...colors, ...sizes };
  return labels[value] ?? value;
};
