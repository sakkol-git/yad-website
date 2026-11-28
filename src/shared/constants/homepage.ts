import handsInCircle from "../../../public/assets/images/yad-2.webp";
import celebration from "../../../public/assets/images/yad-4.webp";
import groupPortrait from "../../../public/assets/images/yad-6.webp";
import sharingSupplies from "../../../public/assets/images/yad-5.webp";

/** Homepage hero collage. Labels are deliberately non-factual: no figures, names or program claims. */
export const HERO_STICKERS = [
  {
    src: handsInCircle,
    alt: "Children and a volunteer join hands in the middle of a circle, seen from above",
    label: "Hands in, together",
  },
  {
    src: celebration,
    alt: "Young people smiling with certificates, balloons and heart-shaped hand gestures",
    label: "We did it!",
  },
  {
    src: groupPortrait,
    alt: "Children and young adults standing side by side, smiling at the camera",
    label: "Big dreams",
  },
  {
    src: sharingSupplies,
    alt: "Two young women and a man laughing beside a boy who holds a bag of supplies",
    label: "Sharing hope",
  },
];

export const METRICS = [
  {
    value: 500,
    suffix: "+",
    label: "Children Reached Weekly",
    description: "Through nutrition and community education programs.",
  },
  {
    value: 10,
    suffix: "+",
    label: "Years of Impact",
    description: "Building youth leadership across Cambodia.",
  },
  {
    value: 1.2,
    suffix: "K+",
    decimals: 1,
    label: "Youth Empowered",
    description: "With housing, scholarships, and life skills training.",
  },
];

export const VOICES_DATA = [
  {
    quote:
      "The digital literacy program completely changed my trajectory. I now have the skills to build websites and help local businesses transition online.",
    initial: "S",
    name: "Sokhem",
    role: "Alumni, 2023 Cohort",
  },
  {
    quote:
      "Living in the YAD dormitory provided me the safe space and community I needed to focus entirely on my university studies.",
    initial: "C",
    name: "Charya",
    role: "Current Resident",
  },
];

export const PROGRAMS = [
  {
    id: "dormitory",
    index: "01",
    title: "Dormitory and Youth Training Program",
    description:
      "Safe, affordable housing, academic resources and leadership training for rural students pursuing university in Phnom Penh.",
    imageSrc: "/assets/images/yad-2.webp",
    imageAlt: "YAD community activities",
    href: "/programs/dltc",
    priority: true,
  },
  {
    id: "digital",
    index: "02",
    title: "Digital Innovation & IT Literacy",
    description:
      "Computer access, literacy, mentorship and life skills for high school students, particularly grades 10–12.",
    imageSrc: "/assets/images/yad-4.webp",
    imageAlt: "YAD community activities",
    href: "/programs#digital-literacy",
    priority: false,
  },
  {
    id: "community-schools",
    index: "03",
    title: "Community Children & Youth Education",
    description:
      "English, computer classes, library activities, health education and recreation for children and youth in Phnom Penh.",
    imageSrc: "/assets/images/yad-5.webp",
    imageAlt: "YAD community activities",
    href: "/programs/community-schools",
    priority: false,
  },
  {
    id: "porridge",
    index: "",
    title: "Porridge & Nutrition Support Program",
    description:
      "An additional initiative providing meals, hygiene education, reading activities and community cleanup.",
    imageSrc: "/assets/images/yad-1.webp",
    imageAlt: "YAD community activities",
    href: "/programs/porridge-for-hope",
    priority: false,
  },
];
export const PARTNERS: { name: string; logo: string }[] = [];
