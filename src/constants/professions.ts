import dentalGateway from "@/assets/professions/gateway/dental.jpg";
import hygienistGateway from "@/assets/professions/gateway/hygienist.jpg";
import surgicalGateway from "@/assets/professions/gateway/surgical.jpg";
import studentGateway from "@/assets/professions/gateway/student.jpg";
import otherGateway from "@/assets/professions/gateway/other.jpg";

export const PROFESSION_GATEWAY = [
  { slug: "dental", image: dentalGateway },
  { slug: "hygienist", image: hygienistGateway },
  { slug: "surgical", image: surgicalGateway },
  { slug: "student", image: studentGateway },
  { slug: "other", image: otherGateway },
] as const;

export const PROFESSIONS = ["DENTIST", "HYGIENIST", "SURGEON", "STUDENT", "OTHER"] as const;
