import type { Metadata } from "next";
import headingPhoto from "@/assets/support-heading.jpg";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink } from "@/components/ui";
import { ContentSection } from "@/components/sections/ContentSection";
import { PageHeading } from "@/components/sections/PageHeading";
import { ContactCta } from "@/components/sections/ContactCta";
import {
  EXAMVISION_MEDIA,
  EXAMVISION_VIDEOS,
  SUPPORT_DOCUMENTS,
} from "@/constants/support";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Instructions for Use, technical specifications and declarations of conformity for ExamVision loupes and lights.",
};

export default function SupportPage() {
  return (
    <>
      <PageHeading
        eyebrow="Support"
        title="ExamVision Support"
        image={headingPhoto}
        className="[--heading-bg:#2f3133] lg:bg-[linear-gradient(to_right,#2f3133_0%,#2f3133_26%,#36373a_36%,#45464a_46%,#5a5b5f_56%,#707175_66%)]"
        imageWrapperClassName="lg:w-[74%] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgb(0_0_0/0.04)_8%,rgb(0_0_0/0.12)_16%,rgb(0_0_0/0.25)_24%,rgb(0_0_0/0.42)_32%,rgb(0_0_0/0.6)_40%,rgb(0_0_0/0.77)_48%,rgb(0_0_0/0.9)_56%,rgb(0_0_0/0.97)_63%,black_70%)]"
        overlayClassName="lg:hidden"
        imageClassName="object-[62%_top] lg:object-[62%_center]"
        fullScreen
        actions={
          <>
            <ButtonLink href="#instructions" variant="light">
              Instructions for Use
            </ButtonLink>
            <ButtonLink
              href={RouteEnum.SERVICE}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              Service & Warranty
            </ButtonLink>
          </>
        }
      >
        Download the Instructions for Use, technical specifications and
        declarations of conformity for your loupes and lights. For spare parts,
        repair or refurbishment, contact us directly.
      </PageHeading>

      {SUPPORT_DOCUMENTS.map((section) => (
        <ContentSection key={section.id} id={section.id} title={section.title}>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {section.groups.map(([group, documents]) => (
              <div key={group} className="flex flex-col gap-2">
                {group && (
                  <h3 className="text-xs tracking-wider text-muted uppercase">
                    {group}
                  </h3>
                )}
                <ul className="flex flex-col">
                  {documents.map(([title, path]) => (
                    <li key={path} className="border-b border-line">
                      <a
                        href={`${EXAMVISION_MEDIA}${path}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-6 py-3.5 transition-opacity hover:opacity-70"
                      >
                        {title}
                        <span className="shrink-0 text-sm text-muted">
                          PDF ↓
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ContentSection>
      ))}

      <ContentSection
        id="videos"
        title="Videos"
        intro={
          <p>
            Guidance videos on setting up, using and caring for your loupes and
            lights are available on the{" "}
            <a
              href={EXAMVISION_VIDEOS}
              target="_blank"
              rel="noreferrer"
              className="text-ink underline underline-offset-2 hover:no-underline"
            >
              ExamVision YouTube channel
            </a>
            .
          </p>
        }
      />

      <ContactCta />
    </>
  );
}
