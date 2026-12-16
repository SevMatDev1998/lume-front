import { getMessages } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import RouteEnum from "@/enums/route.enum";
import { Button, Container, Field, Input, Placeholder, Textarea } from "@/components/ui";

export const generateMetadata = async () => pageMetadata(RouteEnum.CONTACT, (await getMessages()).contact.meta);

export default async function ContactPage() {
  const { contact } = await getMessages();
  const contacts = [
    [contact.phone, "+374 77 210119"],
    [contact.email, "artush.stomatology@gmail.com"],
  ];

  return (
    <Container className="grid gap-10 py-14 lg:grid-cols-2">
      <div>
        <h1 className="text-3xl font-semibold">{contact.title}</h1>
        <p className="mt-2 mb-8 text-muted">{contact.text}</p>
        <dl className="flex flex-col gap-4">
          {contacts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Placeholder className="mt-8 aspect-video rounded-xl">{contact.map}</Placeholder>
      </div>
      <form className="flex h-max flex-col gap-4 rounded-2xl border border-line p-6">
        <Field label={contact.name}>
          <Input name="name" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={contact.phone}>
            <Input name="phone" type="tel" />
          </Field>
          <Field label={contact.email}>
            <Input name="email" type="email" />
          </Field>
        </div>
        <Field label={contact.message}>
          <Textarea name="message" />
        </Field>
        <Button type="submit" block>
          {contact.send}
        </Button>
      </form>
    </Container>
  );
}
