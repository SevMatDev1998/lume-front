import dentalHero from "@/assets/professions/heroes/dental.jpg";
import hygienistHero from "@/assets/professions/heroes/hygienist.jpg";
import surgicalHero from "@/assets/professions/heroes/surgical.jpg";
import studentHero from "@/assets/professions/heroes/student.jpg";
import otherHero from "@/assets/professions/heroes/other.jpg";
import veterinaryPhoto from "@/assets/professions/sectors/veterinary.jpg";
import beautyPhoto from "@/assets/professions/sectors/beauty.jpg";
import jewellersPhoto from "@/assets/professions/sectors/jewellers.jpg";
import engineersPhoto from "@/assets/professions/sectors/engineers.jpg";

export const PROFESSION_PAGES = {
  dental: { image: dentalHero },
  hygienist: { image: hygienistHero },
  surgical: { image: surgicalHero },
  student: { image: studentHero },
  other: {
    image: otherHero,
    sectors: [
      { image: veterinaryPhoto, loupe: "galilean-hd" },
      { image: beautyPhoto, loupe: "kepler-reflekt" },
      { image: jewellersPhoto, loupe: "kepler-kompakt" },
      { image: engineersPhoto, loupe: "galilean-hd" },
    ],
  },
};
