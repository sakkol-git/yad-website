import type { ProgramPhoto } from "@/shared/constants/programs";
import { PhotoPrint } from "./PhotoPrint";
import { PUBLIC_PAGE_COLLECTIONS } from "@/shared/constants/public-page-photography";

/** Program photographs grouped by the activity visible in each frame. */
export function PublicPhotoSection({
  collection,
}: {
  collection: keyof typeof PUBLIC_PAGE_COLLECTIONS;
}) {
  const { title, photos }: { title: string; photos: ProgramPhoto[] } =
    PUBLIC_PAGE_COLLECTIONS[collection];
  const id = `public-photos-${collection}`;
  return (
    <section aria-labelledby={id} className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <h2
          id={id}
          className="mb-10 text-3xl font-medium leading-tight tracking-tight text-primary"
        >
          {title}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] items-start gap-8 lg:gap-10">
          {photos.map((photo, index) => (
            <PhotoPrint
              key={photo.src.src}
              {...photo}
              caption={photo.caption ?? photo.alt}
              ratio="aspect-[4/3]"
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              tilt={photos.length === 1 ? "none" : index % 2 === 0 ? "left" : "right"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
