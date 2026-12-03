"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { productRoute } from "@/enums/route.enum";
import { FRAME_DETAILS } from "@/constants/frames";
import { Container } from "@/components/ui";
import { cn } from "@/utils/cn";

type FrameShowcaseProps = {
  frame: (typeof FRAME_DETAILS)[number];
  title: string;
  loupeNames: Record<string, string>;
  className?: string;
};

const LABEL = "mb-3 text-lg font-normal";

export const FrameShowcase = ({ frame, title, loupeNames, className }: FrameShowcaseProps) => {
  const [image, setImage] = useState(frame.gallery[0]);
  const [colour, setColour] = useState<string>();

  const showGallery = (index: number) => {
    setImage(frame.gallery[index]);
    setColour(undefined);
  };

  return (
    <section id={frame.slug} className={cn("scroll-mt-header", className)}>
      <Container className="py-16 sm:py-22">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-soft">
              <Image
                key={image.src}
                src={image}
                alt={colour ? `${title} in ${colour}` : title}
                fill
                unoptimized
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover starting:opacity-0 transition-opacity duration-400"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {frame.gallery.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  aria-label={`Show ${title} photo ${index + 1}`}
                  onClick={() => showGallery(index)}
                  className={cn(
                    "relative aspect-4/3 overflow-hidden rounded-lg bg-soft ring-2 ring-transparent transition",
                    !colour && image.src === photo.src ? "ring-ink" : "opacity-70 hover:opacity-100",
                  )}
                >
                  <Image src={photo} alt="" fill unoptimized sizes="150px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4.5">
            <h2 className="text-4xl leading-tight font-light tracking-tight sm:text-5xl">{title}</h2>
            {frame.intro.map((paragraph) => (
              <p key={paragraph} className="text-lg font-light text-muted">
                {paragraph}
              </p>
            ))}
            {frame.colorGroups.map((group) => (
              <div key={group.name} className="mt-2">
                <h3 className={LABEL}>{group.name}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.colors.map((option) => {
                    const id = `${group.name} ${option.name}`;
                    return (
                      <button
                        key={option.name}
                        type="button"
                        title={option.name}
                        aria-label={option.name}
                        aria-pressed={colour === id}
                        onClick={() => {
                          setImage(option.image);
                          setColour(id);
                        }}
                        className={cn(
                          "size-7 rounded-full border-2 border-page ring-1 transition",
                          colour === id ? "ring-2 ring-ink" : "ring-line hover:ring-ink",
                        )}
                        style={{ backgroundColor: option.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
            {colour && <p className="text-sm text-muted">{colour}</p>}
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:gap-12">
          <div>
            <h3 className={LABEL}>Description</h3>
            <div className="flex flex-col gap-3 text-lg font-light text-muted">
              {frame.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div>
            <h3 className={LABEL}>Accessories</h3>
            <ul className="flex flex-col gap-3">
              {frame.accessories.map((accessory) => (
                <li key={accessory.name}>
                  <Link href={accessory.href} className="flex items-center gap-3 text-muted hover:text-ink">
                    <Image src={accessory.image} alt="" width={40} height={40} unoptimized className="size-10 object-contain" />
                    <span>{accessory.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={LABEL}>Loupe Systems</h3>
            <ul className="flex flex-col gap-1.5">
              {frame.loupes.map((slug) => (
                <li key={slug}>
                  <Link href={productRoute("loupes", slug)} className="text-muted hover:text-ink hover:underline">
                    {loupeNames[slug] ?? slug}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={LABEL}>Sizes</h3>
            <ul className="flex flex-col gap-1.5 text-muted">
              {frame.sizes.map((size) => (
                <li key={size}>{size}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
