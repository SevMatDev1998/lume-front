import { getMessages, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/i18n/metadata";
import headingPhoto from "@/assets/ergonomics.jpg";
import RouteEnum, { catalogSectionRoute, productRoute } from "@/enums/route.enum";
import { ButtonLink, Container } from "@/components/ui";
import { APPLE_LOCKUP, APPLE_TYPE } from "@/components/catalog/examvisionStyles";
import { FeatureBlock } from "@/components/sections/FeatureBlock";
import { FittingCta } from "@/components/sections/FittingCta";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { ERGO_POSTER_PDF, ERGONOMIC_FACTORS, REFLEKT_FACTOR, SAFETY_SECTION } from "@/constants/ergonomics";
import { BROCHURE_PDF } from "@/constants/optics";
import { ShowcaseFeature } from "@/types";
import { mergeText } from "@/utils/messages";

export const generateMetadata = async () =>
  pageMetadata(RouteEnum.ERGONOMICS, (await getMessages()).ergonomics.meta);

const LINK = "font-normal text-ink underline underline-offset-2 hover:no-underline";
const CROP_FRAME = "aspect-[276/247]";
const CROP_IMAGE = "!-top-[29.96%] !-left-[22.46%] !h-[161.94%] !w-[144.93%] max-w-none";

export default async function ErgonomicsPage() {
  const t = await getTranslations("ergonomics");
  const { common, ergonomics } = await getMessages();
  const factors: ShowcaseFeature[] = mergeText(ERGONOMIC_FACTORS, ergonomics.factors);

  return (
    <>
      <PageHeading
        title={ergonomics.title}
        image={headingPhoto}
        className="[--heading-bg:#2b2b2d]"
        imageClassName="object-[50%_40%]"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              {common.bookVisit}
            </ButtonLink>
            <ButtonLink
              href="#factors"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              {ergonomics.factorsLink}
            </ButtonLink>
          </>
        }
      >
        {ergonomics.intro}
      </PageHeading>

      <div className={APPLE_TYPE}>
        <section className="border-b border-line">
          <Container className="flex flex-col gap-10 py-16 sm:py-22">
            <h2 className="max-w-4xl">{ergonomics.handTitle}</h2>
            <div className="flex max-w-5xl flex-col gap-12">
              {ergonomics.hand.map(({ title, paragraphs }, index) => (
                <div key={title} className="flex flex-col gap-4">
                  <h3>{title}</h3>
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-muted">
                      {paragraph}
                    </p>
                  ))}
                  {index === SAFETY_SECTION && (
                    <p className="text-muted">
                      {t.rich("visionshield", {
                        link: (text) => (
                          <Link href={catalogSectionRoute("accessories")} className={LINK}>
                            {text}
                          </Link>
                        ),
                      })}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>

        <div className="border-b border-line">
          <SectionIntro className={APPLE_LOCKUP} id="factors" title={ergonomics.factorsTitle}>
            <p>{ergonomics.factorsText}</p>
          </SectionIntro>
          {factors.map((factor, index) => (
            <FeatureBlock
              key={factor.title}
              {...factor}
              alt={factor.title}
              flipped={index % 2 === 1}
              className="border-b-0"
              mediaClassName={CROP_FRAME}
              imageClassName={CROP_IMAGE}
            >
              {index === REFLEKT_FACTOR && (
                <ButtonLink href={productRoute("loupes", "kepler-reflekt")} variant="outline" className="mt-2 self-start">
                  {ergonomics.reflektLink}
                </ButtonLink>
              )}
            </FeatureBlock>
          ))}
        </div>

        <section className="border-b border-line bg-soft">
          <Container className="flex flex-col items-start gap-6 py-16 sm:py-22">
            <h2>{ergonomics.breakTitle}</h2>
            <p className="max-w-4xl text-muted">{ergonomics.breakText}</p>
          </Container>
        </section>

        <section>
          <Container className="flex flex-col items-start gap-6 py-16 sm:py-22">
            <h2>{common.downloads}</h2>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={ERGO_POSTER_PDF} target="_blank" rel="noreferrer" variant="outline">
                {ergonomics.poster}
              </ButtonLink>
              <ButtonLink href={BROCHURE_PDF} target="_blank" rel="noreferrer" variant="outline">
                {common.brochure}
              </ButtonLink>
            </div>
          </Container>
        </section>
      </div>

      <FittingCta />
    </>
  );
}
