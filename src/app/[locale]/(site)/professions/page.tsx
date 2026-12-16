import { getMessages } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import RouteEnum from "@/enums/route.enum";
import { PROFESSION_GATEWAY } from "@/constants/professions";
import { AccordionChooser } from "@/components/professions/AccordionChooser";
import { ListChooser } from "@/components/professions/ListChooser";
import { ProfessionsIntro } from "@/components/professions/ProfessionsIntro";
import { ContactCta } from "@/components/sections/ContactCta";

export const generateMetadata = async () => pageMetadata(RouteEnum.PROFESSIONS, (await getMessages()).professions.meta);

export default async function ProfessionsPage() {
  const { professions } = await getMessages();
  const items = PROFESSION_GATEWAY.map((item) => ({ ...item, ...professions.gateway[item.slug] }));

  return (
    <>
      <ProfessionsIntro />
      <div className="lg:hidden">
        <AccordionChooser items={items} />
      </div>
      <div className="max-lg:hidden">
        <ListChooser title={professions.choose} items={items} />
      </div>
      <ContactCta />
    </>
  );
}
