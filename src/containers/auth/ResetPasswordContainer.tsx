"use client";

import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import RouteEnum from "@/enums/route.enum";
import { Button, ButtonLink, Field, Input } from "@/components/ui";
import { useResetPasswordMutation } from "@/services/auth/auth.service";
import { ResetPasswordFormType, resetPasswordSchema } from "@/yupValidation/AuthValidation";
import useApiErrorMessage from "@/hooks/useApiErrorMessage";

const ResetPasswordContainer = () => {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const getApiErrorMessage = useApiErrorMessage();
  const tAccount = useTranslations("account");
  const token = useSearchParams().get("token");
  const [resetPassword, { isLoading, isSuccess }] = useResetPasswordMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormType>({ resolver: yupResolver(resetPasswordSchema) });

  const onSubmit = async ({ newPassword }: ResetPasswordFormType) => {
    try {
      await resetPassword({ token: token!, newPassword }).unwrap();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  if (!token) {
    return <p className="rounded-lg bg-soft p-4 text-sm">{t("reset.incomplete")}</p>;
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col gap-4">
        <p className="rounded-lg bg-soft p-4 text-sm">{t("reset.done")}</p>
        <ButtonLink href={RouteEnum.LOGIN} block>
          {tCommon("logIn")}
        </ButtonLink>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Field label={t("fields.newPassword")} error={errors.newPassword?.message}>
        <Input type="password" autoComplete="new-password" {...register("newPassword")} />
      </Field>
      <Field label={t("fields.repeatPassword")} error={errors.confirmedPassword?.message}>
        <Input type="password" autoComplete="new-password" {...register("confirmedPassword")} />
      </Field>
      <Button type="submit" block disabled={isLoading}>
        {isLoading ? tAccount("saving") : tAccount("save")}
      </Button>
    </form>
  );
};

export default ResetPasswordContainer;
