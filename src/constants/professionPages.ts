import dentalHero from "@/assets/professions/heroes/dental.jpg";
import hygienistHero from "@/assets/professions/heroes/hygienist.jpg";
import surgicalHero from "@/assets/professions/heroes/surgical.jpg";
import studentHero from "@/assets/professions/heroes/student.jpg";
import otherHero from "@/assets/professions/heroes/other.jpg";
import veterinaryPhoto from "@/assets/professions/sectors/veterinary.jpg";
import beautyPhoto from "@/assets/professions/sectors/beauty.jpg";
import jewellersPhoto from "@/assets/professions/sectors/jewellers.jpg";
import engineersPhoto from "@/assets/professions/sectors/engineers.jpg";
import { ProfessionPage } from "@/types";

const SECTORS = [
  {
    title: "Veterinary Loupes for Precision Clinical Work",
    image: veterinaryPhoto,
    loupe: "galilean-hd",
    paragraphs: [
      "Veterinary professionals work across species and clinical environments where clarity and control are essential. Loupes for veterinarians improve visibility of small anatomical structures during surgery, dental procedures and diagnostic examinations, supporting confident decision-making. With customised magnification typically between 2.5x and 7.0x, ExamVision loupes enhance control and detail in everyday veterinary care.",
      "Customised magnification and ergonomic alignment promote an upright working posture and help reduce neck and back strain during prolonged procedures. With the addition of LED illumination, professional loupes support sustained focus and visual precision from consultation room to operating theatre.",
    ],
  },
  {
    title: "Custom Loupes for Beauty and Tattoo Professionals",
    image: beautyPhoto,
    loupe: "kepler-reflekt",
    paragraphs: [
      "In permanent make-up, nail technology, advanced cosmetic treatments and tattooing, precision is measured in millimetres. Loupes for PMU specialists, nail technicians, cosmetologists and tattoo artists reveal skin texture, pigment flow and micro-details that are otherwise easy to miss.",
      "Individually fitted professional loupes provide sharp, stable magnification while supporting an upright working posture during long sessions. Combined with lightweight LED lighting, they reduce eye strain and physical fatigue, allowing you to focus fully on symmetry, colour depth and clean line work.",
    ],
  },
  {
    title:
      "Precision Loupes for Jewellers, Watchmakers and Restoration Specialists",
    image: jewellersPhoto,
    loupe: "kepler-kompakt",
    paragraphs: [
      "Jewellers and watchmakers depend on professional loupes for meticulous bench work involving fine mechanisms, micro-settings and intricate engravings. The same applies to art and textile restoration, where fibres, surfaces and structural details demand careful inspection.",
      "Loupes for jewellers and restoration professionals deliver high-definition magnification tailored to individual working distance. Ergonomic alignment reduces fatigue during extended sessions, while LED lighting ensures consistent clarity across materials and textures. When craftsmanship is measured in microns, vision must be exact. Whether setting stones, adjusting intricate mechanisms or engraving, you can work with a clear view of every detail and reduced strain on the eyes and neck throughout the day.",
    ],
  },
  {
    title: "High-Precision Loupes for Technicians and Engineers",
    image: engineersPhoto,
    loupe: "galilean-hd",
    paragraphs: [
      "In electronics development, computer manufacturing, aircraft engineering and advanced technical production, precision is built into every component. Loupes for technicians and engineers support inspection, assembly and validation of small and complex parts where visual accuracy is critical.",
      "Professional loupes enhance depth of field and field of view while promoting stable posture during repetitive or detail-intensive tasks. With high-quality optics and optional LED lighting, they provide reliable clarity in demanding environments where tolerance margins are minimal and consistency is essential.",
    ],
  },
];

export const PROFESSION_PAGES: ProfessionPage[] = [
  {
    slug: "dental",
    title: "Dental Loupes",
    intro:
      "Dental procedures require precision. It requires great vision and optimal eyesight. Dental loupes for dentists, hygienists, and others in the dental profession will help you achieve this, and adding custom dental loupes to your work routine will allow you to perform professionally without compromising on your own body and working environment.",
    image: dentalHero,
    article: [
      {
        title: "Customised Dental Loupes",
        paragraphs: [
          "The most frequent reason for dentists and other dental professionals leaving their job prematurely is pain and injury caused by bad working environment. Fortunately, it does not have to be that way. The solution is optical.",
          "Dental examinations and procedures require precision, and your eyes are your primary instrument. Therefore, many dentists and dental specialists tend to crouch over the patient to be close enough to see their work. With magnifying dental loupes, you are able to see your precision work from a good and upright working position. A position that spares your body and secures a better, ergonomic, working posture.",
          "All dental loupes from ExamVision are designed by optometrists and customised to the individual dentist, oral surgeon and other dental specialists. Each solution is based on individual eyesight, need for magnification as well as physical working environment such as distance and tools and facilities available in the dental clinic.",
        ],
      },
      {
        title: "Improve Your Working Environment with Dental Loupes",
        paragraphs: [
          "One of the main benefits of working with dental magnifying glasses designed for dentists and dental specialists is an immediate improvement in working posture. Without dental loupes, dentists and dental professionals tend to work in crouched, uncomfortable positions that lead to chronic pains in the neck and lower part of back.",
          "By including dentistry loupes for dental procedures in your toolbox, your working environment will improve significantly – in the short as well as in the long term.",
        ],
      },
      {
        title: "Customised Dental Loupes for Individual Needs",
        paragraphs: [
          "Our team of optometrists and highly trained specialists can help you get the right level of magnification for your dental loupes. Based on your requirements and our expertise, we will guide you and customise the best dental loupe solution for you – a solution that is uniquely fitted for your eyes while facilitating a superior ergonomic position.",
          "To support you and your working day in the best possible way, we offer Monofocal carrier lenses, as well as Multifocal carrier lenses (also known as varifocal or progressive lenses). It is also possible to customise the lenses in the dental loupe oculars to match your prescription. Learn more about our optical solutions.",
          "No matter the prescription, we only use the best lenses and optics available. This include coatings to protect against harmful UV-light, to reduce reflections and make the lenses resistant to scratches and smudges. You can see more about the measurements taken to protect your eyes here.",
        ],
      },
    ],
    more: [
      {
        title: "Dental Loupes Magnification for Dental Precision",
        paragraphs: [
          "A crucial prerequisite for performing modern dental procedure and operation techniques is vision. Of course, eyesight and age are important elements in this – but having the right optical solution, using prescription in both carrier lenses and loupe oculars is vital in order to have a clear vision.",
          "Having the proper level of magnification will help you perform better in all dental examinations and procedures whether you're a dentist, oral surgeon, orthodontist or other dental specialist. Therefore, we will always examine your vision and physical working environment before designing your dental loupes. However, in general we recommend these magnifications for dental precision:",
        ],
        points: [
          "Lower loupe magnifications from 2.3x to 3.3x are often sufficient for general dentistry, diagnostics, extractions, implants, orthodontics etc. Hygienists working with dental hygiene procedures or dental students rarely need magnifications above 3.3x in their loupes. This is partly due to the fact, that most of these are under the age of 40.",
          "Higher loupe magnifications from 3.4x to 7.6x are often suited for precision crown and bridge, composites and aesthetics, periodontal surgery, final margin verifications, complicated endodontics such as accessory canals, complicated diagnostics including horizontal and vertical fractures and similar procedures.",
        ],
      },
      {
        paragraphs: [
          "All in all, we offer a range of 15 magnifications within five dental loupe systems. See our wide range of magnifications here.",
        ],
      },
      {
        title:
          "Ergonomic Guidance for Dentists and Other Dental Specialists Working with Loupes",
        paragraphs: [
          "Part of our service, when you order a dental loupe solution with us, is an examination of your ergonomic working environment. Our team of experts will guide you in all aspects of ergonomics to optimise your physical working environment for you and your colleagues while finding the best loupe solution for you, whether you work as a dentist, oral surgeon, orthodontist or other dental specialist. Among other elements, our focus is on your working position and working distance with the proper adjustment of your dental chair – to support your neck and back – but also your eyesight. We also look into the possibilities to place tools and equipment smarter, sufficient and good lightning as well as examine the options for protection of your eyesight from harmful UV and blue-violet light. Further, we will also look into optimising your working position by placing your patients in a different way.",
          "Prolonged periods of working in static postures will cause significant pains and injuries. Therefore, our team of experts will also give you and your colleagues advice and guidance on how to change your working positions on a regular basis and provide you with stretching exercises.",
          "Not only will this focus on work-life ergonomics help you achieve better treatment results, faster procedures, happy well-treated patients – it will also ensure a safe and sound working environment and improve your work satisfaction – and you will feel the difference in the short as well as in the long term.",
        ],
      },
      {
        title: "Age Affects your Eyesight",
        paragraphs: [
          "People under 40 years of age very often have close to perfect eyesight, and the eyes are able to adjust to changes quite quickly. Therefore, people within this age-range will have a large depth of field and will rarely need dental loupes with more than 3.0x magnification. If the eyesight is not flawless, both carriers and oculars can be customised with the right prescriptions in order to compensate.",
          "Turning 40, the eyesight will gradually be weakened. To be able to perform dental examinations and procedures, you will need an optical loupe solution to compensate and continue to work with precision. Our magnifying loupes will enforce your actual eyesight but can also be altered to continuous changes in your eyesight. This is very important when choosing the best dental loupe solution for a long career as a dentist or other specialist in dentistry.",
          "No matter your age and prescription, all our dental loupes are designed by optometrists, produced in Denmark and fitted to individual needs and practices by local optical professionals across the world.",
        ],
      },
    ],
  },
  {
    slug: "hygienist",
    title: "Dental Hygiene Loupes",
    intro:
      "ExamVision offers custom-crafted and personalised dental hygiene loupes for all-day wear. Level-up your professional performance without compromising on comfort and freedom of movement. Letting you experience what crystal-clear magnification and lightweight materials in the highest quality hygiene loupes, can do for your daily work routine as a dental hygienist.",
    image: hygienistHero,
    article: [
      {
        title: "Ergonomic Loupes for Dental Hygienists",
        paragraphs: [
          "Hygienists – it’s time for you to shine! Your work is essential for good oral health, preventive care, examinations and procedures and you're an integral part of any dental practice. It is no secret, that dental hygienists as well as dentists tend to work in crouched, uncomfortable positions that lead to chronic pains in the neck and lower part of back. Unfortunately, the pain and injuries caused by a bad working environment is the most frequent reason for dentists and dental hygienists to leave their job prematurely.",
          "By applying the same preventive care to your career as you do to your patients, you can support your body and secure a better ergonomic posture, avoiding sustained awkward positions, excessive neck bend and upper body flexion. The solution is optical. Dental work requires precision, and your eyes are your primary instrument. By wearing dental hygienist loupes with quality and light magnification you will not only avoid serious Musco-skeletal problems but also see more clearly and perform better in all oral diagnostics and procedures as a dental hygienist. In other words: don’t miss an inch spotting, diagnosing, treating, and cleaning with dental hygiene loupes magnification.",
        ],
      },
      {
        title: "Custom loupes for dental hygiene",
        paragraphs: [
          "ExamVision provides dental hygienists loupes designed by optometrists and customised for your individual needs. We will assess your eyesight, your need for magnification as well as the distances, tools, and facilities in your dental clinic. Based on your requirements and our expertise, we will guide you and customise the best dental hygiene loupe solution for you – a solution that is uniquely fitted for your eyes while at the same time facilitating a superior ergonomic position.",
          "As a dental hygienist you will only have a limited amount of time to treat each patient thoroughly throughout long working days. Wearing magnifying loupes will help you tremendously to work faster and to experience both visual and ergonomic comfort, without lowering your standards. Lightweight materials on your loupe are also key. At ExamVision, our loupes never compromise on ergonomics, lightweight materials and optical quality, the most crucial factors when choosing the best dental loupes for hygienists.",
        ],
      },
    ],
    more: [
      {
        title: "The Best Loupe Magnification for Dental Hygiene Precision",
        paragraphs: [
          "To perform your best dental hygiene procedures, vision is key, and it is vital to have the perfect optical solution fitted to your loupes and carrier lenses. This is why we always examine your vision, possible need for prescription and working environment as a hygienist before designing your dental hygiene loupes.",
          "We do however have some general loupes recommendations for dental hygiene professionals. For dental hygiene examinations, preventive care, and other oral procedures a lower loupe magnification from 2.3x to 3.3x will often be sufficient. Lower loupe magnifications have the benefit of a larger range of movement and depth of field than higher magnifications, making them ideal for both entry-level users and all-day wear. Our optical experts will guide you in your choice of ideal loupe magnification from our range of 15 magnifications within five dental loupe systems.",
        ],
      },
      {
        title: "Dental Hygiene Loupes with Light",
        paragraphs: [
          "To further enhance your dental hygiene loupes experience, try the ExamVision loupe light range. A headlight fitted to your dental hygiene loupes will supplement the clinic lighting and allow you to see the tiniest details even more clearly, improving your performance daily. Light is not just light though and choosing the best loupe light for your dental hygiene loupe is nearly as important as choosing the perfect loupe. Your local ExamVision dealer will guide you in choosing the right dental loupe headlight to fit your optical needs and give you a thorough introduction to achieving the best results.",
        ],
      },
      {
        title: "Optical Solutions for your Daily Loupe Routine",
        paragraphs: [
          "To support you and your working day in the best possible way our dental hygiene loupes can be customised to your prescription whether you use Monofocal or Multifocal (progressive) glasses. The prescription can be fitted in both loupe oculars and the carrier lenses in your frame of choice. Age affects your eyesight as well, which is why our loupes can be altered to support continuous changes in your eyesight enabling a long career within dental hygiene. Learn more about our optical solutions.",
          "No matter the prescription, we only use the best lenses and optics available for our customised dental hygiene loupes. This includes coatings to protect against harmful UV-light, to reduce reflections and make the lenses resistant to scratches and smudges.",
        ],
      },
    ],
  },
  {
    slug: "surgical",
    title: "Surgical Loupes",
    intro:
      "ExamVision offers the ultimate versatile, all-day-wear surgical loupes for physicians, surgeons and other medical professionals and medical students who require the ultimate optical loupe. Remarkably lightweight yet made from the most robust, high-end materials, ExamVision surgical magnifying glasses and surgical headlights are customised to your unique, individual needs.",
    image: surgicalHero,
    article: [
      {
        title: "Surgery and Magnification",
        paragraphs: [
          "Medical examinations and procedures require the use of superior optics and tools to facilitate freedom of movement, good posture and correct ergonomics throughout your working day. Optometrists design and manufacture ExamVision surgical loupes and medical loupes, which are made to measure in Denmark and fitted by optical professionals. Medical professionals across the globe enjoy the benefits of our high-end, magnifying loupes.",
          "Choosing the right surgical loupe and magnification will optimise your performance in surgical and other medical procedures. All surgical magnifying glasses from ExamVision are designed by optometrists and customised to the individual surgeon, other medical professional or medical student. Each surgical loupe solution is based on individual eyesight, need for magnification as well as physical working environment such as distance and tools and facilities available.",
        ],
      },
      {
        title:
          "Profession, Magnification and Ergonomics Are Mutually Dependent",
        paragraphs: [
          "One of the main benefits of working with surgical loupes is an immediate improvement in posture. Modern operating techniques require precision and the eyes are the primary instruments that deliver information to the brain. Without surgeons loupes, users tend to work in crouched, uncomfortable positions that will lead to chronic lower back and neck pain.",
          "Surgical magnifying glasses and medical loupes will help you achieve a better posture. Adding surgical loupes to your work routine will allow you to perform professionally without compromising on your own body and working environment.",
          "Part of our service, when you order a surgical loupe solution with us, is an examination of your ergonomic work environment. Prolonged periods of working in static postures will cause significant pains and injuries. Therefore, our team of experts will also give you and your colleagues advice and guidance on how to change your working positions on a regular basis and provide you with stretching exercises. Not only will this focus on work-life ergonomics help you achieve better treatment results, faster procedures, happy well-treated patients. It will also ensure a safe and sound working environment and improve your work satisfaction. You will feel the difference in the short as well as in the long term.",
          "You will, of course, be guided by our team of optometrists and highly trained specialists in order to select the perfect surgical loupe solution tailored exactly to you whether it be for a range of medical procedures and examinations or for a more specific surgical use. They will listen to your most pressing needs, ask relevant questions and offer you an ideal solution, making sure that your loupes are uniquely fitted to you, have the optimal magnification and that they facilitate a superior ergonomic position all day. Learn more about ergonomics.",
        ],
      },
      {
        title: "Magnification and Surgical Loupes in the Medical Sector",
        paragraphs: [
          "A crucial prerequisite for performing precision in surgical procedures is vision. Of course, eyesight and age are important elements in this – but having the right optical surgical loupe solution, using prescription in both carrier lenses and loupe oculars is vital in order to have a clear vision. The right magnification and an excellent field of view elevates your performance to the highest level and will help you perform better in all medical examinations and surgical procedures. Therefore, we will always examine your vision and physical working environment before designing your surgical loupes to fit your unique needs.",
          "All in all, we offer a range of 15 magnifications within five loupe systems. In general, we recommend the following magnifications for loupes within medical and surgical field:",
          "With lower surgical loupe magnifications from 2.3x to 3.3x magnification you will get surgical loupes ideal for medical applications and standard surgical procedures that require a large field of view and excellent depth of field. Medical students rarely need magnifications above 3.3x. This is partly due to the fact, that most of these are under the age of 40.",
          "For more advanced, detailed, and complicated surgical procedures performing micro-surgery, you will generally need a surgical loupe with a magnification from 3.4x and up to 7.6x. Surgery procedures on hands, eyes, vascular, neuro etc. require excellent vision and magnification from 3.4x up to near-microscope magnification like 7.6x.",
          "Click here to see our wide range of magnifications including our adjustable magnification system, Kepler Advanced - the world's lightest adjustable loupe and the only loupe with 4 magnifications in 1.",
          "Try out ExamVision surgical loupes for yourself and receive complimentary advice and guidance on vision, optics, protection and ergonomics at your ExamVision dealer.",
        ],
      },
    ],
    more: [
      {
        title:
          "Loupes, Lenses and Vision for Surgeons and Other Medical Professionals",
        paragraphs: [
          "To support you and your working day in the best possible way ExamVision will tailor an optical loupe solution 100% to you. This we do by offering Monofocal or Multifocal carrier lenses (Multifocal lenses are also known as varifocal or progressive lenses). Also, the lenses in the loupe oculars can be entirely customised to match your prescription. Click here to learn more about our optical solutions.",
          "No matter the prescription, we only use the best lenses and optics available in our medical and surgical loupes. This includes coatings protecting against harmful UV-light, reducing reflexions and making the lenses resistant to scratches and smudges. You can see more about the measurements taken to protect your eyes here.",
        ],
      },
      {
        title: "Age, Vision and Surgery Loupes",
        paragraphs: [
          "People under 40 years of age very often have good eyesight, where the eye effortlessly shifts focus from distant to near. If the eyesight isn’t flawless, lenses in both the frame and the medical and surgical loupes can be customised with the right prescription to compensate. Even if you have perfect eyesight, the right customised medical loupes will be a great benefit for your work and can enhance your visual accuracy and ability to see minute details.",
          "From the age of about 40, your eyes gradually lose their ability to accommodate and focus up close. This makes custom made surgical magnifying loupes an even better investment. Your ExamVision surgical loupes can be altered again and again to compensate for eventual changes in your eyesight over the years. We know how important impeccable vision is to extraordinary craftsmanship!",
        ],
      },
    ],
  },
  {
    slug: "student",
    title: "Student Loupes",
    intro:
      "Start your career by not missing a thing while aiding your body with better ergonomics. Train and work in comfort and achieve better effectiveness. Student loupes from ExamVision offer you affordable quality, precision, and ergonomics from the start, customised for your individual needs.",
    image: studentHero,
    article: [
      {
        title:
          "A Bright Future Starts When You Are Studying. Choose the Right First Pair of Dental and Surgical Loupes for Students",
        paragraphs: [
          "As a student aiming to pursue a long and rewarding career in dentistry you simultaneously need to secure good posture and overall health. For this reason, we would advise you start wearing the right pair of student dental loupes as soon as you can.",
          "Many dentists see themselves forced to leave their jobs prematurely due to the chronic pain and issues caused by working in crouched and uncomfortable positions. Fortunately, a lot can be done to prevent this from happening to your career. By wearing dental student loupes, you can avoid sustained, straining postures, excessive neck bends and upper body flexion. From very early in your career, loupes help you prevent eye strain and more importantly do not weaken or affect your eyes, nor do they cause you to become compromised in any way.",
          "Dental loupes are not just for older professionals with declining or problematic eyesight, they provide better visibility for even the young and falcon-eyed. Using magnification will not damage your eyesight or cause visual dependency, quite the contrary: using dental loupes as a student will let you work more efficiently and with improved precision as you prepare to start your career. The use of student dental loupes assists you in the early learning of the anatomy of the mouth and teeth's structure, which will contribute for you to gaining confidence when treating real patients.",
        ],
      },
      {
        title: "Loupes are for Medical and Surgical Students too",
        paragraphs: [
          "Loupes are not just for dental students but can help increase effectiveness, precision, and ergonomics for medical and surgical students too. One of the main benefits working with surgical loupes for students is an immediate improvement in posture. Without surgical loupes, students and seasoned professionals alike tend to work in crouched, uncomfortable positions that will lead to chronic lower back and neck pain. Using magnification will also give you a clearer view and better insights when in training and when performing in medical examinations and surgical procedures. Modern operating techniques require precision, and the eyes are the primary instruments delivering information to the brain. That requires optimal vision. Let our team of highly trained specialists guide you in your choice of the best student loupe solution tailored to your individual medical or surgical needs.",
        ],
      },
    ],
    more: [
      {
        title: "Student Loupes Headlights",
        paragraphs: [
          "To benefit best from your student loupes consider adding a loupe headlight to your daily routine. ExamVision provides a range of lights for dental loupes and LED surgical headlights, and we will arrange an introduction to help you choose the best student loupes and light solution. We will guide you on how to protect your eyes from harmful light, choose the right level of illumination and intensity, and how to easily attach your light to your student loupes and adjust it perfectly. You can read more about our different loupe light on our Light page.",
        ],
      },
      {
        title: "Choose the Right Loupe Magnification for your Student Needs",
        paragraphs: [
          "ExamVision offers a range of 15 magnifications within five loupes systems. Having the right magnification and an excellent field of view elevates your performance to the highest level and will help you perform better in all training, examinations, and procedures. Our optical experts will assess your eyesight, possible prescription, physical working environment and individual needs before customising a student loupe solution for you. We do however have some general recommendations regarding choice of magnification though, that might be helpful:",
          "Lower loupe magnifications from 2.3x to 3.3x are often sufficient for general dentistry, diagnostics, extractions, implants, orthodontics etc. Dental students rarely need magnifications above 3.3x in their loupes. This is also partly due to the fact, that most students are under the age of 40. The same applies for medical and surgical student loupes. With the recommendation of a lower loupe magnification, you will get surgical student loupes ideal for medical applications and standard surgical procedures that require freedom of movement, a large field of view and excellent depth of field.",
        ],
      },
    ],
  },
  {
    slug: "other",
    title: "Professional Loupes for Precision Work",
    intro:
      "Professional loupes are not limited to healthcare. They are essential tools for professionals who rely on precision, control and visual accuracy in their daily work. From veterinarians and tattoo artists to jewellers, watchmakers and technical specialists, magnification supports clarity, posture and consistent performance.",
    image: otherHero,
    article: [
      {
        title: "Precision, Posture and Visual Comfort Across Professions",
        paragraphs: [
          "ExamVision professional loupes are widely used in dentistry and surgery, but the benefits of customised magnification extend far beyond healthcare. Any profession that depends on fine detail, steady focus and controlled posture can benefit from tailored magnification. Whether restoring artwork, performing cosmetic treatments, crafting jewellery, providing veterinary care or working with delicate technology, improved visibility enhances both accuracy and comfort.",
          "Each pair of loupes are handmade in Denmark and individually adjusted for optimal ergonomics, correct working distance and the right magnification. By supporting natural posture and reducing neck, shoulder and eye strain, professional loupes help maintain performance and wellbeing during prolonged or detail-intensive work.",
        ],
      },
    ],
    more: [],
    sectors: SECTORS,
    faq: [
      {
        question: "Are Loupes Only for Dentists and Surgeons?",
        answer: [
          "No. Professional loupes are used by anyone who relies on fine detail and precision, including veterinarians, tattoo artists, PMU specialists, jewellers, watchmakers, engineers and technicians.",
          "The right loupe depends less on your profession than on the level of detail your work requires. Custom fitting ensures the optics match both your vision and the way you work.",
        ],
      },
      {
        question: "How do I Choose the Best Magnification for My Work?",
        answer: [
          "The best magnification depends on your tasks, working distance and the level of detail you need.",
          "For long procedures requiring a wide field of view, many professionals choose Galilean loupes in 2.8x or 3.3x. For intricate work involving fine details, Kepler loupes in 3.4x or 5.0x offer greater optical precision.",
          "The right choice of loupe balances detail, comfort and ergonomics rather than simply offering the highest magnification.",
        ],
      },
      {
        question: "Can Professional Loupes Help Prevent Neck and Back Pain?",
        answer: [
          "Yes. Professional loupes support a more upright head position and reduce unnecessary forward bending when individually fitted to your working distance and posture. Combined with the correct working angle, they can help reduce neck, shoulder and upper back strain during prolonged precision work.",
        ],
      },
      {
        question: "Are Custom Loupes Worth it?",
        answer: [
          "Yes. Custom loupes are a long-term investment in both precision and comfort.",
          "They improve visual clarity, support better posture and help reduce fatigue during long procedures. Because they are individually fitted and built around your vision, they continue to support consistent performance throughout your career.",
        ],
      },
      {
        question:
          "What's the Difference Between Loupes and Magnifying Glasses?",
        answer: [
          "Professional loupes are purpose-built optical systems, while magnifying glasses simply enlarge an image.",
          "Custom loupes are fitted to your working distance, posture and vision, providing sharper optics, better depth perception and greater comfort during prolonged precision work. They are designed to support both accuracy and ergonomics.",
        ],
      },
      {
        question:
          "Can Precision Loupes be Customised to My Eyesight and Working Conditions?",
        answer: [
          "Yes. Every pair of ExamVision loupes is individually customised to your prescription, working distance, posture and chosen magnification. This ensures clear binocular vision, comfortable ergonomics and a personalised fit that supports the way you work, rather than forcing you to adapt to the loupe.",
        ],
      },
      {
        question: "What Magnification is Best for Veterinary Loupes?",
        answer: [
          "There is no single best magnification for veterinary loupes. The right choice depends on your procedures, working distance and the level of detail you need.",
          "For general examinations and routine treatments, many veterinarians prefer magnifications around 2.5x–3.5x for a wider field of view. For surgery, dental procedures and more intricate work, Kepler loupes in 4.0x–5.0x provide greater detail and control. Proper fitting ensures both visual precision and ergonomic comfort.",
        ],
      },
    ],
  },
];
