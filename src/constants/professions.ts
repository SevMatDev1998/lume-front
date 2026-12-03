import dentalGateway from "@/assets/professions/gateway/dental.jpg";
import hygienistGateway from "@/assets/professions/gateway/hygienist.jpg";
import surgicalGateway from "@/assets/professions/gateway/surgical.jpg";
import studentGateway from "@/assets/professions/gateway/student.jpg";
import otherGateway from "@/assets/professions/gateway/other.jpg";

export const PROFESSION_CLIENTS = [
  "General dental surgeons",
  "Dental hygienists",
  "Orthodontists",
  "Surgeons",
  "Cosmetic surgeons",
  "Veterinary surgeons",
  "Electronics manufacturers",
  "Jewellers",
];

export const PROFESSION_GATEWAY = [
  {
    slug: "dental",
    title: "Dental",
    image: dentalGateway,
    text: "More precision and a healthy posture during long treatments. Kepler loupes for endodontics and prosthetics.",
  },
  {
    slug: "hygienist",
    title: "Hygienist",
    image: hygienistGateway,
    text: "Lightweight Galilean loupes with a wide field of view for daily hygiene work.",
  },
  {
    slug: "surgical",
    title: "Surgical",
    image: surgicalGateway,
    text: "High magnification and bright LED light for long operations and oral surgery.",
  },
  {
    slug: "student",
    title: "Student",
    image: studentGateway,
    text: "Start with the right posture from day one. Special conditions for dental students and young doctors.",
  },
  {
    slug: "other",
    title: "Other",
    image: otherGateway,
    text: "Veterinarians, jewellers, electronics and every other profession where clear vision matters.",
  },
];

export const PROFESSIONS = [
  { value: "DENTIST", label: "Dentist" },
  { value: "HYGIENIST", label: "Hygienist" },
  { value: "SURGEON", label: "Surgeon" },
  { value: "STUDENT", label: "Student" },
  { value: "OTHER", label: "Other" },
] as const;
