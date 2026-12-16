import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { Suspense } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import ResetPasswordContainer from "@/containers/auth/ResetPasswordContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).auth.fields.newPassword });

export default async function ResetPasswordPage() {
  const { auth } = await getMessages();

  return (
    <>
      <AuthHeading title={auth.fields.newPassword} />
      <Suspense>
        <ResetPasswordContainer />
      </Suspense>
    </>
  );
}
