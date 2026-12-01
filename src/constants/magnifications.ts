import galileanOverview from "@/assets/magnifications/overview-galilean.jpg";
import keplerReflektOverview from "@/assets/magnifications/overview-kepler-reflekt.jpg";
import keplerKompaktAdvancedOverview from "@/assets/magnifications/overview-kepler-kompakt-advanced.jpg";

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

export const LOUPE_REASONS = [
  {
    title: "1. To Enhance Visual Acuity and Treatment Quality",
    text: "Although you might not use glasses or contact lenses with prescription, perfect vision during dental or medical proceedings is paramount. Perfectly fitted and personalised loupes with magnifications tailored to your specifications, provide you with:",
    points: [
      "the crystal-clear vision and magnification you need for high-quality, precision work;",
      "greater work satisfaction, achieved through better treatment results, faster work, and happier, well-treated patients.",
    ],
  },
  {
    title: "2. Magnification Improves Ergonomics and Comfort",
    text: "Magnifying loupes help improve your ergonomic work position significantly. Longer working distances are good for your body but place greater demands on your vision. Without magnification, many practitioners in dentistry, surgery and other focused professions will work in crouched, uncomfortable positions that lead to chronic pain in the lower back and neck. Magnifying ergonomic loupes solve this, while also achieving a safe distance between practitioner and patient as a personal protective measure. Loupes will help you achieve better posture and adding magnification to your work routine will allow you to perform professionally without compromising your own body, health, and work environment.",
  },
];

export const LOUPE_SYSTEM_TEXTS: Record<string, string[]> = {
  "galilean-essential": [
    "Our Essential loupes are amongst the finest entry-level loupes in the world, for all-day comfort and precision. Perfectly suited to students, hygienists and other professionals investing in magnification and loupes for the first time.",
    "Essential optics are a Galilean system, using more standard-quality materials than the high-end HD Galilean (such as Bioplast ocular housing instead of titanium). The Essential loupe range offers excellent magnification at an affordable price.",
  ],
  "galilean-hd": [
    "Excellent vision and precision with wide depth of field and a crisp image. With titanium housings this is the lightest possible loupe and suitable for all day wear, ideal for basic to intermediate procedures. The HD oculars are upgraded to reduce internal reflections and all lenses have anti-reflective and superior scratch-resistant coatings.",
  ],
  "kepler-kompakt": [
    "Crystal-clear image from edge to edge and a wide field of view for precise work, even in the most demanding procedures. A lightweight, ultra-compact loupe with fine-focus for perfect visual sharpness.",
  ],
  "kepler-reflekt": [
    "Unmatched peripheral vision and steep angulation. Ultra-lightweight materials and crystal-clear optics intended for prolonged use and high precision work.",
  ],
  "kepler-advanced": [
    "Power. Precision. Performance. Get the perfect magnification level for all your procedures with only one loupe. The world's lightest adjustable loupe and the only loupe with 4 magnifications, for advanced power.",
  ],
};

export const LENS_SYSTEMS = [
  {
    title: "Galilean Lens System",
    paragraphs: [
      "Galilean lens systems are small and lightweight and produce a bright image. This system allows for optimal light transmission so it is possible to use without additional LED. However adding a loupe light will give you the best results, adding precision and improving vision.",
      "The magnifications in our Galilean range provide the user with a larger range of movement and depth of field than the higher magnifications of the Kepler system. In general terms the Galilean lenses are ideal for entry-level, all-day wear and general procedures and diagnostics.",
    ],
    overviews: [0],
  },
  {
    title: "Kepler Lens System",
    paragraphs: [
      "Kepler lenses allow for stronger magnification and an edge-to-edge sharp image thanks to the use of our lightweight prisms. ExamVision uses the best ultra-lightweight materials in our Kepler systems to make them some of the shortest and lightest Kepler loupes on the market. And the Fine-Focus feature on each ocular allows you to achieve the clearest and best binocular magnification with an optimal depth of field.",
      "The high magnification and use of prisms affects the amount of light transmitted through the system, we therefore always advise our users to pair these loupes with a LED light. Our Kepler lenses are ideal for special procedures where near-microscopic magnification is needed.",
    ],
    overviews: [2, 1],
  },
];

export const GALILEAN_MAGNIFICATIONS = [
  {
    magnification: "2.3x",
    loupe: "Galilean HD",
    fieldOfView: "12 cm",
    depthOfField: "Up to 28 cm",
    text: "An exceptionally comfortable magnification that is very easy to adjust to. Delivers unequalled freedom of movement, up to 28 cm whilst maintaining a full overview of your working area. Provides an excellent level of detail for common procedures. Recommended for professionals starting to use magnification in their work. The 2.3x is recommended for everyday use to maintain a healthy working posture.",
    benefits: [
      "Ideal for all day wear",
      "Easy to adapt to",
      "Improved ergonomics thanks to lightweight loupes with a large range of movement",
    ],
  },
  {
    magnification: "2.5x",
    loupe: "Galilean Essential",
    fieldOfView: "11 cm",
    depthOfField: "Up to 25 cm",
    text: "Our entry-level Galilean Essential loupes offer excellent magnification at an affordable price. With an excellent field of view which provides a full overview of your working area, these loupes are a great starter for all day diagnostics.",
    benefits: [
      "Ideal for all day wear",
      "Easy to adapt to",
      "Improved ergonomics thanks to a large range of movement",
    ],
  },
  {
    magnification: "2.8x",
    loupe: "Galilean HD",
    fieldOfView: "10.5 cm",
    depthOfField: "Up to 20 cm",
    text: "Higher magnification for enhanced detail, yet still easy to adjust to and wear all day. Exceptional clarity and depth of field. Available in our HD TTL version, the 2.8x magnification is a well-balanced loupe that will help you to maintain a healthy working posture.",
    benefits: [
      "Ideal for all general procedures including some special treatments",
      "Easy to adapt to",
      "Improved ergonomics thanks to lightweight loupes with a large range of movement",
    ],
  },
  {
    magnification: "3.0x",
    loupe: "Galilean Essential",
    fieldOfView: "8.3 cm",
    depthOfField: "Up to 15 cm",
    text: "This entry-level loupe is perfect for all-day diagnostics as well as some specialised treatments, giving you a good balance between field of view and higher magnification. Our Galilean Essential range offers excellent magnification at an affordable price.",
    benefits: [
      "Ideal for all general procedures including some special treatments",
      "Improved ergonomics thanks to lightweight loupes",
    ],
  },
  {
    magnification: "3.3x",
    loupe: "Galilean HD",
    fieldOfView: "8 cm",
    depthOfField: "Up to 15 cm",
    text: "Ideal for demanding diagnostics and some special treatments, this lightweight loupe will still provide you with a good working overview as well as a good range of movement. You will find that extra illumination is beneficial at this magnification. We recommend the use of the Total LED light, which is fully portable.",
    benefits: [
      "Ideal for more demanding diagnostics",
      "Increased magnification whilst maintaining a good field of view",
      "Improved ergonomics thanks to lightweight loupes",
    ],
  },
  {
    magnification: "3.8x",
    loupe: "Galilean HD",
    fieldOfView: "6.5 cm",
    depthOfField: "Up to 10 cm",
    text: "The 3.8x magnification gives you an outstanding level of detail whilst maintaining a lovely lightweight loupe. This loupe is designed for anyone who needs a high magnification but where the Kepler system becomes too demanding for their needs. You will find that extra illumination is necessary at this magnification. We recommend the use of the Total Pure & Total Intense.",
    benefits: [
      "Very high magnification, yet a lightweight, short barrel",
      "Ideal for high-precision work",
    ],
  },
];

export const KEPLER_MAGNIFICATIONS = [
  {
    magnification: "3.4x",
    loupe: "Kepler Kompakt",
    fieldOfView: "9.5 cm",
    depthOfField: "Up to 11.5 cm",
    text: "An ideal choice when you need more detail without losing overview. The prismatic system offers edge-to-edge clarity and a wide field of view, making it suitable for both precision work and general procedures. Lightweight and ultra-compact, with adjustable fine-focus to match your exact working distance and eyesight. Comfortable for all-day wear and easily paired with Total Pure or Total Intense for optimal illumination.",
    benefits: [
      "Ideal for more demanding diagnostics and some high precision work",
      "Ideal for all day wear",
      "Crystal clear image with edge-to-edge sharpness",
    ],
  },
  {
    magnification: "4.0x",
    loupe: "Kepler Advanced",
    fieldOfView: "6.5 cm",
    depthOfField: "Up to 8 cm",
    text: "Sharp and lightweight 4.0x magnification, while retaining a good depth of field for relaxed posture and movement while working. The first of the four magnifications in the Kepler Advanced which are easy to change using the Turn'N'Click system. These complex oculars even have an adjustable fine-focus, allowing a perfect image with each magnification.",
    benefits: [
      "Crystal clear image with edge-to-edge sharpness",
      "Ideal for more demanding diagnostics and some high precision work",
      "Improved ergonomics thanks to lightweight adjustable loupe system",
    ],
  },
  {
    magnification: "4.0x",
    loupe: "Kepler Reflekt",
    fieldOfView: "7.6 cm",
    depthOfField: "Up to 13 cm",
    text: "Crystal-clear image and edge-to-edge sharpness provided by the Kepler system. The adjustable fine-focus allows for the highest degree of personalisation by enabling each user to fine-tune the oculars for the clearest, sharpest image according to their individual eyesight. Meanwhile, the inbuilt prism provides steep angulation, ensuring natural and comfortable ergonomics. At 4.0x magnification Kepler Reflekt is well suited for highly detailed work while the ultra-lightweight materials allow for all-day wear. We recommend that you add a Total LED to your Kepler Reflekt loupe for perfect illumination.",
    benefits: [
      "Ideal for all day wear",
      "Ideal for more demanding diagnostics and some high precision work",
      "Crystal clear image with edge-to-edge sharpness",
      "Improved ergonomics thanks to steep angulation and lightweight materials",
    ],
  },
  {
    magnification: "5.0x",
    loupe: "Kepler Kompakt",
    fieldOfView: "6.2 cm",
    depthOfField: "Up to 8 cm",
    text: "A lightweight loupe offering high-definition magnification, ideal for detailed and precision-critical procedures. The prismatic optics provide edge-to-edge clarity, while the fine-focus adjustment allows you to fine-tune the image for each eye within your chosen working distance. At this level of magnification, additional lighting is often essential. We recommend pairing with Total Pure or Total Intense for optimal illumination.",
    benefits: [
      "Ideal for high precision work and detailed sharpness",
      "Near-microscopic magnification",
      "Crystal clear image with edge-to-edge sharpness",
      "A popular choice for balance between level of detail and field of view",
    ],
  },
  {
    magnification: "5.0x",
    loupe: "Kepler Advanced",
    fieldOfView: "6 cm",
    depthOfField: "Up to 7 cm",
    text: "Perfect for more intricate procedures that require microscopic magnification, whilst providing the right depth of field for optimised ergonomics. The second of four magnifications in the Kepler Advanced which are easy to change using the Turn'N'Click system. These complex oculars even have an adjustable fine-focus, allowing a perfect image with each magnification.",
    benefits: [
      "Near-microscopic magnification, ideal for high precision work",
      "Crystal clear image with edge-to-edge sharpness",
      "Improved ergonomics thanks to lightweight adjustable loupe system",
    ],
  },
  {
    magnification: "6.0x",
    loupe: "Kepler Reflekt",
    fieldOfView: "5.6 cm",
    depthOfField: "Up to 8 cm",
    text: "Kepler Reflekt 6.0x delivers a crystal-clear, high-contrast image with sharpness across the entire field, powered by the advanced Kepler lens system. Fine-focus adjustment enables each user to fine-tune the oculars for their sharpest, most personalised view, while the integrated prism design ensures a steep viewing angle for natural posture and optimal ergonomics. With 6.0x magnification, this loupe is ideal for procedures that demand extreme precision, yet still light enough for prolonged procedures. Remarkably, it still offers a generous 5.6 cm field of view and up to 8 cm depth of field, impressive for this level of magnification. For optimal lighting, we recommend pairing it with the Total LED.",
    benefits: [
      "Improved ergonomics thanks to steep angulation and lightweight materials",
      "Near-microscopic magnification, ideal for high precision work and detailed procedures",
      "Crystal clear image with edge-to-edge sharpness",
      "Excellent level of detail and still a great field of view",
    ],
  },
  {
    magnification: "6.0x",
    loupe: "Kepler Advanced",
    fieldOfView: "5.5 cm",
    depthOfField: "Up to 6 cm",
    text: "Perfect for more intricate procedures that require microscopic magnification. The third of four magnifications in the Kepler Advanced which are easy to change using the Turn'N'Click system. These complex oculars include an adjustable fine-focus that allows you to fine-tune each magnification for perfect image sharpness and clarity. While the fine-focus enhances image quality and depth of field, the optical design itself supports natural posture and optimal ergonomics. At the higher magnifications in Kepler Advanced we recommend LED light the Total Pure for natural-coloured well balanced illumination.",
    benefits: [
      "Crystal clear image with edge-to-edge sharpness",
      "Near-microscopic magnification, ideal for high precision work and detailed procedures",
      "Improved ergonomics thanks to lightweight adjustable loupe system",
    ],
  },
  {
    magnification: "7.0x",
    loupe: "Kepler Advanced",
    fieldOfView: "5 cm",
    depthOfField: "Up to 5 cm",
    text: "The highest of four magnifications in the Kepler Advanced. Easily reached using the Turn'N'Click system. By fine-focusing each ocular, you can achieve maximum image clarity and depth of field, even at this advanced microscopic magnification. The adjustable fine-focus enhances visual precision, while the optical design ensures natural posture and ergonomic comfort. At the higher magnifications in Kepler Advanced we recommend the Total Pure LED light for natural-coloured well balanced illumination.",
    benefits: [
      "Improved ergonomics thanks to lightweight adjustable loupe system",
      "Near-microscopic magnification, ideal for intricate and detailed procedures",
      "Crystal clear near-microscopic magnification with edge-to-edge sharpness",
    ],
  },
  {
    magnification: "7.6x",
    loupe: "Kepler Kompakt",
    fieldOfView: "4.3 cm",
    depthOfField: "Up to 4.3 cm",
    text: "Our highest magnification for professionals who work at the limits of visual detail. Despite its optical power, the system remains lightweight and well-balanced. The prismatic optics deliver exceptional clarity across the full field of view, while fine-focus adjustment ensures a precise image tailored to your working distance and unique eyesight. At this level of magnification, we strongly recommend using Total Pure or Total Intense for optimal illumination.",
    benefits: [
      "Near-microscopic magnification",
      "Ideal for high precision work and detailed sharpness",
      "Crystal-clear image with edge-to-edge sharpness",
      "Excellent level of detail and still a great field of view",
    ],
  },
];
