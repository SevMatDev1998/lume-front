import { getMessages } from "next-intl/server";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink, Container } from "@/components/ui";

export const FittingCta = async () => {
  const { common, sections } = await getMessages();

  return (
    <section className="bg-ink text-white">
      <Container className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
        <h2 className="text-4xl font-light tracking-tight sm:text-5xl">{sections.fittingCta.title}</h2>
        <p className="max-w-xl text-lg font-light text-white/70">
          {sections.fittingCta.text}
        </p>
        <ButtonLink href={RouteEnum.BOOKING} variant="light" className="mt-2">
          {common.bookVisit}
        </ButtonLink>
      </Container>
    </section>
  );
};
