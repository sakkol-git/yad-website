import photo198 from "../../../public/assets/images/library/dormitory-group.webp";
import photo199 from "../../../public/assets/images/library/dormitory-celebration.webp";
import photo200 from "../../../public/assets/images/library/dormitory-training.webp";
import photo201 from "../../../public/assets/images/library/dormitory-workshop.webp";
import photo202 from "../../../public/assets/images/library/dytp-img_9439.webp";
import photo203 from "../../../public/assets/images/library/dytp-img_9440.webp";
import photo204 from "../../../public/assets/images/library/dytp-img_9441.webp";
import photo205 from "../../../public/assets/images/library/dytp-img_9442.webp";
import photo206 from "../../../public/assets/images/library/dytp-img_9443.webp";
import photo207 from "../../../public/assets/images/library/dytp-img_9444.webp";
import photo208 from "../../../public/assets/images/library/dytp-img_9445.webp";
import photo187 from "../../../public/assets/images/library/digital-lesson.webp";
import photo188 from "../../../public/assets/images/library/digital-img_9411.webp";
import photo190 from "../../../public/assets/images/library/digital-img_9420.webp";
import photo191 from "../../../public/assets/images/library/digital-img_9421.webp";
import photo192 from "../../../public/assets/images/library/digital-img_9422.webp";
import photo193 from "../../../public/assets/images/library/digital-img_9423.webp";
import photo194 from "../../../public/assets/images/library/digital-img_9424.webp";
import photo195 from "../../../public/assets/images/library/digital-img_9425.webp";
import photo196 from "../../../public/assets/images/library/community-computer-lesson.webp";
import photo197 from "../../../public/assets/images/library/digital-img_9427.webp";
import type { ProgramPhoto, ProgramSlug } from "./programs";
import { COMMUNITY_ALBUMS } from "./program-photo-pilot";
import { PUBLIC_PHOTOS } from "./public-photos";

const PHOTOS = {
  198: {
    src: photo198,
    alt: "Young people gathered beside bookshelves",
    caption: "Young people gathered beside bookshelves",
  },
  199: {
    src: photo199,
    alt: "Participants holding certificates and gifts",
    caption: "Participants holding certificates and gifts",
  },
  200: {
    src: photo200,
    alt: "Participants following a projected presentation",
    caption: "Participants following a projected presentation",
  },
  201: {
    src: photo201,
    alt: "A group taking part in a workshop",
    caption: "A group taking part in a workshop",
  },
  202: {
    src: photo202,
    alt: "Participants gathered together in a library",
    caption: "Participants gathered together in a library",
  },
  203: {
    src: photo203,
    alt: "Young people gathered for a group photo",
    caption: "Young people gathered for a group photo",
  },
  204: {
    src: photo204,
    alt: "A speaker addressing participants in a shared learning space",
    caption: "A speaker addressing participants in a shared learning space",
  },
  205: {
    src: photo205,
    alt: "Participants posing together after a gathering",
    caption: "Participants posing together after a gathering",
  },
  206: {
    src: photo206,
    alt: "Participants attending a presentation in a training room",
    caption: "Participants attending a presentation in a training room",
  },
  207: {
    src: photo207,
    alt: "A group gathered outdoors beneath trees",
    caption: "A group gathered outdoors beneath trees",
  },
  208: {
    src: photo208,
    alt: "Participants gathered between bookshelves",
    caption: "Participants gathered between bookshelves",
  },
  187: {
    src: photo187,
    alt: "Learners working on laptops around a shared table",
    caption: "Learners working on laptops around a shared table",
  },
  188: {
    src: photo188,
    alt: "A learner working at a laptop",
    caption: "A learner working at a laptop",
  },
  190: {
    src: photo190,
    alt: "An instructor supporting learners around a laptop",
    caption: "An instructor supporting learners around a laptop",
  },
  191: {
    src: photo191,
    alt: "A learner practising on a laptop",
    caption: "A learner practising on a laptop",
  },
  192: {
    src: photo192,
    alt: "Two learners working together at a computer",
    caption: "Two learners working together at a computer",
  },
  193: {
    src: photo193,
    alt: "Learners using laptops throughout a classroom",
    caption: "Learners using laptops throughout a classroom",
  },
  194: {
    src: photo194,
    alt: "Learners working at computers around a shared table",
    caption: "Learners working at computers around a shared table",
  },
  195: {
    src: photo195,
    alt: "Laptops and learning materials on a classroom table",
    caption: "Laptops and learning materials on a classroom table",
  },
  196: {
    src: photo196,
    alt: "Learners using laptops beside bookshelves",
    caption: "Learners using laptops beside bookshelves",
  },
  197: {
    src: photo197,
    alt: "An evening computer class in a room lined with bookshelves",
    caption: "An evening computer class in a room lined with bookshelves",
  },
};

export const REMAINING_HOME_PHOTOS: Partial<Record<ProgramSlug, ProgramPhoto[]>> = {
  dytp: [PHOTOS[207], PHOTOS[201], PHOTOS[206]],
  "digital-literacy": [PHOTOS[190], PHOTOS[191], PHOTOS[196]],
};

export const PROGRAM_OVERVIEW_PHOTOS: Record<ProgramSlug, ProgramPhoto> = {
  dytp: PHOTOS[204],
  "digital-literacy": PHOTOS[193],
  "community-education": PUBLIC_PHOTOS.communityDiscussion,
  "porridge-nutrition": PUBLIC_PHOTOS.nutritionPreparation,
};

export const REMAINING_PROGRAM_PHOTOS = {
  dytp: {
    hero: PHOTOS[198],
    activities: [PHOTOS[200], PHOTOS[204]],
    gallery: [PHOTOS[199], PHOTOS[202]],
    album: [PHOTOS[203], PHOTOS[205], PHOTOS[208]],
  },
  "digital-literacy": {
    hero: PHOTOS[194],
    activities: [PHOTOS[188], PHOTOS[192]],
    gallery: [PHOTOS[195], PHOTOS[187]],
    album: [PHOTOS[197], PHOTOS[191], PHOTOS[196]],
  },
};

export const MISSION_PHOTOS = [PHOTOS[204], COMMUNITY_ALBUMS[1].photos[1]];
