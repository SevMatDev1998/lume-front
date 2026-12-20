import { CatalogProduct } from "@/types";
import products from "./products.json";

export const PRODUCTS: CatalogProduct[] = products;

export const getCategoryProducts = (category: string) =>
  PRODUCTS.filter((product) => product.category.slug === category);

export const getProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
