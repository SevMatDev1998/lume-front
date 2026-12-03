import Image from "next/image";
import heroPhoto from "@/assets/professions/hero.jpg";
import introPhoto from "@/assets/professions/gateway/intro.jpg";
import { PROFESSION_CLIENTS } from "@/constants/professions";
import { Container } from "@/components/ui";
import { PageHeading } from "@/components/sections/PageHeading";

export const ProfessionsIntro = () => (
  <>
    <PageHeading
      eyebrow="Profession"
      title="Custom-crafted Loupes for Dedicated Professionals"
      image={heroPhoto}
      className="[--heading-bg:#1d1f24] [&_h1]:max-w-[12em]"
      fullScreen
    >
      ExamVision provides high-end, custom-tailored loupes for dentistry, surgery and every other profession where
      magnification and clear vision matter. Find the loupe solution made for your work.
    </PageHeading>

    <section className="bg-[#f6f6f6]">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">Profession</h2>
          <p className="text-[17px] leading-[1.6] font-light text-muted">
            ExamVision loupes are custom-crafted and made to measure exactly to you. But the functional use of a loupe
            varies, depending whether you work as a dentist doing complicated procedures all day, an experienced surgeon
            standing and performing demanding surgery, a hygienist, a student or something entirely different.
          </p>
          <div className="flex flex-col gap-3 text-[17px] leading-[1.6] text-muted">
            <p className="font-light">ExamVision clients currently enjoying perfect vision at work:</p>
            <ul className="list-disc pl-5">
              {PROFESSION_CLIENTS.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={introPhoto}
            alt="ExamVision loupes with Visionshield"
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
