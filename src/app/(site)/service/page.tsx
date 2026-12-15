import type { Metadata } from "next";
import headingPhoto from "@/assets/service-heading.jpg";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink, Container } from "@/components/ui";
import { APPLE_DARK, APPLE_LOCKUP, APPLE_THEME } from "@/components/catalog/examvisionStyles";
import { PageHeading } from "@/components/sections/PageHeading";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { FittingSteps } from "@/components/sections/FittingSteps";
import { cn } from "@/utils/cn";

export const metadata: Metadata = {
  title: "Service & Warranty",
  description: "Official warranty, adjustment, cleaning and repair of ExamVision loupes in Armenia.",
};

const SERVICES = [
  [
    "Fitting and adjustment",
    "We help you choose the frame that fits your face, then set the right working distance and angle for the most ergonomic posture.",
  ],
  [
    "Cleaning and check-up",
    "Every two years we clean the lenses and frame and check the optics and screws as a routine process.",
  ],
  ["Repair", "We resolve any issue with your loupes quickly and professionally, so you can get back to work."],
  ["Spare parts", "Visionshields, temple tips, nose pads, batteries and cables for your LED light."],
  ["Prescription change", "If your eyesight, working distance or angle changes, we correct the oculars and prescription lenses in a short time and service your loupes at the same time."],
];

const WARRANTY = [
  "Soft parts such as nose pads and temple tips are not covered, as these are treated as consumable parts and need to be replaced as they wear.",
  "Detachable cables are considered replaceable parts that can be expected to wear. Detachable cables are covered for manufacturing defects for one year.",
  "A battery is defined as defective if it drops to below 50% of its original specification within the specified warranty term.",
];

const WARRANTY_URL = "https://examvision.com/loupes-lights/warranty/";
const LINK = "font-normal text-ink underline underline-offset-2 hover:no-underline";
const WARRANTY_TEXT = "!text-lg !leading-relaxed !font-light !tracking-normal text-muted";

const CARD = "flex flex-col gap-3 rounded-[28px] bg-soft p-8";
const CARD_TEXT = "text-muted";

export default function ServicePage() {
  return (
    <>
      <PageHeading
        title="We stay with you after the purchase"
        image={headingPhoto}
        className="[--heading-bg:#4a4a4d] lg:bg-[linear-gradient(to_right,#4a4a4d_0%,#4a4a4d_32%,#7b7a7e_48%,#abaaaf_64%)] [&_h1]:max-w-[11em]"
        imageWrapperClassName="lg:w-[62%] lg:translate-x-[30px] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgb(0_0_0/0.25)_12%,rgb(0_0_0/0.6)_25%,rgb(0_0_0/0.88)_36%,black_45%)]"
        imageClassName="max-lg:object-[48%_top] lg:object-[55%_center]"
        overlayClassName="lg:hidden"
        fullScreen
        actions={
          <>
            <ButtonLink href={RouteEnum.BOOKING} variant="light">
              Book a service visit
            </ButtonLink>
            <ButtonLink
              href="#warranty"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              Warranty
            </ButtonLink>
          </>
        }
      >
        Adjustment, warranty, cleaning and repair. All in Armenia, with the official dealer.
      </PageHeading>

      <div className={APPLE_THEME}>
        <div className="border-b border-line">
          <SectionIntro className={APPLE_LOCKUP} id="service" title="Service">
            <p>Everything your loupes need, for as long as you use them.</p>
          </SectionIntro>
          <Container className="grid max-w-[96rem] gap-6 py-16 sm:py-22 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(([title, text]) => (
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
            className="flex scroll-mt-header flex-col gap-6 py-16 font-sans [--color-muted:#9aa3ae] sm:py-22"
          >
            <h2 className="!text-4xl !leading-tight !font-light !tracking-tight sm:!text-[2.75rem]">Warranty</h2>
            <p className={WARRANTY_TEXT}>
              The warranty does not cover defects caused by normal wear and tear, misuse, neglect, accidental damage,
              modification, shipping in non-original packaging, or faults due to improper fitting, maintenance, service
              or cleaning procedures. It is also void if the product is not used according to the{" "}
              <a href={WARRANTY_URL} target="_blank" rel="noreferrer" className={LINK}>
                Instructions for Use
              </a>
              .
            </p>
            <p className={WARRANTY_TEXT}>Additional information:</p>
            <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-muted">
              {WARRANTY.map((text) => (
                <li key={text} className={WARRANTY_TEXT}>
                  {text}
                </li>
              ))}
            </ul>
            <p className={WARRANTY_TEXT}>
              Read more about the{" "}
              <a href={WARRANTY_URL} target="_blank" rel="noreferrer" className={LINK}>
                ExamVision Product Warranty
              </a>
              .
            </p>
          </Container>
        </div>
      </div>

      <FittingSteps className={cn(APPLE_DARK, "[--color-muted:#9aa3ae]")} />

      <ContactCta />
    </>
  );
}
