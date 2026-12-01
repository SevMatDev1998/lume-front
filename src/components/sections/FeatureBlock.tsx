import Image from "next/image";
import { ReactNode } from "react";
import { Container } from "@/components/ui";
import { ShowcaseFeature } from "@/types";
import { cn } from "@/utils/cn";

type FeatureBlockProps = ShowcaseFeature & {
  alt: string;
  eyebrow?: string;
  children?: ReactNode;
  flipped?: boolean;
  wide?: boolean;
  blend?: boolean;
  className?: string;
  imageClassName?: string;
};

export const FeatureBlock = ({
  title,
  image,
  subtitle,
  paragraphs,
  points,
  alt,
  eyebrow,
  children,
  flipped,
  wide,
  blend,
  className,
  imageClassName,
}: FeatureBlockProps) => (
  <section className={cn("border-b border-line", className)}>
    <Container
      className={cn(
        "grid items-center gap-10 py-16 sm:py-22 lg:grid-cols-2 lg:gap-16",
        wide && (flipped ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"),
      )}
    >
      <div
        className={cn(
          "relative aspect-4/3 overflow-hidden rounded-2xl bg-soft",
          blend && "rounded-none bg-transparent mask-x-from-85% mask-x-to-100% mask-y-from-85% mask-y-to-100%",
          flipped && "lg:order-last",
        )}
      >
        <Image
          src={image}
          alt={alt}
          fill
          unoptimized
          sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
          className={cn("object-cover", imageClassName)}
        />
      </div>
      <div className="flex flex-col gap-4.5">
        {eyebrow && (
          <p className="text-xs tracking-widest text-muted uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="text-4xl leading-tight font-light tracking-tight sm:text-5xl">
          {title}
        </h2>
        {subtitle && <p className="text-xl font-normal">{subtitle}</p>}
        {paragraphs?.map((paragraph) => (
          <p key={paragraph} className="text-lg font-light text-muted">
            {paragraph}
          </p>
        ))}
        {points && (
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-lg font-light text-muted">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </Container>
  </section>
);
