import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import RouteEnum from "@/enums/route.enum";

export const Logo = ({ withPartner = true }: { withPartner?: boolean }) => {
  const t = useTranslations("layout");

  return (
    <Link
      href={RouteEnum.HOME}
      aria-label={t("logoLabel")}
      className="flex items-center gap-3 whitespace-nowrap sm:gap-4.5"
    >
      <span className="font-logo text-2xl leading-none">LUME</span>
      {withPartner && (
        <>
          <span aria-hidden className="h-7 w-px bg-line sm:h-8" />
          <span className="flex flex-col gap-0.75">
            <span className="text-[7.5px] leading-none font-medium tracking-[0.16em] text-muted uppercase sm:text-[9.5px]">
              {t("officialDealer")}
            </span>
            <span className="text-xs leading-none font-semibold tracking-[0.04em] sm:text-[15px]">
              ExamVision
            </span>
          </span>
        </>
      )}
    </Link>
  );
};
