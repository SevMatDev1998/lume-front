import { getMessages } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { professionPageRoute } from "@/enums/route.enum";
import { ProfessionCard } from "@/types";
import { Container } from "@/components/ui";

export const AccordionChooser = async ({ items }: { items: ProfessionCard[] }) => {
  const { common, professions } = await getMessages();

  return (
    <section className="bg-ink text-white">
      <Container className="pt-14 pb-8 sm:pt-20">
        <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">{professions.choose}</h2>
      </Container>
      <div className="flex h-[150svh] flex-col md:h-[80svh] md:flex-row">
        {items.map(({ slug, title, image, text }, index) => (
          <Link
            key={slug}
            href={professionPageRoute(slug)}
            className="group relative flex-1 overflow-hidden [transition:flex-grow_.7s_cubic-bezier(.23,1,.32,1)] hover:flex-[3.5] focus-visible:flex-[3.5]"
          >
            <Image
              src={image}
              alt={title}
              fill
              unoptimized
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[15%_center] [transition:transform_1.2s_cubic-bezier(.23,1,.32,1)] group-hover:[transform:scale(1.04)]"
            />
            <div className="absolute inset-0 bg-black/45 [transition:background-color_.5s] group-hover:bg-black/15" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="absolute top-6 left-6 text-xs tracking-widest text-white/70">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="absolute inset-x-6 bottom-6 flex flex-col gap-3 md:inset-x-8 md:bottom-10">
              <h3 className="text-2xl font-light whitespace-nowrap md:text-3xl">{title}</h3>
              <div className="grid grid-rows-[0fr] opacity-0 [transition:grid-template-rows_.6s_cubic-bezier(.23,1,.32,1),opacity_.4s] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:delay-150">
                <div className="flex min-w-72 flex-col gap-4 overflow-hidden">
                  <p className="max-w-sm font-light text-white/85">{text}</p>
                  <span className="text-xs font-bold tracking-widest uppercase">{common.viewMore} →</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
