import { getMessages } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import loupesPhoto from "@/assets/professions/gateway/loupes.jpg";
import lightsPhoto from "@/assets/professions/gateway/lights.jpg";
import { catalogSectionRoute } from "@/enums/route.enum";
import { Container } from "@/components/ui";

export const LoupesLightsGateway = async () => {
  const { catalog, common, professions } = await getMessages();
  const links = [
    { title: catalog.sections.loupes.title, href: catalogSectionRoute("loupes"), image: loupesPhoto },
    { title: catalog.sections.lights.title, href: catalogSectionRoute("lights"), image: lightsPhoto },
  ];

  return (
    <section className="bg-[#353535] text-white">
      <Container className="flex flex-col gap-8 py-14 sm:py-20">
        <h2 className="text-4xl leading-[1.2] font-light tracking-tight sm:text-[2.9rem]">{professions.loupesLights}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {links.map(({ title, href, image }) => (
            <Link key={title} href={href} className="group relative aspect-[4/3] overflow-hidden lg:aspect-[16/10]">
              <Image
                src={image}
                alt={title}
                fill
                unoptimized
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover object-[center_30%] [transition:transform_1s_cubic-bezier(.23,1,.32,1)] group-hover:[transform:scale(1.05)]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute right-8 bottom-8 overflow-hidden text-right">
                <b className="block pb-1 text-4xl leading-[1.15] font-light [transform:translateY(1.5rem)] [transition:transform_.3s_cubic-bezier(.25,.46,.45,.94)] group-hover:[transform:translateY(0)]">
                  {title}
                </b>
                <span className="block pt-2 text-xs leading-4 font-bold tracking-widest uppercase [transform:translateY(100%)] [transition:transform_.3s_cubic-bezier(.25,.46,.45,.94)] group-hover:[transform:translateY(0)]">
                  {common.viewMore}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};
