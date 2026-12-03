import monoPhoto from "@/assets/optics/mono.jpg";
import multiPhoto from "@/assets/optics/multi.jpg";
import hiIndexPhoto from "@/assets/optics/hi-index.jpg";
import vlpPhoto from "@/assets/optics/vlp.jpg";
import blpChartPhoto from "@/assets/optics/blp-chart.jpg";
import eyePhoto from "@/assets/optics/eye.jpg";
import { ShowcaseFeature } from "@/types";

export const OPTICAL_SPECIALISTS = [
  {
    title: "The Most Customisable Loupes on the Market",
    text: "ExamVision provides you with unrivalled optical performance. ExamVision loupes include built-in benchmark features for eye protection, smudge resistance and reflection elimination. Your consultation with your specialist ExamVision dealer is an opportunity to achieve the best possible optical solution for your loupes, both in the oculars and in the carrier lenses made to measure by optometrists in Denmark.",
  },
  {
    title: "High-quality Work Depends on Optimised Vision",
    text: "The specially designed ExamVision frames allow any prescription in the loupe and in the carrier lenses, to ensure a perfect optical result for your working environment. Your ExamVision loupes are also future proof for prescription changes. All loupes are produced with world-class optics that incorporate only the finest anti-reflective features, protective coatings and filters, and the oculars also come with built-in chromatic aberration (colour-separation) prevention as standard.",
  },
];

export const OPTICAL_SOLUTIONS: ShowcaseFeature[] = [
  {
    title: "Monofocal Carrier Lenses",
    image: monoPhoto,
    paragraphs: [
      "Also called Single Vision lenses, which correct for only one distance. If they correct for far distance, the user’s eyes must accommodate to see clearly up close. For young eyes (under 40) this is easy, but the ability to accommodate declines with age and some may need an adjusted correction for near/intermediate distances, or alternatively a multifocal lens.",
    ],
  },
  {
    title: "Multifocal Lenses",
    image: multiPhoto,
    paragraphs: [
      "Multifocal lenses (also called progressive or varifocal lenses) combine multiple optical powers in the same lens, without any visible lines. Multifocals are the modern evolution of bifocals, where you can do away with swapping your glasses each time you change from one distance to another. It is easy to adjust to multifocals in your loupes in a work situation.",
    ],
  },
];

export const PROTECTIVE_COATINGS: ShowcaseFeature[] = [
  {
    title: "Hi-index Lenses",
    image: hiIndexPhoto,
    paragraphs: [
      "Hi-index lenses are lighter and thinner than ordinary lenses. They provide a more elegant looking loupe far more comfortable to wear.",
      "ExamVision uses Hi-index lenses as standard in all loupes.",
    ],
  },
  {
    title: "Vision+Lens Protection (VLP) Coatings",
    image: vlpPhoto,
    paragraphs: [
      "VLP is an enhanced coating that provides much greater scratch resistance than basic and standard coatings. Built-in anti-reflection provides greater comfort and sharpness of vision and filters 99% of harmful ultra-violet light. It also repels dust and smudges, reducing the amount of cleaning necessary.",
      "ExamVision uses VLP coated lenses as standard for ocular and carrier lenses on all loupe systems.",
    ],
  },
];

export const BLUE_LIGHT_PROTECTION: ShowcaseFeature[] = [
  {
    title: "BlueLight Protection (BLP)",
    image: blpChartPhoto,
    paragraphs: [
      "Working in a bright, high-exposure LED environment means your eyes are vulnerable to harmful UV and Blue-Violet light. Blue-Violet light is more visible than UV light, occupying the 400-455 nm band in the light spectrum (see illustration). These harmful blue wavelengths are not kept out by the VLP coating. Over time harmful light can contribute to eye diseases like cataracts or age-related macular degeneration (AMD).",
      "As an optional extra, ExamVision loupes can include optimal BlueLight Protection (BLP) in both ocular and carrier lenses, which provides protection three times more effective than standard prescription lenses, against harmful UV and Blue-Violet light.",
      "ExamVision strongly recommends that loupe users who spend long periods in LED environments use BlueLight Protection (BLP) in both the ocular and carrier lenses, because effective protection keeps the eyes in better condition while offering more comfortable and relaxed vision. A high-exposure LED environment describes all general clinic lighting above a colour temperature of 4,500 Kelvin (blue-white coloured light).",
    ],
  },
  {
    title: "Your Eyes Are One of Your Most Valuable Assets",
    image: eyePhoto,
    paragraphs: ["One or more of these factors can put you at risk of developing eye diseases:"],
    points: [
      "Long working hours in a high exposure LED environment",
      "Being over 45 years of age",
      "Genetic disposition to AMD",
      "Early signs of AMD",
    ],
  },
];

export const BLP_NOTE = "BlueLight Protection (BLP) is included as a non-anti-reflective coating, a filter or embedded within the lenses.";

export const UV_CURING_WARNING = "BlueLight Protection (BLP) is NOT sufficient to protect your eyes when using a UV curing light.";

export const BROCHURE_PDF = "https://examvision.com/media/zjhea2kf/cbdenevdk2026v1-web.pdf";
