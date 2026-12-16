import { BookingStatus, InquiryStatus } from "@/types";

export const STATUS_STYLES: Record<InquiryStatus | BookingStatus, string> = {
  NEW: "bg-blue-100 text-blue-700",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  CONFIRMED: "bg-green-100 text-green-700",
  DONE: "bg-soft text-muted",
  CLOSED: "bg-soft text-muted",
  CANCELLED: "bg-red-100 text-red-700",
};
