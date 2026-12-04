import photo9 from "../../../public/assets/images/library/community-img_20261203_161225_754.webp";
import photo55 from "../../../public/assets/images/library/community-img_20261203_102920_968.webp";
import photo59 from "../../../public/assets/images/library/community-img_20261203_160806_468.webp";
import photo79 from "../../../public/assets/images/library/community-img_20261203_101235_638.webp";
import photo86 from "../../../public/assets/images/library/community-img_20261203_160058_819.webp";
import photo87 from "../../../public/assets/images/library/community-img_20261203_160200_204.webp";
import photo89 from "../../../public/assets/images/library/community-img_20261203_160431_263.webp";
import photo99 from "../../../public/assets/images/library/community-img_20261203_104539_448.webp";
import photo109 from "../../../public/assets/images/library/community-img_20261203_163327_424.webp";
import photo115 from "../../../public/assets/images/library/community-img_20261203_163840_529.webp";
import photo118 from "../../../public/assets/images/library/community-img_20261203_163945_124.webp";
import photo119 from "../../../public/assets/images/library/community-img_20261203_164010_602.webp";
import photo120 from "../../../public/assets/images/library/community-img_20261203_164343_858.webp";
import photo123 from "../../../public/assets/images/library/community-img_20261203_090736_035.webp";
import photo127 from "../../../public/assets/images/library/community-img_20261203_091938_272.webp";
import photo130 from "../../../public/assets/images/library/community-img_20261203_092605_650.webp";
import photo139 from "../../../public/assets/images/library/community-img_20261203_094947_226.webp";
import photo143 from "../../../public/assets/images/library/community-img_20261203_102905_886.webp";
import photo145 from "../../../public/assets/images/library/community-img_20261203_114830_199.webp";
import photo147 from "../../../public/assets/images/library/community-img_20261203_115012_060.webp";
import photo148 from "../../../public/assets/images/library/community-img_20261203_115035_493.webp";
import photo149 from "../../../public/assets/images/library/community-img_20261203_115043_442.webp";
import photo153 from "../../../public/assets/images/library/community-fb_img_1796291669608.webp";
import photo162 from "../../../public/assets/images/library/community-fb_img_1796291715394.webp";
import { PUBLIC_PHOTOS } from "./public-photos";
import { REMAINING_PROGRAM_PHOTOS } from "./program-photo-stories";
import { NUTRITION_PHOTOS } from "./program-photo-pilot";

const PHOTOS = {
  9: {
    src: photo9,
    alt: "Children making colourful crafts around a table",
    caption: "Children making colourful crafts around a table",
  },
  55: {
    src: photo55,
    alt: "Children and an adult gathered beside a classroom whiteboard",
    caption: "Children and an adult gathered beside a classroom whiteboard",
  },
  59: {
    src: photo59,
    alt: "A teacher leading a classroom lesson",
    caption: "A teacher leading a classroom lesson",
  },
  79: {
    src: photo79,
    alt: "Community members gathered with bags of supplies",
    caption: "Community members gathered with bags of supplies",
  },
  86: {
    src: photo86,
    alt: "Children seated together beside library bookshelves",
    caption: "Children seated together beside library bookshelves",
  },
  87: {
    src: photo87,
    alt: "Adults and children taking part in a group activity",
    caption: "Adults and children taking part in a group activity",
  },
  89: {
    src: photo89,
    alt: "Children holding learning materials outside a community classroom",
    caption: "Children holding learning materials outside a community classroom",
  },
  99: {
    src: photo99,
    alt: "Community members meeting outdoors",
    caption: "Community members meeting outdoors",
  },
  109: {
    src: photo109,
    alt: "Young people sharing food during a group visit",
    caption: "Young people sharing food during a group visit",
  },
  115: {
    src: photo115,
    alt: "A speaker presenting to a seated group",
    caption: "A speaker presenting to a seated group",
  },
  118: {
    src: photo118,
    alt: "Adults and children gathered in a learning space",
    caption: "Adults and children gathered in a learning space",
  },
  119: {
    src: photo119,
    alt: "Colourful prepared dishes arranged on trays",
    caption: "Colourful prepared dishes arranged on trays",
  },
  120: {
    src: photo120,
    alt: "Children working together with a large sheet of paper",
    caption: "Children working together with a large sheet of paper",
  },
  123: {
    src: photo123,
    alt: "A group taking a photograph during a visit",
    caption: "A group taking a photograph during a visit",
  },
  127: {
    src: photo127,
    alt: "Children and adults working together around tables",
    caption: "Children and adults working together around tables",
  },
  130: {
    src: photo130,
    alt: "Children writing at classroom tables",
    caption: "Children writing at classroom tables",
  },
  139: {
    src: photo139,
    alt: "A group gathered outdoors beneath trees",
    caption: "A group gathered outdoors beneath trees",
  },
  143: {
    src: photo143,
    alt: "Children gathered together in a classroom",
    caption: "Children gathered together in a classroom",
  },
  145: {
    src: photo145,
    alt: "Adults supporting children during a classroom activity",
    caption: "Adults supporting children during a classroom activity",
  },
  147: {
    src: photo147,
    alt: "Children displaying their work beside bookshelves",
    caption: "Children displaying their work beside bookshelves",
  },
  148: {
    src: photo148,
    alt: "Children writing together at a classroom table",
    caption: "Children writing together at a classroom table",
  },
  149: {
    src: photo149,
    alt: "Children working on a shared drawing",
    caption: "Children working on a shared drawing",
  },
  153: {
    src: photo153,
    alt: "Young people playing football on a pitch",
    caption: "Young people playing football on a pitch",
  },
  162: {
    src: photo162,
    alt: "A sports team gathered on an indoor court",
    caption: "A sports team gathered on an indoor court",
  },
};

export const PUBLIC_PAGE_COLLECTIONS = {
  about: {
    title: "Learning, leadership and community",
    photos: [PHOTOS[118], REMAINING_PROGRAM_PHOTOS.dytp.activities[1], PHOTOS[153]],
  },
  impact: {
    title: "Our programs in action",
    photos: [PHOTOS[148], PUBLIC_PHOTOS.digitalLesson, NUTRITION_PHOTOS[2]],
  },
  news: { title: "Moments from YAD", photos: [PHOTOS[9], PHOTOS[139], PHOTOS[162]] },
  events: { title: "Community activities", photos: [PHOTOS[139], PHOTOS[109], PHOTOS[89]] },
  involved: {
    title: "Teaching, learning and sharing",
    photos: [PHOTOS[59], NUTRITION_PHOTOS[0], PHOTOS[120]],
  },
  volunteer: {
    title: "Taking part in community learning",
    photos: [PHOTOS[127], PHOTOS[149], PHOTOS[130]],
  },
  services: {
    title: "Learning and community at YAD",
    photos: [REMAINING_PROGRAM_PHOTOS.dytp.gallery[0], PHOTOS[119], PHOTOS[123]],
  },
  partners: {
    title: "Education and community support",
    photos: [PHOTOS[147], PHOTOS[99], PHOTOS[87]],
  },
  donors: {
    title: "Education, meals and community",
    photos: [NUTRITION_PHOTOS[3], PHOTOS[89], PHOTOS[148]],
  },
  reports: {
    title: "The work behind our reports",
    photos: [PHOTOS[86], PUBLIC_PHOTOS.dormitoryTraining, PHOTOS[9]],
  },
  leadership: {
    title: "Learning and leadership at YAD",
    photos: [REMAINING_PROGRAM_PHOTOS.dytp.activities[0], PHOTOS[115], PHOTOS[145]],
  },
  residents: {
    title: "From the Dormitory and Youth Training program",
    photos: [
      REMAINING_PROGRAM_PHOTOS.dytp.activities[1],
      PUBLIC_PHOTOS.dormitoryWorkshop,
      REMAINING_PROGRAM_PHOTOS.dytp.gallery[1],
    ],
  },
  alumni: {
    title: "Training and learning at YAD",
    photos: [REMAINING_PROGRAM_PHOTOS.dytp.activities[0], PHOTOS[118], PHOTOS[55]],
  },
  contact: { title: "A look inside our programs", photos: [PHOTOS[130], PHOTOS[99], PHOTOS[149]] },
  donate: { title: "Sharing a meal", photos: [NUTRITION_PHOTOS[2]] },
  centers: {
    title: "Community learning in pictures",
    photos: [PHOTOS[120], PHOTOS[147], PHOTOS[153]],
  },
  ptcActivities: {
    title: "Community activities across YAD",
    photos: [PHOTOS[59], PHOTOS[9], PHOTOS[87]],
  },
  ylcActivities: {
    title: "Community activities across YAD",
    photos: [PHOTOS[148], PUBLIC_PHOTOS.communityComputers, PHOTOS[143]],
  },
};

export const PUBLIC_PAGE_HEROES = {
  mission: PHOTOS[115],
  about: PHOTOS[145],
  services: REMAINING_PROGRAM_PHOTOS.dytp.hero,
  impact: PHOTOS[149],
  involved: PHOTOS[127],
  partners: PHOTOS[79],
  events: PHOTOS[143],
  donors: PHOTOS[86],
};
