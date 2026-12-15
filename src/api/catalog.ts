import { CatalogProduct } from "@/types";

export const CATALOG_TAG = "catalog";

export const getCatalog = async (): Promise<CatalogProduct[]> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
    cache: "force-cache",
    next: { tags: [CATALOG_TAG] },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Catalog request failed with ${response.status}`);
  return (await response.json()).data;
};

export const getCategoryProducts = async (category: string) =>
  (await getCatalog()).filter((product) => product.category?.slug === category);

export const getProduct = async (slug: string) => (await getCatalog()).find((product) => product.slug === slug);
