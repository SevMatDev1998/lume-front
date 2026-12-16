import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import MyOrdersContainer from "@/containers/account/MyOrdersContainer";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getMessages()).common.myOrders });

export default async function OrdersPage() {
  const { common } = await getMessages();

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">{common.myOrders}</h1>
      <MyOrdersContainer />
    </>
  );
}
