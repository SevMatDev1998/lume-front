import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import ProfileContainer from "@/containers/account/ProfileContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).account.profile });

export default async function ProfilePage() {
  const { account } = await getMessages();

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">{account.profile}</h1>
      <ProfileContainer />
    </>
  );
}
