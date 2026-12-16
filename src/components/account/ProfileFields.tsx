"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import { PROFESSIONS } from "@/constants/professions";
import { Field, Input, Select } from "@/components/ui";
import { ProfileFormType } from "@/yupValidation/AuthValidation";

export const ProfileFields = () => {
  const t = useTranslations("auth.fields");
  const tCommon = useTranslations("common");
  const {
    register,
    formState: { errors },
  } = useFormContext<ProfileFormType>();

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("firstName")} error={errors.firstName?.message}>
          <Input autoComplete="given-name" {...register("firstName")} />
        </Field>
        <Field label={t("lastName")} error={errors.lastName?.message}>
          <Input autoComplete="family-name" {...register("lastName")} />
        </Field>
      </div>
      <Field label={t("phone")} error={errors.phone?.message}>
        <Input type="tel" autoComplete="tel" placeholder="+374 77 123456" {...register("phone")} />
      </Field>
      <Field label={t("profession")} error={errors.profession?.message}>
        <Select {...register("profession")}>
          <option value="">{t("selectProfession")}</option>
          {PROFESSIONS.map((profession) => (
            <option key={profession} value={profession}>
              {tCommon(`professions.${profession}`)}
            </option>
          ))}
        </Select>
      </Field>
    </>
  );
};
