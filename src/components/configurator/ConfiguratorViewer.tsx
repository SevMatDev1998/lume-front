import { useMessages, useTranslations } from "next-intl";
import { swatch } from "@/constants/catalog";
import { CatalogProduct } from "@/types";
import { optionLabel } from "@/utils/catalog";

export type ConfiguratorSelection = {
  loupe: CatalogProduct;
  magnification: string;
  frame: CatalogProduct;
  color: string;
};

export const ConfiguratorViewer = ({ loupe, magnification, frame, color }: ConfiguratorSelection) => {
  const t = useTranslations("configurator");
  const { options } = useMessages();

  return (
    <div className="relative flex h-full min-h-80 flex-col items-center justify-center gap-6 bg-linear-to-br from-[#e6e9ee] to-[#f7f8fa] p-6">
      <div className="flex items-center gap-10" aria-hidden>
        {[0, 1].map((side) => (
          <span
            key={side}
            className="size-20 rounded-full border-[10px] sm:size-28"
            style={{ borderColor: swatch(color) }}
          />
        ))}
      </div>
      <p className="text-xs tracking-widest text-muted uppercase">{t("placeholder")}</p>
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap justify-center gap-2 text-xs">
        {[loupe.name, magnification, t("frameName", { name: frame.name }), optionLabel(options, color)].filter(Boolean).map((label) => (
          <span key={label} className="rounded-full bg-white/80 px-3 py-1 backdrop-blur">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};
