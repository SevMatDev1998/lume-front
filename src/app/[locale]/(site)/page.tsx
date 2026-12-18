import { getMessages } from "next-intl/server";
import Image, { getImageProps } from "next/image";
import { pageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import heroDesktopPhoto from "@/assets/hero-desktop.jpg";
import heroMobilePhoto from "@/assets/hero-mobile.jpg";
import RouteEnum, { professionPageRoute } from "@/enums/route.enum";
import { ModelCard } from "@/components/catalog/ModelCard";
import { getCategoryProducts } from "@/api/catalog";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { ContactCta } from "@/components/sections/ContactCta";
import { PROFESSION_GATEWAY } from "@/constants/professions";

export const generateMetadata = async () => {
  const { title, description } = (await getMessages()).home.meta;
  return pageMetadata(RouteEnum.HOME, { title: { absolute: title }, description });
};

export default async function HomePage() {
  const [loupes, { home, professions }] = await Promise.all([getCategoryProducts("loupes"), getMessages()]);
  const heroImage = { alt: home.heroAlt, fill: true, unoptimized: true } as const;
  const heroDesktop = getImageProps({ ...heroImage, src: heroDesktopPhoto }).props;
  const heroMobile = getImageProps({ ...heroImage, src: heroMobilePhoto, fetchPriority: "high" }).props;

  return (
    <>
      <section className="relative flex min-h-[calc(100svh-var(--spacing-header))] items-end bg-black text-white lg:items-center">
        <div className="absolute inset-0 overflow-hidden lg:left-auto lg:w-[60%] xl:w-[70%]">
          <picture>
            <source media="(min-width: 640px)" srcSet={heroDesktop.src} />
            <img
              {...heroMobile}
              alt={heroMobile.alt}
              className="object-cover [transform-origin:50%_32%] sm:[transform:scale(1.35)]"
            />
          </picture>
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent lg:bg-linear-to-r lg:from-black lg:via-transparent lg:via-10%" />
        </div>
        <Container className="relative flex w-full flex-col gap-5 py-14 lg:py-20">
          <Badge className="border-white/30 text-white/80">● {home.badge}</Badge>
          <h1 className="max-w-lg text-4xl leading-tight font-light tracking-tight sm:text-6xl">
            {home.title}
          </h1>
          <p className="max-w-md text-white/80">
            {home.text}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href={RouteEnum.CONTACT}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {home.contactUs}
            </ButtonLink>
            <ButtonLink href={RouteEnum.CATALOG} variant="light">
              {home.viewProducts}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Container className="border-t border-line py-14">
        <h2 className="mb-6 text-2xl font-semibold">{home.loupes}</h2>
        <div className="flex flex-wrap justify-center gap-4 *:w-[calc(50%-0.5rem)] lg:*:w-[calc((100%-2rem)/3)]">
          {loupes.map((loupe) => (
            <ModelCard key={loupe.slug} product={loupe} />
          ))}
        </div>
      </Container>

      <Container className="border-t border-line py-14">
        <h2 className="mb-6 text-2xl font-semibold">{home.whoFor}</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {PROFESSION_GATEWAY.map(({ slug, image }) => (
            <Link
              key={slug}
              href={professionPageRoute(slug)}
              className="group relative aspect-3/4 overflow-hidden rounded-xl bg-soft max-lg:last:col-span-2 max-lg:last:aspect-video"
            >
              <Image
                src={image}
                alt=""
                fill
                unoptimized
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover object-left transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute inset-x-4 bottom-4 text-base font-semibold text-white">
                {professions.gateway[slug].title}
              </span>
            </Link>
          ))}
        </div>
      </Container>

      <ContactCta />
    </>
  );
}
