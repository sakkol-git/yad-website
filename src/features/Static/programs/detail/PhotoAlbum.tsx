import { PhotoPrint } from "@/shared/components/editorial";
import type { ProgramPhoto } from "@/shared/constants/programs";

/** Native disclosure keeps albums keyboard accessible with or without JavaScript. */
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
    <details
      id={id}
      className="group scroll-mt-28 rounded-md border border-outline-variant/40 bg-background p-4 sm:p-5"
    >
      <summary className="min-h-11 cursor-pointer rounded-sm text-lg font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
        {title} <span className="ml-2 text-sm font-normal">({photos.length} photos)</span>
      </summary>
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
    </details>
  );
}
