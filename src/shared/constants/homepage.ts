import { PUBLIC_PHOTOS } from "./public-photos";

/**
 * The three windows of the drawn YAD house in the home hero, top floor to ground floor: the
 * residents' home, their training, and the community children they teach (the brochure's
 * service-learning model).
 */
export const HERO_WINDOWS = {
  home: { ...PUBLIC_PHOTOS.dormitoryGroup, label: "Home" },
  learn: { ...PUBLIC_PHOTOS.dormitoryTraining, label: "Learn" },
  giveBack: { ...PUBLIC_PHOTOS.communityWorkshop, label: "Give back" },
};
