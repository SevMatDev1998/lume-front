import { getMessages } from "next-intl/server";
import { ProfessionPage } from "@/types";
import { Container } from "@/components/ui";

export const ProfessionFaq = async ({ faq }: { faq: NonNullable<ProfessionPage["faq"]> }) => {
  const { professions } = await getMessages();

  return (
    <section className="bg-[#f6f6f6]">
      <Container className="flex max-w-5xl flex-col gap-8 py-14 sm:py-20">
        <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">{professions.faq}</h2>
        <div className="border-t border-black/20">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group border-b border-black/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg sm:text-xl [&::-webkit-details-marker]:hidden">
                {question}
                <span className="text-2xl font-light [transition:transform_.3s_cubic-bezier(.175,.885,.32,1.275)] group-open:[transform:rotate(135deg)]">
                  +
                </span>
              </summary>
              <div className="flex flex-col gap-3 pb-6 text-[17px] leading-[1.6] font-light text-muted">
                {answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
};
