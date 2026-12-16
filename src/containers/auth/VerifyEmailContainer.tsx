"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import RouteEnum from "@/enums/route.enum";
import { Button, ButtonLink } from "@/components/ui";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { useConfirmEmailMutation, useResendConfirmationMutation } from "@/services/auth/auth.service";
import useApiErrorMessage from "@/hooks/useApiErrorMessage";

const ConfirmToken = ({ token }: { token: string }) => {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const getApiErrorMessage = useApiErrorMessage();
  const [confirmEmail, { isSuccess, isError, error }] = useConfirmEmailMutation();
  const requested = useRef(false);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;
    confirmEmail({ token });
  }, [confirmEmail, token]);

  if (isSuccess) {
    return (
      <>
        <AuthHeading title={t("verify.confirmed")}>{t("verify.confirmedText")}</AuthHeading>
        <ButtonLink href={RouteEnum.LOGIN} block>
          {tCommon("logIn")}
        </ButtonLink>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <AuthHeading title={t("verify.invalid")}>{getApiErrorMessage(error)}</AuthHeading>
        <ButtonLink href={RouteEnum.LOGIN} variant="outline" block>
          {t("forgot.back")}
        </ButtonLink>
      </>
    );
  }

  return <AuthHeading title={t("verify.confirming")} />;
};

const CheckInbox = ({ email }: { email: string | null }) => {
  const t = useTranslations("auth");
  const getApiErrorMessage = useApiErrorMessage();
  const [resend, { isLoading }] = useResendConfirmationMutation();

  const handleResend = async () => {
    if (!email) return;
    try {
      await resend({ email }).unwrap();
      toast.success(t("verify.resent"));
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <>
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-soft text-xl">✉</div>
      <AuthHeading title={t("verify.check")}>
        {email ? t("verify.checkEmail", { email }) : t("verify.checkText")}
      </AuthHeading>
      {email && (
        <Button variant="outline" onClick={handleResend} disabled={isLoading}>
          {t("verify.resend")}
        </Button>
      )}
    </>
  );
};

const VerifyEmailContainer = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return <div className="text-center">{token ? <ConfirmToken token={token} /> : <CheckInbox email={searchParams.get("email")} />}</div>;
};

export default VerifyEmailContainer;
