"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { professionPageRoute } from "@/enums/route.enum";
import { ProfessionCard } from "@/types";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

export const ListChooser = ({ title, items }: { title: string; items: ProfessionCard[] }) => {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#353535] text-white">
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col justify-center gap-8">
          <h2 className="text-sm tracking-widest text-white/60 uppercase">{title}</h2>
          <ul className="flex flex-col">
            {items.map(({ slug, title, text }, index) => (
              <li key={slug} className="border-b border-white/15">
                <Link
                  href={professionPageRoute(slug)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group flex flex-col py-5"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="text-xs tracking-widest text-white/50">{String(index + 1).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "text-4xl font-light [transition:color_.3s,transform_.5s_cubic-bezier(.23,1,.32,1)] sm:text-5xl lg:text-6xl",
                        active === index ? "[transform:translateX(12px)] text-white" : "text-white/35",
                      )}
                    >
                      {title}
                    </span>
                    <span
                      className={cn(
                        "ml-auto text-2xl [transition:opacity_.3s,transform_.5s_cubic-bezier(.23,1,.32,1)]",
                        active === index ? "opacity-100" : "[transform:translateX(-12px)] opacity-0",
                      )}
                    >
                      →
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid pl-10 [transition:grid-template-rows_.5s_cubic-bezier(.23,1,.32,1),opacity_.4s]",
                      active === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block max-w-md pt-3 font-light text-white/70">{text}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden max-lg:hidden">
          {items.map(({ slug, title, image }, index) => (
            <Image
              key={slug}
              src={image}
              alt={title}
              fill
              unoptimized
              sizes="50vw"
              className={cn(
                "object-cover object-[15%_center] [transition:opacity_.6s,transform_1.2s_cubic-bezier(.23,1,.32,1)]",
                active === index ? "[transform:scale(1)] opacity-100" : "[transform:scale(1.06)] opacity-0",
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
