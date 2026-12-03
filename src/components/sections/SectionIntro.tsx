import { ReactNode } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

type SectionIntroProps = {
  id?: string;
  title: string;
  className?: string;
  children: ReactNode;
};

export const SectionIntro = ({ id, title, className, children }: SectionIntroProps) => (
  <section id={id} className={cn("scroll-mt-header", className)}>
    <Container className="flex flex-col items-center gap-6 pt-14 text-center sm:pt-20">
      <h2 className="max-w-4xl text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">{title}</h2>
      <div className="flex max-w-4xl flex-col gap-4 text-[17px] leading-[1.6] font-light text-muted">{children}</div>
    </Container>
  </section>
);
