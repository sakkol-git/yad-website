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
    alt: "Our residents gathered with volunteers in the YAD library",
    caption: "Our residents gathered with volunteers in the YAD library",
  },
  199: {
    src: photo199,
    alt: "Our residents and volunteers celebrating with certificates and gifts",
    caption: "Our residents and volunteers celebrating with certificates and gifts",
  },
  200: {
    src: photo200,
    alt: "Our residents following a mentor's presentation during a YAD training session",
    caption: "Our residents following a mentor's presentation during a YAD training session",
  },
  201: {
    src: photo201,
    alt: "Our residents taking part in a group workshop at YAD",
    caption: "Our residents taking part in a group workshop at YAD",
  },
  202: {
    src: photo202,
    alt: "Our residents and volunteers gathered for a photograph in the library",
    caption: "Our residents and volunteers gathered for a photograph in the library",
  },
  203: {
    src: photo203,
    alt: "Our residents gathered together at YAD",
    caption: "Our residents gathered together at YAD",
  },
  204: {
    src: photo204,
    alt: "A guest mentor sharing experience with our residents at YAD",
    caption: "A guest mentor sharing experience with our residents at YAD",
  },
  205: {
    src: photo205,
    alt: "Our residents and guest mentors gathered for a group photograph",
    caption: "Our residents and guest mentors gathered for a group photograph",
  },
  206: {
    src: photo206,
    alt: "Our residents listening to a presentation during a training session",
    caption: "Our residents listening to a presentation during a training session",
  },
  207: {
    src: photo207,
    alt: "Our residents and volunteers gathered outdoors during a group visit",
    caption: "Our residents and volunteers gathered outdoors during a group visit",
  },
  208: {
    src: photo208,
    alt: "Our residents and volunteers gathered between the YAD library shelves",
    caption: "Our residents and volunteers gathered between the YAD library shelves",
  },
  187: {
    src: photo187,
    alt: "Children from the slum community practising computer skills at classroom laptops",
    caption: "Children from the slum community practising computer skills at classroom laptops",
  },
  188: {
    src: photo188,
    alt: "A child from the slum community practising on a laptop",
    caption: "A child from the slum community practising on a laptop",
  },
  190: {
    src: photo190,
    alt: "One of our residents guiding community children through a computer activity",
    caption: "One of our residents guiding community children through a computer activity",
  },
  191: {
    src: photo191,
    alt: "A child from the slum community practising computer skills on a laptop",
    caption: "A child from the slum community practising computer skills on a laptop",
  },
  192: {
    src: photo192,
    alt: "Two community children sharing a laptop during computer practice",
    caption: "Two community children sharing a laptop during computer practice",
  },
  193: {
    src: photo193,
    alt: "Children from the slum community learning computer skills together",
    caption: "Children from the slum community learning computer skills together",
  },
  194: {
    src: photo194,
    alt: "Community children practising at laptops around shared classroom tables",
    caption: "Community children practising at laptops around shared classroom tables",
  },
  195: {
    src: photo195,
    alt: "Community children working through a computer lesson with laptops and notebooks",
    caption: "Community children working through a computer lesson with laptops and notebooks",
  },
  196: {
    src: photo196,
    alt: "Community children practising computer skills beside the YAD library shelves",
    caption: "Community children practising computer skills beside the YAD library shelves",
  },
  197: {
    src: photo197,
    alt: "Community children learning together at laptops in the YAD library",
    caption: "Community children learning together at laptops in the YAD library",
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
