import { PhotoPrint } from "@/shared/components/editorial";
import type { ProgramPhoto } from "@/shared/constants/programs";

/** Category photos stay visible while below-screen images load lazily. */
export function PhotoAlbum({
  id,
  title,
  photos,
}: {
  id: string;
  title: string;
  photos: ProgramPhoto[];
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 rounded-md border border-outline-variant/40 bg-background p-4 sm:p-5"
    >
      <h3 id={`${id}-heading`} className="text-lg font-semibold text-primary">
        {title} <span className="ml-2 text-sm font-normal">({photos.length} photos)</span>
      </h3>
      <div className="mt-8 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <PhotoPrint
            key={photo.src.src}
            {...photo}
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            tilt="none"
          />
        ))}
      </div>
    </section>
  );
}
