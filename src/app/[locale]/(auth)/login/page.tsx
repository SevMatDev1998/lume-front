import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import RouteEnum from "@/enums/route.enum";
import { AuthHeading } from "@/components/auth/AuthHeading";
import LoginContainer from "@/containers/auth/LoginContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).common.logIn });

export default async function LoginPage() {
  const { auth, common } = await getMessages();

  return (
    <>
      <AuthHeading title={common.logIn}>{auth.login.text}</AuthHeading>
      <LoginContainer />
      <p className="mt-6 text-center text-sm text-muted">
        {auth.login.noAccount}{" "}
        <Link href={RouteEnum.REGISTER} className="text-ink underline">
          {common.signUp}
        </Link>
      </p>
    </>
  );
}
