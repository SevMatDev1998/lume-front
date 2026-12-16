"use client";

import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import RouteEnum from "@/enums/route.enum";
import { Button, Field, Input } from "@/components/ui";
import { useLoginMutation } from "@/services/auth/auth.service";
import { LoginFormType, loginSchema } from "@/yupValidation/AuthValidation";
import useApiErrorMessage from "@/hooks/useApiErrorMessage";
import { nextPathFromUrl } from "@/utils/redirect";

const LoginContainer = () => {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const getApiErrorMessage = useApiErrorMessage();
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>({ resolver: yupResolver(loginSchema) });

  const onSubmit = async (data: LoginFormType) => {
    try {
      await login(data).unwrap();
      toast.success(t("login.done"));
      router.push(nextPathFromUrl(RouteEnum.ACCOUNT));
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Field label={t("fields.email")} error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field label={t("fields.password")} error={errors.password?.message}>
        <Input type="password" autoComplete="current-password" {...register("password")} />
      </Field>
      <Link href={RouteEnum.FORGOT_PASSWORD} className="self-end text-xs underline">
        {t("login.forgot")}
      </Link>
      <Button type="submit" block disabled={isLoading}>
        {isLoading ? t("login.submitting") : tCommon("logIn")}
      </Button>
    </form>
  );
};

export default LoginContainer;
