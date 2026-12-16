import { cn } from "@/utils/cn";

export const EV_SECTION = "py-[7.4vh] lg:py-[15.74vh]";

export const EV_WRAP = "mx-auto w-full max-w-[1423px] px-5 md:px-[50px] min-[93.75rem]:px-[111.5px]";

export const EV_H2 =
  "mb-0 font-ev text-[24px] md:pr-5 min-[77.5rem]:pr-[50px] leading-[1.2] font-light text-black lg:text-[3.247vw] min-[93.75rem]:text-[2.604vw] min-[118.75rem]:text-[50px]";

export const EV_BODY =
  "font-ev text-base leading-[1.45] text-[#706f6e] lg:text-[17px] lg:leading-[1.6] min-[93.75rem]:text-[19px]";

export const EV_TEXT = `${EV_BODY} font-light [&_a]:text-[#a70100] [&_a]:underline [&_p]:mt-0 [&_p]:mb-[10px] [&_p:first-child]:mt-[1.85vh] [&_p:last-child]:mb-0 [&_strong]:font-bold [&_ul]:mt-0 [&_ul]:mb-[10px] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:font-normal`;

export const APPLE_FONT =
  "[font-family:-apple-system,BlinkMacSystemFont,'SF_Pro_Display','Helvetica_Neue',Helvetica,Arial,var(--font-armenian),sans-serif]";

export const APPLE_DARK =
  "theme-dark [--color-page:#000] [--color-ink:#f5f5f7] [--color-muted:#86868b] [--color-line:#29292a] [--color-soft:#161617]";

export const APPLE_TYPE = cn(
  APPLE_FONT,
  "[&_h2]:text-[32px] [&_h2]:leading-[1.125] [&_h2]:font-semibold [&_h2]:tracking-[.004em] sm:[&_h2]:text-[40px] sm:[&_h2]:leading-[1.1] sm:[&_h2]:tracking-[-0.02em] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[1.083] lg:[&_h2]:tracking-[-0.003em]",
  "[&_h3]:text-[24px] [&_h3]:leading-[1.167] [&_h3]:font-semibold [&_h3]:tracking-[.009em] lg:[&_h3]:text-[28px] lg:[&_h3]:leading-[1.143] lg:[&_h3]:tracking-[.007em]",
  "[&_:is(p,li)]:text-[17px] [&_:is(p,li)]:leading-[1.47] [&_:is(p,li)]:font-semibold [&_:is(p,li)]:tracking-[-0.022em] lg:[&_:is(p,li)]:text-[21px] lg:[&_:is(p,li)]:leading-[1.38] lg:[&_:is(p,li)]:tracking-[.011em]",
);

export const APPLE_THEME = cn(APPLE_DARK, APPLE_TYPE);

export const APPLE_LOCKUP = cn(
  "[&>div>h2]:text-[40px] [&>div>h2]:leading-[1.1] [&>div>h2]:font-semibold [&>div>h2]:tracking-normal",
  "min-[735px]:[&>div>h2]:text-[48px] min-[735px]:[&>div>h2]:leading-[1.083] min-[735px]:[&>div>h2]:tracking-[-0.003em]",
  "min-[1069px]:[&>div>h2]:text-[64px] min-[1069px]:[&>div>h2]:leading-[1.0625] min-[1069px]:[&>div>h2]:tracking-[-0.009em]",
  "[&>div>div]:max-w-[41rem] [&>div>div>p]:text-[19px] [&>div>div>p]:leading-[1.421] [&>div>div>p]:font-semibold [&>div>div>p]:tracking-[.012em] [&>div>div>p]:text-muted",
  "min-[735px]:[&>div>div>p]:text-[21px] min-[735px]:[&>div>div>p]:leading-[1.381] min-[735px]:[&>div>div>p]:tracking-[.011em]",
);
