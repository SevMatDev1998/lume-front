import { useTranslations, type Messages } from "next-intl";

type ErrorKey = keyof Messages["errors"];

const API_ERRORS: Record<string, ErrorKey> = {
  "User already exists": "userExists",
  "User not found": "userNotFound",
  "Invalid credentials": "invalidCredentials",
  "Please confirm your email first": "confirmEmailFirst",
  "Email already confirmed": "emailConfirmed",
  "Invalid or expired confirmation token": "invalidConfirmation",
  "Invalid or expired reset token": "invalidReset",
  "This time is not available for booking": "timeUnavailable",
  "This time is already booked": "timeBooked",
  "Product not found": "productNotFound",
};

const useApiErrorMessage = () => {
  const t = useTranslations("errors");

  return (error: unknown) => {
    const message = (error as { data?: { message?: string | string[] } })?.data?.message;
    return t((typeof message === "string" && API_ERRORS[message]) || "unknown");
  };
};

export default useApiErrorMessage;
