import totalHero from "@/assets/lights/total-hero.jpg";
import total1 from "@/assets/lights/total-1.jpg";
import total2 from "@/assets/lights/total-2.jpg";
import total3 from "@/assets/lights/total-3.jpg";
import total4 from "@/assets/lights/total-4.jpg";
import total5 from "@/assets/lights/total-5.jpg";
import total6 from "@/assets/lights/total-6.jpg";
import nanoHero from "@/assets/lights/nano-hero.jpg";
import nano1 from "@/assets/lights/nano-1.jpg";
import nano2 from "@/assets/lights/nano-2.jpg";
import nano3 from "@/assets/lights/nano-3.jpg";
import alphaHero from "@/assets/lights/alpha-hero.jpg";
import alpha1 from "@/assets/lights/alpha-1.jpg";
import alpha2 from "@/assets/lights/alpha-2.jpg";
import alpha3 from "@/assets/lights/alpha-3.jpg";

export const LIGHT_PAGES = {
  "total-pure-intense": {
    hero: {
      image: totalHero,
      background: "[--heading-bg:#3a3d3e]",
    },
    features: [
      { image: total1 },
      { image: total2 },
      { image: total3 },
      { image: total4 },
      { image: total5 },
      { image: total6 },
    ],
  },
  "essential-nano": {
    hero: {
      image: nanoHero,
      background: "[--heading-bg:#3f4143]",
      imageClassName: "max-lg:object-[8%_top] lg:object-[15%_top] lg:translate-x-[12%] lg:mask-l-from-75%",
    },
    features: [
      { image: nano1 },
      { image: nano2 },
      { image: nano3 },
    ],
  },
  "essential-alpha": {
    hero: {
      image: alphaHero,
      background: "[--heading-bg:#3a3d3e]",
    },
    features: [
      { image: alpha1 },
      { image: alpha2 },
      { image: alpha3 },
    ],
  },
};
