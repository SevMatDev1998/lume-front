"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import RouteEnum from "@/enums/route.enum";
import { Button, Field, Input } from "@/components/ui";
import { ProfileFields } from "@/components/account/ProfileFields";
import { useSignUpMutation } from "@/services/auth/auth.service";
import { SignUpFormType, signUpSchema } from "@/yupValidation/AuthValidation";
import useApiErrorMessage from "@/hooks/useApiErrorMessage";

const SignUpContainer = () => {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const getApiErrorMessage = useApiErrorMessage();
  const router = useRouter();
  const [signUp, { isLoading }] = useSignUpMutation();
  const form = useForm<SignUpFormType>({ resolver: yupResolver(signUpSchema) });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = async ({ email, password, firstName, lastName, phone, profession }: SignUpFormType) => {
    try {
      await signUp({ email, password, firstName, lastName, phone, profession }).unwrap();
      router.push(`${RouteEnum.VERIFY_EMAIL}?email=${encodeURIComponent(email)}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <FormProvider {...form}>
      <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
        <ProfileFields />
        <Field label={t("fields.email")} error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register("email")} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("fields.password")} error={errors.password?.message}>
            <Input type="password" autoComplete="new-password" {...register("password")} />
          </Field>
          <Field label={t("fields.repeatPassword")} error={errors.confirmedPassword?.message}>
            <Input type="password" autoComplete="new-password" {...register("confirmedPassword")} />
          </Field>
        </div>
        <Field error={errors.consent?.message}>
          <span className="flex items-center gap-2 text-xs text-muted">
            <input type="checkbox" {...register("consent")} /> {t("register.consent")}
          </span>
        </Field>
        <Button type="submit" block disabled={isLoading}>
          {isLoading ? t("register.submitting") : tCommon("signUp")}
        </Button>
      </form>
    </FormProvider>
  );
};

export default SignUpContainer;
