import { getMessages } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import RouteEnum from "@/enums/route.enum";
import { Container } from "@/components/ui";
import { PageHeading } from "@/components/sections/PageHeading";
import { Configurator } from "@/components/configurator/Configurator";
import { getCategoryProducts } from "@/api/catalog";

export const generateMetadata = async () => pageMetadata(RouteEnum.CONFIGURATOR, (await getMessages()).configurator.meta);

export default async function ConfiguratorPage() {
  const [loupes, frames, { configurator }] = await Promise.all([
    getCategoryProducts("loupes"),
    getCategoryProducts("frames"),
    getMessages(),
  ]);

  return (
    <>
      <PageHeading eyebrow={configurator.meta.title} title={configurator.title}>
        {configurator.intro}
      </PageHeading>
      <Container className="pb-16">
        <Configurator loupes={loupes} frames={frames} />
      </Container>
    </>
  );
}
