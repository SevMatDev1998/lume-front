"use client";

import { useMessages, useTranslations } from "next-intl";
import { ReactNode } from "react";
import RouteEnum from "@/enums/route.enum";
import { ButtonLink } from "@/components/ui";
import { STATUS_STYLES } from "@/constants/statuses";
import { useGetMyInquiriesQuery } from "@/services/inquiry/inquiry.service";
import { useGetMyBookingsQuery } from "@/services/booking/booking.service";
import { BookingStatus, InquiryStatus } from "@/types";
import useDateFormat from "@/hooks/useDateFormat";
import { optionLabel } from "@/utils/catalog";
import { cn } from "@/utils/cn";

const StatusBadge = ({ status }: { status: InquiryStatus | BookingStatus }) => {
  const t = useTranslations("account.statuses");

  return (
    <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", STATUS_STYLES[status])}>
      {t(status)}
    </span>
  );
};

const Section = ({ title, empty, children }: { title: string; empty: ReactNode; children: ReactNode[] }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-lg font-semibold">{title}</h2>
    {children.length ? <ul className="flex flex-col gap-3">{children}</ul> : empty}
  </section>
);

const Row = ({ title, subtitle, status }: { title: string; subtitle: string; status: InquiryStatus | BookingStatus }) => (
  <li className="flex items-center gap-4 rounded-xl border border-line p-4">
    <div className="min-w-0 flex-1 text-sm">
      <p className="truncate font-semibold">{title}</p>
      <p className="text-xs text-muted">{subtitle}</p>
    </div>
    <StatusBadge status={status} />
  </li>
);

const MyOrdersContainer = () => {
  const t = useTranslations("account");
  const tCommon = useTranslations("common");
  const tBooking = useTranslations("booking");
  const { options } = useMessages();
  const { dateTime } = useDateFormat();
  const { data: inquiries = [], isLoading: isInquiriesLoading } = useGetMyInquiriesQuery();
  const { data: bookings = [], isLoading: isBookingsLoading } = useGetMyBookingsQuery();

  if (isInquiriesLoading || isBookingsLoading) return <p className="text-sm text-muted">{tCommon("loading")}</p>;

  return (
    <div className="flex flex-col gap-10">
      <Section
        title={t("requests")}
        empty={
          <div className="flex flex-col items-start gap-3 rounded-xl bg-soft p-6 text-sm text-muted">
            {t("noRequests")}
            <ButtonLink href={RouteEnum.CATALOG} size="sm">
              {t("viewProducts")}
            </ButtonLink>
          </div>
        }
      >
        {inquiries.map((inquiry) => (
          <Row
            key={inquiry.id}
            title={[
              inquiry.product?.name ?? t("configurator"),
              ...(inquiry.selection?.split(" · ").map((value) => optionLabel(options, value)) ?? []),
            ].join(" · ")}
            subtitle={dateTime(inquiry.createdAt)}
            status={inquiry.status}
          />
        ))}
      </Section>

      <Section
        title={t("visits")}
        empty={
          <div className="flex flex-col items-start gap-3 rounded-xl bg-soft p-6 text-sm text-muted">
            {t("noVisits")}
            <ButtonLink href={RouteEnum.BOOKING} size="sm">
              {tCommon("bookVisit")}
            </ButtonLink>
          </div>
        }
      >
        {bookings.map((booking) => (
          <Row
            key={booking.id}
            title={dateTime(booking.startsAt)}
            subtitle={`${tBooking(`types.${booking.visitType}.label`)} · ${tBooking(`purposes.${booking.purpose}`)}`}
            status={booking.status}
          />
        ))}
      </Section>
    </div>
  );
};

export default MyOrdersContainer;
