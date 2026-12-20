import keplerAdvancedPhoto from "@/assets/loupes/kepler-advanced.jpg";
import keplerAdvancedFront from "@/assets/loupes/ka-front.jpg";
import keplerAdvancedBack from "@/assets/loupes/ka-back.jpg";
import keplerAdvancedLight from "@/assets/loupes/ka-light.jpg";
import keplerAdvancedCurve from "@/assets/loupes/ka-frame-curve.jpg";
import keplerAdvancedPanto from "@/assets/loupes/ka-frame-panto.jpg";
import keplerAdvancedCarbon from "@/assets/loupes/ka-frame-carbon.jpg";
import keplerAdvancedSport from "@/assets/loupes/ka-frame-sport.jpg";
import keplerReflektPhoto from "@/assets/loupes/kepler-reflekt.jpg";
import keplerReflektFront from "@/assets/loupes/kr-front.jpg";
import keplerReflektBack from "@/assets/loupes/kr-back.jpg";
import keplerReflektLight from "@/assets/loupes/kr-light.jpg";
import keplerReflektCurve from "@/assets/loupes/kr-frame-curve.jpg";
import keplerReflektCarbon from "@/assets/loupes/kr-frame-carbon.jpg";
import keplerReflektIcon from "@/assets/loupes/kr-frame-icon.jpg";
import keplerReflektPanto from "@/assets/loupes/kr-frame-panto.jpg";
import keplerKompaktPhoto from "@/assets/loupes/kepler-kompakt.jpg";
import keplerKompaktFront from "@/assets/loupes/kk-front.jpg";
import keplerKompaktBack from "@/assets/loupes/kk-back.jpg";
import keplerKompaktLight from "@/assets/loupes/kk-light.jpg";
import keplerKompaktGallery1 from "@/assets/loupes/kk-gallery-1.jpg";
import keplerKompaktGallery2 from "@/assets/loupes/kk-gallery-2.jpg";
import keplerKompaktGallery3 from "@/assets/loupes/kk-gallery-3.jpg";
import galileanHdPhoto from "@/assets/loupes/galilean-hd.jpg";
import galileanHdFront from "@/assets/loupes/gh-front.jpg";
import galileanHdBack from "@/assets/loupes/gh-back.jpg";
import galileanHdLight from "@/assets/loupes/gh-light.jpg";
import galileanHdGallery1 from "@/assets/loupes/gh-gallery-1.jpg";
import galileanHdGallery2 from "@/assets/loupes/gh-gallery-2.jpg";
import galileanHdGallery3 from "@/assets/loupes/gh-gallery-3.jpg";
import galileanHdGallery4 from "@/assets/loupes/gh-gallery-4.jpg";
import galileanEssentialPhoto from "@/assets/loupes/galilean-essential.jpg";
import galileanEssentialFront from "@/assets/loupes/ge-front.jpg";
import galileanEssentialBack from "@/assets/loupes/ge-back.jpg";
import galileanEssentialGallery1 from "@/assets/loupes/ge-gallery-1.jpg";
import galileanEssentialGallery2 from "@/assets/loupes/ge-gallery-2.jpg";
import galileanEssentialGallery3 from "@/assets/loupes/ge-gallery-3.jpg";
import galileanEssentialMag25 from "@/assets/magnifications/rows/galilean-essential-2-5.jpg";
import galileanEssentialMag30 from "@/assets/magnifications/rows/galilean-essential-3-0.jpg";
import galileanHdMag23 from "@/assets/magnifications/rows/galilean-hd-2-3.jpg";
import galileanHdMag28 from "@/assets/magnifications/rows/galilean-hd-2-8.jpg";
import galileanHdMag33 from "@/assets/magnifications/rows/galilean-hd-3-3.jpg";
import galileanHdMag38 from "@/assets/magnifications/rows/galilean-hd-3-8.jpg";
import keplerAdvancedMag40 from "@/assets/magnifications/rows/kepler-advanced-4-0.jpg";
import keplerAdvancedMag50 from "@/assets/magnifications/rows/kepler-advanced-5-0.jpg";
import keplerAdvancedMag60 from "@/assets/magnifications/rows/kepler-advanced-6-0.jpg";
import keplerAdvancedMag70 from "@/assets/magnifications/rows/kepler-advanced-7-0.jpg";
import keplerKompaktMag34 from "@/assets/magnifications/rows/kepler-kompakt-3-4.jpg";
import keplerKompaktMag50 from "@/assets/magnifications/rows/kepler-kompakt-5-0.jpg";
import keplerKompaktMag76 from "@/assets/magnifications/rows/kepler-kompakt-7-6.jpg";
import keplerReflektMag40 from "@/assets/magnifications/rows/kepler-reflekt-4-0.jpg";
import keplerReflektMag60 from "@/assets/magnifications/rows/kepler-reflekt-6-0.jpg";

export const LOUPE_PAGES = {
  "kepler-advanced": {
    hero: {
      image: keplerAdvancedPhoto,
      background: "[--heading-bg:#0d0606]",
    },
    details: [
      {
        image: keplerAdvancedFront,
        spots: [
          { x: 38, y: 46 },
          { x: 75, y: 76 },
          { x: 64, y: 47 },
          { x: 49, y: 64 },
          { x: 30, y: 39 },
        ],
      },
      {
        image: keplerAdvancedBack,
        spots: [
          { x: 80, y: 26 },
          { x: 37, y: 80 },
          { x: 23, y: 56 },
          { x: 31, y: 61 },
          { x: 44, y: 37 },
          { x: 16, y: 51 },
        ],
      },
    ],
    magnifications: [
      { value: "4.0x", image: keplerAdvancedMag40 },
      { value: "5.0x", image: keplerAdvancedMag50 },
      { value: "6.0x", image: keplerAdvancedMag60 },
      { value: "7.0x", image: keplerAdvancedMag70 },
    ],
    light: { image: keplerAdvancedLight },
    frames: [
      { image: keplerAdvancedPanto },
      { image: keplerAdvancedCurve },
      { image: keplerAdvancedSport },
      { image: keplerAdvancedCarbon },
    ],
  },
  "kepler-reflekt": {
    hero: {
      image: keplerReflektPhoto,
      background: "[--heading-bg:#1c1c1e]",
    },
    details: [
      {
        image: keplerReflektFront,
        spots: [
          { x: 95, y: 65 },
          { x: 30, y: 18 },
          { x: 38, y: 35 },
          { x: 23, y: 43 },
          { x: 83, y: 89 },
        ],
      },
      {
        image: keplerReflektBack,
        spots: [
          { x: 63, y: 20 },
          { x: 36, y: 40 },
          { x: 30, y: 65 },
          { x: 13, y: 72 },
        ],
      },
    ],
    magnifications: [
      { value: "4.0x", image: keplerReflektMag40 },
      { value: "6.0x", image: keplerReflektMag60 },
    ],
    light: { image: keplerReflektLight },
    frames: [
      { image: keplerReflektCurve },
      { image: keplerReflektCarbon },
      { image: keplerReflektIcon },
      { image: keplerReflektPanto },
    ],
  },
  "kepler-kompakt": {
    hero: {
      image: keplerKompaktPhoto,
      background: "[--heading-bg:#292929]",
    },
    details: [
      {
        image: keplerKompaktFront,
        spots: [
          { x: 60, y: 40 },
          { x: 39, y: 22 },
          { x: 47, y: 34 },
          { x: 69, y: 57 },
          { x: 85, y: 66 },
        ],
      },
      {
        image: keplerKompaktBack,
        spots: [
          { x: 57, y: 20 },
          { x: 27, y: 71 },
          { x: 33, y: 67 },
        ],
      },
    ],
    magnifications: [
      { value: "3.4x", image: keplerKompaktMag34 },
      { value: "5.0x", image: keplerKompaktMag50 },
      { value: "7.6x", image: keplerKompaktMag76 },
    ],
    light: { image: keplerKompaktLight },
    frames: [
      { image: keplerKompaktGallery1 },
      { image: keplerKompaktGallery2 },
      { image: keplerKompaktGallery3 },
    ],
  },
  "galilean-hd": {
    hero: {
      image: galileanHdPhoto,
      background: "[--heading-bg:#262425]",
    },
    details: [
      {
        image: galileanHdFront,
        spots: [
          { x: 40, y: 20 },
          { x: 55, y: 43 },
          { x: 40, y: 35 },
          { x: 89, y: 70 },
          { x: 45, y: 39 },
        ],
      },
      {
        image: galileanHdBack,
        spots: [
          { x: 70, y: 18 },
          { x: 55, y: 50 },
          { x: 48, y: 45 },
          { x: 40, y: 65 },
          { x: 41, y: 74 },
        ],
      },
    ],
    magnifications: [
      { value: "2.3x", image: galileanHdMag23 },
      { value: "2.8x", image: galileanHdMag28 },
      { value: "3.3x", image: galileanHdMag33 },
      { value: "3.8x", image: galileanHdMag38 },
    ],
    light: { image: galileanHdLight },
    frames: [
      { image: galileanHdGallery1 },
      { image: galileanHdGallery2 },
      { image: galileanHdGallery3 },
      { image: galileanHdGallery4 },
    ],
  },
  "galilean-essential": {
    hero: {
      image: galileanEssentialPhoto,
      background: "[--heading-bg:#3b3937]",
    },
    details: [
      {
        image: galileanEssentialFront,
        spots: [
          { x: 30, y: 20 },
          { x: 53, y: 50 },
          { x: 33, y: 42 },
          { x: 90, y: 65 },
          { x: 37, y: 27 },
        ],
      },
      {
        image: galileanEssentialBack,
        spots: [
          { x: 66, y: 15 },
          { x: 50, y: 50 },
          { x: 32, y: 45 },
          { x: 63, y: 22 },
          { x: 40, y: 70 },
        ],
      },
    ],
    magnifications: [
      { value: "2.5x", image: galileanEssentialMag25 },
      { value: "3.0x", image: galileanEssentialMag30 },
    ],
    frames: [
      { image: galileanEssentialGallery1 },
      { image: galileanEssentialGallery2 },
      { image: galileanEssentialGallery3 },
    ],
  },
};
