import galileanOverview from "@/assets/magnifications/overview-galilean.jpg";
import keplerReflektOverview from "@/assets/magnifications/overview-kepler-reflekt.jpg";
import keplerKompaktAdvancedOverview from "@/assets/magnifications/overview-kepler-kompakt-advanced.jpg";
import zoomOverview from "@/assets/magnifications/zoom-1.webp";
import zoomIncisors from "@/assets/magnifications/zoom-2.webp";
import zoomDetail from "@/assets/magnifications/zoom-3.webp";
import galileanHdRow23 from "@/assets/magnifications/rows/galilean-hd-2-3.jpg";
import galileanEssentialRow25 from "@/assets/magnifications/rows/galilean-essential-2-5.jpg";
import galileanHdRow28 from "@/assets/magnifications/rows/galilean-hd-2-8.jpg";
import galileanEssentialRow30 from "@/assets/magnifications/rows/galilean-essential-3-0.jpg";
import galileanHdRow33 from "@/assets/magnifications/rows/galilean-hd-3-3.jpg";
import galileanHdRow38 from "@/assets/magnifications/rows/galilean-hd-3-8.jpg";
import keplerKompaktRow34 from "@/assets/magnifications/rows/kepler-kompakt-3-4.jpg";
import keplerAdvancedRow40 from "@/assets/magnifications/rows/kepler-advanced-4-0.jpg";
import keplerReflektRow40 from "@/assets/magnifications/rows/kepler-reflekt-4-0.jpg";
import keplerKompaktRow50 from "@/assets/magnifications/rows/kepler-kompakt-5-0.jpg";
import keplerAdvancedRow50 from "@/assets/magnifications/rows/kepler-advanced-5-0.jpg";
import keplerReflektRow60 from "@/assets/magnifications/rows/kepler-reflekt-6-0.jpg";
import keplerAdvancedRow60 from "@/assets/magnifications/rows/kepler-advanced-6-0.jpg";
import keplerAdvancedRow70 from "@/assets/magnifications/rows/kepler-advanced-7-0.jpg";
import keplerKompaktRow76 from "@/assets/magnifications/rows/kepler-kompakt-7-6.jpg";

const EXAMVISION_MEDIA = "https://examvision.com/media";

export const SYSTEM_OVERVIEWS = [
  {
    title: "Galilean HD & Galilean Essential",
    image: galileanOverview,
    pdf: `${EXAMVISION_MEDIA}/1nofj3pu/examvision-galilean-magnifications-2025.pdf`,
  },
  {
    title: "Kepler Reflekt",
    image: keplerReflektOverview,
    pdf: `${EXAMVISION_MEDIA}/kp1ny2jl/examvision-kepler-reflekt-magnifications-2025.pdf`,
  },
  {
    title: "Kepler Kompakt & Kepler Advanced",
    image: keplerKompaktAdvancedOverview,
    pdf: `${EXAMVISION_MEDIA}/t5qpp5oh/2026-01-examvision-kepler-advanced-and-kepler-kompakt-magnifications.pdf`,
  },
];

export const LENS_SYSTEMS = [
  { anchor: "galilean", lightsLine: 0, overviews: [0] },
  { anchor: "kepler", lightsLine: 1, overviews: [2, 1] },
];

export const GALILEAN_MAGNIFICATIONS = [
  {
    loupe: "Galilean HD",
    loupeSlug: "galilean-hd",
    image: galileanHdRow23,
  },
  {
    loupe: "Galilean Essential",
    loupeSlug: "galilean-essential",
    image: galileanEssentialRow25,
  },
  {
    loupe: "Galilean HD",
    loupeSlug: "galilean-hd",
    image: galileanHdRow28,
  },
  {
    loupe: "Galilean Essential",
    loupeSlug: "galilean-essential",
    image: galileanEssentialRow30,
  },
  {
    loupe: "Galilean HD",
    loupeSlug: "galilean-hd",
    image: galileanHdRow33,
  },
  {
    loupe: "Galilean HD",
    loupeSlug: "galilean-hd",
    image: galileanHdRow38,
  },
];

export const KEPLER_MAGNIFICATIONS = [
  {
    loupe: "Kepler Kompakt",
    loupeSlug: "kepler-kompakt",
    image: keplerKompaktRow34,
  },
  {
    loupe: "Kepler Advanced",
    loupeSlug: "kepler-advanced",
    image: keplerAdvancedRow40,
  },
  {
    loupe: "Kepler Reflekt",
    loupeSlug: "kepler-reflekt",
    image: keplerReflektRow40,
  },
  {
    loupe: "Kepler Kompakt",
    loupeSlug: "kepler-kompakt",
    image: keplerKompaktRow50,
  },
  {
    loupe: "Kepler Advanced",
    loupeSlug: "kepler-advanced",
    image: keplerAdvancedRow50,
  },
  {
    loupe: "Kepler Reflekt",
    loupeSlug: "kepler-reflekt",
    image: keplerReflektRow60,
  },
  {
    loupe: "Kepler Advanced",
    loupeSlug: "kepler-advanced",
    image: keplerAdvancedRow60,
  },
  {
    loupe: "Kepler Advanced",
    loupeSlug: "kepler-advanced",
    image: keplerAdvancedRow70,
  },
  {
    loupe: "Kepler Kompakt",
    loupeSlug: "kepler-kompakt",
    image: keplerKompaktRow76,
  },
];

export const ZOOM_RANGE = { min: 3.3, max: 30, intro: 12 };

export const ZOOM_LAYERS = [
  { image: zoomOverview, magnification: 3.3, center: [0.5, 0.5], fadeIn: [0, 0] },
  { image: zoomIncisors, magnification: 7.71, center: [0.4996, 0.4385], fadeIn: [6, 7.7] },
  { image: zoomDetail, magnification: 9.32, center: [0.4995, 0.4376], fadeIn: [13, 17.5] },
];

export const ZOOM_MARKS = [3.3, 6, 12, 20, 30];

export const ZOOM_VIEWS = [
  { from: 3.3, view: "smile" },
  { from: 6, view: "incisors" },
  { from: 12, view: "enamel" },
  { from: 20, view: "surface" },
] as const;
