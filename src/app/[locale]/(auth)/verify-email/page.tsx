import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { Suspense } from "react";
import VerifyEmailContainer from "@/containers/auth/VerifyEmailContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).auth.verify.title });

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailContainer />
    </Suspense>
  );
}
