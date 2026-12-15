import { Container } from "@/components/ui";
import { FITTING_STEPS } from "@/constants/loupes";

export const FittingSteps = ({ className }: { className?: string }) => (
  <section className={className}>
    <Container className="flex flex-col gap-12 py-16 sm:gap-16 sm:py-22">
      <h2 className="text-center text-4xl font-light tracking-tight sm:text-[2.75rem]">
        From first fitting to clinical use
      </h2>
      <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {FITTING_STEPS.map((step, index) => (
          <li key={step.title} className="border-t-2 border-ink pt-4">
            <p className="text-[13px] text-muted">Step {index + 1}</p>
            <p className="mt-1 mb-1.5 text-[17px] font-medium">{step.title}</p>
            <p className="text-sm text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);
