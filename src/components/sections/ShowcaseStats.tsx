import { Container } from "@/components/ui";
import { ShowcaseHero } from "@/types";

export const ShowcaseStats = ({ stats }: { stats: ShowcaseHero["stats"] }) => (
  <section className="border-b border-line">
    <Container className="flex flex-wrap gap-x-6 gap-y-10 py-16 sm:py-22 xl:flex-nowrap xl:justify-between xl:gap-10">
      {stats.map((stat) => (
        <div key={stat.label} className="grow basis-[calc(50%-12px)] xl:grow-0 xl:basis-auto">
          <p className="text-4xl leading-tight font-light whitespace-nowrap tabular-nums sm:text-[3.25rem]">
            {stat.value}
          </p>
          <p className="text-sm text-muted">{stat.label}</p>
        </div>
      ))}
    </Container>
  </section>
);
