import { getMessages, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/i18n/metadata";
import headingPhoto from "@/assets/service-heading.jpg";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink, Container } from "@/components/ui";
import { APPLE_LOCKUP, APPLE_TYPE } from "@/components/catalog/examvisionStyles";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { FittingSteps } from "@/components/sections/FittingSteps";

export const generateMetadata = async () => pageMetadata(RouteEnum.SERVICE, (await getMessages()).service.meta);

const WARRANTY_URL = "https://examvision.com/loupes-lights/warranty/";
const LINK = "font-normal text-ink underline underline-offset-2 hover:no-underline";
const WARRANTY_TEXT = "!text-lg !leading-relaxed !font-light !tracking-normal text-muted";

const CARD = "flex flex-col gap-3 rounded-[28px] bg-soft p-8";
const CARD_TEXT = "text-muted";

export default async function ServicePage() {
  const t = await getTranslations("service");
  const { service } = await getMessages();

  return (
    <>
      <PageHeading
        title={service.title}
        image={headingPhoto}
        className="[--heading-bg:#4a4a4d] lg:bg-[linear-gradient(to_right,#4a4a4d_0%,#4a4a4d_32%,#7b7a7e_48%,#abaaaf_64%)] [&_h1]:max-w-[11em]"
        imageWrapperClassName="lg:w-[62%] lg:translate-x-[30px] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgb(0_0_0/0.25)_12%,rgb(0_0_0/0.6)_25%,rgb(0_0_0/0.88)_36%,black_45%)]"
        imageClassName="max-lg:object-[48%_top] lg:object-[55%_center]"
        overlayClassName="lg:hidden"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              {service.book}
            </ButtonLink>
            <ButtonLink
              href="#warranty"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {service.warranty}
            </ButtonLink>
          </>
        }
      >
        {service.intro}
      </PageHeading>

      <div className={APPLE_TYPE}>
        <div className="border-b border-line">
          <SectionIntro className={APPLE_LOCKUP} id="service" title={service.service}>
            <p>{service.serviceText}</p>
          </SectionIntro>
          <Container className="grid max-w-[96rem] gap-6 py-16 sm:py-22 md:grid-cols-2 lg:grid-cols-3">
            {service.items.map(({ title, text }) => (
              <div key={title} className={CARD}>
                <h3>{title}</h3>
                <p className={CARD_TEXT}>{text}</p>
              </div>
            ))}
          </Container>
        </div>

        <div className="border-b border-line">
          <Container
            id="warranty"
            className="flex scroll-mt-header flex-col gap-6 py-16 font-sans sm:py-22"
          >
            <h2 className="!text-4xl !leading-tight !font-light !tracking-tight sm:!text-[2.75rem]">{service.warranty}</h2>
            <p className={WARRANTY_TEXT}>
              {t.rich("warrantyText", {
                link: (text) => (
                  <Link href={`${RouteEnum.SUPPORT}#instructions`} className={LINK}>
                    {text}
                  </Link>
                ),
              })}
            </p>
            <p className={WARRANTY_TEXT}>{service.additional}</p>
            <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-muted">
              {service.warrantyItems.map((text) => (
                <li key={text} className={WARRANTY_TEXT}>
                  {text}
                </li>
              ))}
            </ul>
            <p className={WARRANTY_TEXT}>
              {t.rich("warrantyMore", {
                link: (text) => (
                  <a href={WARRANTY_URL} target="_blank" rel="noreferrer" className={LINK}>
                    {text}
                  </a>
                ),
              })}
            </p>
          </Container>
        </div>
      </div>

      <FittingSteps className="border-t border-line" />

      <ContactCta />
    </>
  );
}
