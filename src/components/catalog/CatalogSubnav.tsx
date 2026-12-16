import { Link } from "@/i18n/navigation";
import { getMessages } from "next-intl/server";
import { catalogSectionRoute } from "@/enums/route.enum";
import { CATALOG_SECTIONS } from "@/constants/catalog";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

export const CatalogSubnav = async ({ active }: { active: string }) => {
  const { sections } = (await getMessages()).catalog;

  return (
    <div className="border-b border-line">
      <Container className="flex gap-6 overflow-x-auto text-sm whitespace-nowrap">
        {CATALOG_SECTIONS.map((section) => (
          <Link
            key={section.slug}
            href={catalogSectionRoute(section.slug)}
            className={cn(
              "border-b-2 py-3",
              section.slug === active ? "border-ink font-semibold" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {sections[section.slug].title}
          </Link>
        ))}
      </Container>
    </div>
  );
};
