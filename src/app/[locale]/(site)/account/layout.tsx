import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { AccountNav } from "@/components/account/AccountNav";
import AccountGuard from "@/containers/account/AccountGuard";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function AccountLayout({ children }: LayoutProps<"/[locale]/account">) {
  return (
    <Container className="grid gap-8 py-10 lg:grid-cols-[200px_1fr]">
      <aside>
        <AccountNav />
      </aside>
      <section>
        <AccountGuard>{children}</AccountGuard>
      </section>
    </Container>
  );
}
