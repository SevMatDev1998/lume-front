import { getMessages } from "next-intl/server";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink } from "@/components/ui";

export const NotFoundContent = async () => {
  const { common, sections } = await getMessages();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-7xl font-semibold">404</p>
      <p className="text-muted">{sections.notFound.text}</p>
      <div className="flex gap-3">
        <ButtonLink href={RouteEnum.HOME}>{sections.notFound.home}</ButtonLink>
        <ButtonLink href={RouteEnum.CATALOG} variant="outline">
          {common.products}
        </ButtonLink>
      </div>
    </div>
  );
};
