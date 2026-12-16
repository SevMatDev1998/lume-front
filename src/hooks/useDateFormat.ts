import { useMessages, useTranslations } from "next-intl";
import { zonedDateTime } from "@/utils/calendar";

const weekdayIndex = (date: Date) => (date.getUTCDay() + 6) % 7;

const useDateFormat = () => {
  const t = useTranslations("dates");
  const { months, monthsInDate, weekdays, weekdaysShort } = useMessages().dates;

  return {
    monthYear: (date: Date) =>
      t("monthYear", { month: months[date.getUTCMonth()], year: String(date.getUTCFullYear()) }),
    day: (date: Date) =>
      t("day", {
        weekday: weekdays[weekdayIndex(date)],
        day: String(date.getUTCDate()),
        month: monthsInDate[date.getUTCMonth()],
      }),
    shortDay: (date: Date) =>
      t("shortDay", { weekday: weekdaysShort[weekdayIndex(date)], day: String(date.getUTCDate()) }),
    dateTime: (value: string) => {
      const { date, time } = zonedDateTime(value);
      return t("dateTime", {
        day: String(date.getUTCDate()),
        month: monthsInDate[date.getUTCMonth()],
        year: String(date.getUTCFullYear()),
        time,
      });
    },
  };
};

export default useDateFormat;
