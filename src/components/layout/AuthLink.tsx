"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ComponentProps } from "react";
import RouteEnum from "@/enums/route.enum";
import useAuth from "@/hooks/useAuth";

export const AuthLink = (props: Omit<ComponentProps<typeof Link>, "href" | "children">) => {
  const t = useTranslations("common");
  const { status } = useAuth();
  const isUser = status === "user";

  return (
    <Link href={isUser ? RouteEnum.ACCOUNT : RouteEnum.LOGIN} {...props}>
      {isUser ? t("myAccount") : t("logIn")}
    </Link>
  );
};
