import { PhotoPrint } from "@/shared/components/editorial";
import type { ProgramPhoto } from "@/shared/constants/programs";
import { cn } from "@/shared/lib/utils";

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
        {title}
      </h3>
      {/* Phones: the first photo full width, the rest in pairs, so an album isn't one long column. */}
      <div
        className={cn(
          "mt-8 grid grid-cols-2 items-start gap-4 sm:gap-8",
          photos.length === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3",
        )}
      >
        {photos.map((photo, index) => (
          <PhotoPrint
            key={photo.src.src}
            {...photo}
            ratio="aspect-[4/3]"
            sizes={
              photos.length === 4
                ? "(min-width: 1024px) 22vw, 45vw"
                : index === 0
                  ? "(min-width: 640px) 30vw, 90vw"
                  : "(min-width: 640px) 30vw, 45vw"
            }
            tilt="none"
            className={
              index === 0 && photos.length % 2 === 1 ? "col-span-2 sm:col-span-1" : undefined
            }
          />
        ))}
      </div>
    </section>
  );
}
