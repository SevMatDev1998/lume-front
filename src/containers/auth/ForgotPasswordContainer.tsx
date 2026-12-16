"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { Button, Field, Input } from "@/components/ui";
import { useForgotPasswordMutation } from "@/services/auth/auth.service";
import { ForgotPasswordFormType, forgotPasswordSchema } from "@/yupValidation/AuthValidation";
import useApiErrorMessage from "@/hooks/useApiErrorMessage";

const ForgotPasswordContainer = () => {
  const t = useTranslations("auth");
  const getApiErrorMessage = useApiErrorMessage();
  const [forgotPassword, { isLoading, isSuccess }] = useForgotPasswordMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormType>({ resolver: yupResolver(forgotPasswordSchema) });

  const onSubmit = async (data: ForgotPasswordFormType) => {
    try {
      await forgotPassword(data).unwrap();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  if (isSuccess) {
    return <p className="rounded-lg bg-soft p-4 text-sm">{t("forgot.done")}</p>;
  }

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Field label={t("fields.email")} error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Button type="submit" block disabled={isLoading}>
        {isLoading ? t("forgot.sending") : t("forgot.send")}
      </Button>
    </form>
  );
};

export default ForgotPasswordContainer;
