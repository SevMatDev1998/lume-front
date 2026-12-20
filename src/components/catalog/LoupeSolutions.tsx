import { getMessages } from "next-intl/server";
import Image from "next/image";
import RouteEnum from "@/enums/route.enum";
import { CircleLink, Container, ReadMore } from "@/components/ui";
import { FittingCta } from "@/components/sections/FittingCta";
import ergonomicsPhoto from "@/assets/ergonomics.jpg";

// const BENEFITS = [
//   {
//     title: "Magnification and ergonomics go hand in hand",
//     text: "The right working distance and declination angle keep your neck and back straight during long treatments.",
//   },
//   {
//     title: "Ergonomic guidance",
//     text: "During the fitting we look at how you sit and work, and set up the loupes for your real posture.",
//   },
//   {
//     title: "Longer working life",
//     text: "BLP and VLP coatings protect your eyes from UV and blue violet light from curing lamps and LEDs.",
//   },
//   {
//     title: "Your perfect loupe",
//     text: "Award winning Danish design, Red Dot Product Design Award in 2010, 2012, 2014, 2019 and 2024.",
//   },
// ];

export const LoupeSolutions = async () => {
  const { solutions, ergonomics } = (await getMessages()).loupes;

  return (
    <>
      <section className="border-t border-line">
        <Container className="grid gap-10 py-14 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <p className="text-xs tracking-widest text-muted uppercase">{solutions.eyebrow}</p>
            <h2 className="text-3xl font-semibold tracking-tight">{solutions.title}</h2>
            <p className="text-muted">
              {solutions.text}
            </p>
            <ReadMore>
              <div className="flex flex-col gap-6 pt-2">
                {solutions.details.map((detail) => (
                  <div key={detail.title} className="flex flex-col gap-2">
                    <h3 className="font-semibold">{detail.title}</h3>
                    {detail.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-muted">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </ReadMore>
          </div>
          {/* <div className="grid gap-3 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className="rounded-xl bg-soft p-5">
                <h3 className="mb-2 font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted">{benefit.text}</p>
              </div>
            ))}
          </div> */}
        </Container>
      </section>

      <section className="bg-[#f6f6f6]">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[56fr_44fr] lg:gap-0 lg:py-20">
          <div className="relative aspect-4/3">
            <Image
              src={ergonomicsPhoto}
              alt={ergonomics.alt}
              fill
              unoptimized
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <div className="flex max-w-md flex-col lg:pl-20 xl:max-w-none xl:pl-32">
            <h2 className="mb-8 text-5xl font-light tracking-tight xl:text-[4.25rem] xl:leading-none">{ergonomics.title}</h2>
            <div className="flex flex-col gap-3 text-xl leading-relaxed font-light text-muted">
              {ergonomics.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <CircleLink href={RouteEnum.ERGONOMICS} className="mt-12">
              {ergonomics.title}
            </CircleLink>
          </div>
        </Container>
      </section>

      <FittingCta />
    </>
  );
};
