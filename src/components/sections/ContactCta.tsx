import { getMessages } from "next-intl/server";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink, Container } from "@/components/ui";

export const ContactCta = async () => {
  const { common, sections } = await getMessages();

  return (
    <section className="bg-ink text-white">
      <Container className="flex flex-col items-start justify-between gap-4 py-12 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold">{sections.contactCta.title}</h2>
          <p className="mt-1 text-sm text-white/60">{sections.contactCta.text}</p>
        </div>
        <ButtonLink href={RouteEnum.BOOKING} variant="light">
          {common.bookVisit}
        </ButtonLink>
      </Container>
    </section>
  );
};
