import galileanOverview from "@/assets/magnifications/overview-galilean.jpg";
import keplerReflektOverview from "@/assets/magnifications/overview-kepler-reflekt.jpg";
import keplerKompaktAdvancedOverview from "@/assets/magnifications/overview-kepler-kompakt-advanced.jpg";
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

export const ZOOM_STEPS = [
  { value: 2.3, image: galileanHdRow23, loupes: [{ slug: "galilean-hd", name: "Galilean HD" }] },
  { value: 2.5, image: galileanEssentialRow25, loupes: [{ slug: "galilean-essential", name: "Galilean Essential" }] },
  { value: 2.8, image: galileanHdRow28, loupes: [{ slug: "galilean-hd", name: "Galilean HD" }] },
  { value: 3.0, image: galileanEssentialRow30, loupes: [{ slug: "galilean-essential", name: "Galilean Essential" }] },
  { value: 3.3, image: galileanHdRow33, loupes: [{ slug: "galilean-hd", name: "Galilean HD" }] },
  { value: 3.4, image: keplerKompaktRow34, loupes: [{ slug: "kepler-kompakt", name: "Kepler Kompakt" }] },
  { value: 3.8, image: galileanHdRow38, loupes: [{ slug: "galilean-hd", name: "Galilean HD" }] },
  { value: 4.0, image: keplerAdvancedRow40, loupes: [{ slug: "kepler-advanced", name: "Kepler Advanced" }, { slug: "kepler-reflekt", name: "Kepler Reflekt" }] },
  { value: 5.0, image: keplerAdvancedRow50, loupes: [{ slug: "kepler-advanced", name: "Kepler Advanced" }, { slug: "kepler-kompakt", name: "Kepler Kompakt" }] },
  { value: 6.0, image: keplerAdvancedRow60, loupes: [{ slug: "kepler-advanced", name: "Kepler Advanced" }, { slug: "kepler-reflekt", name: "Kepler Reflekt" }] },
  { value: 7.0, image: keplerAdvancedRow70, loupes: [{ slug: "kepler-advanced", name: "Kepler Advanced" }] },
  { value: 7.6, image: keplerKompaktRow76, loupes: [{ slug: "kepler-kompakt", name: "Kepler Kompakt" }] },
];
