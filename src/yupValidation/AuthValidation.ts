import * as yup from "yup";
import { PROFESSIONS } from "@/constants/professions";
import { Profession } from "@/types";

const email = yup.string().trim().email("emailFormat").required("emailRequired");
const password = yup.string().min(6, "passwordLength").required("passwordRequired");
const confirmedPassword = (field: string) =>
  yup
    .string()
    .oneOf([yup.ref(field)], "passwordsMatch")
    .required("repeatPassword");

export const profileSchema = yup.object({
  firstName: yup.string().trim().required("firstName"),
  lastName: yup.string().trim().required("lastName"),
  phone: yup
    .string()
    .trim()
    .matches(/^\+\d[\d\s-]{6,}$/, "phoneFormat")
    .required("phoneRequired"),
  profession: yup
    .mixed<Profession>()
    .oneOf(PROFESSIONS)
    .transform((value) => value || undefined)
    .optional(),
});

export const loginSchema = yup.object({ email, password });

export const signUpSchema = profileSchema.shape({
  email,
  password,
  confirmedPassword: confirmedPassword("password"),
  consent: yup.boolean().oneOf([true], "consent").required(),
});

export const forgotPasswordSchema = yup.object({ email });

export const resetPasswordSchema = yup.object({
  newPassword: password,
  confirmedPassword: confirmedPassword("newPassword"),
});

export type LoginFormType = yup.InferType<typeof loginSchema>;
export type SignUpFormType = yup.InferType<typeof signUpSchema>;
export type ProfileFormType = yup.InferType<typeof profileSchema>;
export type ForgotPasswordFormType = yup.InferType<typeof forgotPasswordSchema>;
export type ResetPasswordFormType = yup.InferType<typeof resetPasswordSchema>;
