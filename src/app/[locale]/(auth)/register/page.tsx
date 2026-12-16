import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import RouteEnum from "@/enums/route.enum";
import { AuthHeading } from "@/components/auth/AuthHeading";
import SignUpContainer from "@/containers/auth/SignUpContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).common.signUp });

export default async function RegisterPage() {
  const { auth, common } = await getMessages();

  return (
    <>
      <AuthHeading title={common.signUp}>{auth.register.text}</AuthHeading>
      <SignUpContainer />
      <p className="mt-6 text-center text-sm text-muted">
        {auth.register.haveAccount}{" "}
        <Link href={RouteEnum.LOGIN} className="text-ink underline">
          {common.logIn}
        </Link>
      </p>
    </>
  );
}
