import { getMessages } from "next-intl/server";
import Image from "next/image";
import heroPhoto from "@/assets/professions/hero.jpg";
import introPhoto from "@/assets/professions/gateway/intro.jpg";
import { Container } from "@/components/ui";
import { PageHeading } from "@/components/sections/PageHeading";

export const ProfessionsIntro = async () => {
  const { professions } = await getMessages();

  return (
    <>
      <PageHeading
        eyebrow={professions.profession}
        title={professions.title}
        image={heroPhoto}
        className="[--heading-bg:#1d1f24] [&_h1]:max-w-[12em]"
        fullScreen
      >
        {professions.intro}
      </PageHeading>

      <section className="bg-[#f6f6f6]">
        <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">{professions.profession}</h2>
            <p className="text-[17px] leading-[1.6] font-light text-muted">
              {professions.text}
            </p>
            <div className="flex flex-col gap-3 text-[17px] leading-[1.6] text-muted">
              <p className="font-light">{professions.clientsTitle}</p>
              <ul className="list-disc pl-5">
                {professions.clients.map((client) => (
                  <li key={client}>{client}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={introPhoto}
              alt={professions.imageAlt}
              fill
              unoptimized
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>
    </>
  );
};
