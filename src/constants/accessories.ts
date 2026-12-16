import visionshieldMaxPhoto from "@/assets/accessories/visionshield-max.jpg";
import visionshieldLXlPhoto from "@/assets/accessories/visionshield-l-xl.jpg";
import sideshieldsPhoto from "@/assets/accessories/sideshields.jpg";
import cleaningSolutionPhoto from "@/assets/accessories/cleaning-solution.jpg";
import templeTipExtenderPhoto from "@/assets/accessories/temple-tip-extender.jpg";
import colouredTempleTipsPhoto from "@/assets/accessories/coloured-temple-tips.jpg";
import neckCordPhoto from "@/assets/accessories/neck-cord.jpg";
import nosePadsPhoto from "@/assets/accessories/nose-pads.jpg";
import jewelsPhoto from "@/assets/accessories/jewels.jpg";
import loupeCasePhoto from "@/assets/accessories/loupe-case.jpg";
import powergoControlUnitPhoto from "@/assets/accessories/powergo-control-unit.jpg";
import focusXtendControlUnitPhoto from "@/assets/accessories/focus-xtend-control-unit.jpg";
import curingFilterPhoto from "@/assets/accessories/curing-filter.jpg";
import ledConnectSystemPhoto from "@/assets/accessories/led-connect-system.jpg";
import cableClipsPhoto from "@/assets/accessories/cable-clips.jpg";
import beltClipPhoto from "@/assets/accessories/belt-clip.jpg";

export const LOUPE_ACCESSORIES = [
  {
    slug: "visionshield-max",
    image: visionshieldMaxPhoto,
    pdf: "https://examvision.com/media/hi1pyndt/visionshield-comparison.pdf",
  },
  {
    slug: "visionshield-l-xl",
    image: visionshieldLXlPhoto,
    pdf: "https://examvision.com/media/0wvgkc23/visionshield-comparison.pdf",
  },
  {
    slug: "sideshields",
    image: sideshieldsPhoto,
  },
  {
    slug: "cleaning-solution",
    image: cleaningSolutionPhoto,
  },
  {
    slug: "temple-tip-extender",
    image: templeTipExtenderPhoto,
  },
  {
    slug: "coloured-temple-tips",
    image: colouredTempleTipsPhoto,
  },
  {
    slug: "neck-cord",
    image: neckCordPhoto,
  },
  {
    slug: "nose-pads",
    image: nosePadsPhoto,
  },
  {
    slug: "jewels",
    image: jewelsPhoto,
  },
  {
    slug: "loupe-case",
    image: loupeCasePhoto,
  },
] as const;

export const LIGHT_ACCESSORIES = [
  {
    slug: "powergo-control-unit",
    image: powergoControlUnitPhoto,
  },
  {
    slug: "focus-xtend-control-unit",
    image: focusXtendControlUnitPhoto,
  },
  {
    slug: "curing-filter",
    image: curingFilterPhoto,
  },
  {
    slug: "led-connect-system",
    image: ledConnectSystemPhoto,
  },
  {
    slug: "cable-clips",
    image: cableClipsPhoto,
  },
  {
    slug: "belt-clip",
    image: beltClipPhoto,
  },
] as const;
