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
    alt: "Children from the slum community making paper crafts together",
    caption: "Children from the slum community making paper crafts together",
  },
  55: {
    src: photo55,
    alt: "A volunteer and community children sharing a moment beside the classroom whiteboard",
    caption: "A volunteer and community children sharing a moment beside the classroom whiteboard",
  },
  59: {
    src: photo59,
    alt: "One of our residents teaching community children at the whiteboard",
    caption: "One of our residents teaching community children at the whiteboard",
  },
  79: {
    src: photo79,
    alt: "Our residents and volunteers helping community families with donated food supplies",
    caption: "Our residents and volunteers helping community families with donated food supplies",
  },
  86: {
    src: photo86,
    alt: "Community children raising their hands during a lesson in the YAD library",
    caption: "Community children raising their hands during a lesson in the YAD library",
  },
  87: {
    src: photo87,
    alt: "Our residents and volunteers sharing supplies with community children",
    caption: "Our residents and volunteers sharing supplies with community children",
  },
  89: {
    src: photo89,
    alt: "Community children showing their learning materials outside the community classroom",
    caption: "Community children showing their learning materials outside the community classroom",
  },
  99: {
    src: photo99,
    alt: "Our residents and volunteers visiting families in the slum community",
    caption: "Our residents and volunteers visiting families in the slum community",
  },
  109: {
    src: photo109,
    alt: "Our residents sharing food during a group outing",
    caption: "Our residents sharing food during a group outing",
  },
  115: {
    src: photo115,
    alt: "A YAD resident presenting to community parents during a learning session",
    caption: "A YAD resident presenting to community parents during a learning session",
  },
  118: {
    src: photo118,
    alt: "Our resident sharing materials with parents during a community meeting",
    caption: "Our resident sharing materials with parents during a community meeting",
  },
  119: {
    src: photo119,
    alt: "Prepared food portions ready to share during a YAD activity",
    caption: "Prepared food portions ready to share during a YAD activity",
  },
  120: {
    src: photo120,
    alt: "Community children working together on a large sheet of paper",
    caption: "Community children working together on a large sheet of paper",
  },
  123: {
    src: photo123,
    alt: "Our residents and a volunteer taking a group photograph during an outing",
    caption: "Our residents and a volunteer taking a group photograph during an outing",
  },
  127: {
    src: photo127,
    alt: "Our residents helping community children with a table activity",
    caption: "Our residents helping community children with a table activity",
  },
  130: {
    src: photo130,
    alt: "Community children practising writing together at the classroom table",
    caption: "Community children practising writing together at the classroom table",
  },
  139: {
    src: photo139,
    alt: "Our residents and volunteers gathered outdoors during a group visit",
    caption: "Our residents and volunteers gathered outdoors during a group visit",
  },
  143: {
    src: photo143,
    alt: "Our resident and community children gathered for a classroom photograph",
    caption: "Our resident and community children gathered for a classroom photograph",
  },
  145: {
    src: photo145,
    alt: "Our residents and volunteers helping community children with a learning activity",
    caption: "Our residents and volunteers helping community children with a learning activity",
  },
  147: {
    src: photo147,
    alt: "Community children presenting their written work beside the library shelves",
    caption: "Community children presenting their written work beside the library shelves",
  },
  148: {
    src: photo148,
    alt: "Our resident guiding community children as they practise writing",
    caption: "Our resident guiding community children as they practise writing",
  },
  149: {
    src: photo149,
    alt: "Community children drawing and writing together on a shared sheet of paper",
    caption: "Community children drawing and writing together on a shared sheet of paper",
  },
  153: {
    src: photo153,
    alt: "Our residents playing football together",
    caption: "Our residents playing football together",
  },
  162: {
    src: photo162,
    alt: "Our residents gathered as a team on an indoor sports court",
    caption: "Our residents gathered as a team on an indoor sports court",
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
