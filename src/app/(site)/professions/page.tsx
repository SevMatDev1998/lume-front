import type { Metadata } from "next";
import { AccordionChooser } from "@/components/professions/AccordionChooser";
import { ListChooser } from "@/components/professions/ListChooser";
import { ProfessionsIntro } from "@/components/professions/ProfessionsIntro";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "Professions",
  description: "ExamVision loupes for dentists, hygienists, surgeons, students and other professions in Armenia.",
};

export default function ProfessionsPage() {
  return (
    <>
      <ProfessionsIntro />
      <div className="lg:hidden">
        <AccordionChooser />
      </div>
      <div className="max-lg:hidden">
        <ListChooser />
      </div>
      <ContactCta />
    </>
  );
}
