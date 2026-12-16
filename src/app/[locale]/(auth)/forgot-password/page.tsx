import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import RouteEnum from "@/enums/route.enum";
import { AuthHeading } from "@/components/auth/AuthHeading";
import ForgotPasswordContainer from "@/containers/auth/ForgotPasswordContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).auth.forgot.title });

export default async function ForgotPasswordPage() {
  const { auth } = await getMessages();

  return (
    <>
      <AuthHeading title={auth.forgot.title}>{auth.forgot.text}</AuthHeading>
      <ForgotPasswordContainer />
      <Link href={RouteEnum.LOGIN} className="mt-6 block text-center text-sm underline">
        ← {auth.forgot.back}
      </Link>
    </>
  );
}
