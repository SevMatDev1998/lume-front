import { getMessages } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import RouteEnum from "@/enums/route.enum";
import { Container } from "@/components/ui";
import { PageHeading } from "@/components/sections/PageHeading";
import { BookingCalendar } from "@/components/booking/BookingWidget";

export const generateMetadata = async () => pageMetadata(RouteEnum.BOOKING, (await getMessages()).booking.meta);

export default async function BookingPage() {
  const { booking } = await getMessages();

  return (
    <>
      <PageHeading eyebrow={booking.eyebrow} title={booking.meta.title}>
        {booking.intro}
      </PageHeading>
      <Container className="pb-16">
        <BookingCalendar />
      </Container>
    </>
  );
}
