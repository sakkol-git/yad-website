import { PaperCard } from "@/shared/components/editorial";
import Image from "next/image";
import Link from "next/link";
import { COMMUNITY_UPDATES } from "@/shared/constants/impact-updates";

export function CommunityUpdates({
  limit,
  headingLevel: Heading = "h3",
}: {
  limit?: number;
  headingLevel?: "h2" | "h3";
}) {
  const updates = limit ? COMMUNITY_UPDATES.slice(0, limit) : COMMUNITY_UPDATES;
  if (updates.length === 0) {
    return (
      <div className="rounded-control border border-outline-variant/40 p-8 md:p-12">
        <Heading className="text-2xl font-medium text-primary">
          New updates will appear here
        </Heading>
        <p className="mt-3 max-w-xl text-on-surface-variant">
          Explore our programs and upcoming events while we prepare our next community update.
        </p>
        <div className="mt-6 flex flex-wrap gap-6">
          <Link className="text-primary underline underline-offset-4" href="/programs">
            Explore programs
          </Link>
          <Link className="text-primary underline underline-offset-4" href="/event">
            View events
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {updates.map((update) => (
        <PaperCard tone="paper" key={update.id} className="overflow-hidden [&>div]:p-0">
          {update.image && (
            <div className="relative aspect-[4/3]">
              <Image
                src={update.image.src}
                alt={update.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="p-6">
            {update.isSample && (
              <p className="mb-4 inline-block rounded-control border border-primary/30 bg-primary/5 px-3 py-1 text-sm text-primary">
                Sample story · Illustrative photo and date
              </p>
            )}
            <p className="text-sm text-on-surface-variant">
              {update.category} · <time dateTime={update.date}>{update.date}</time>
            </p>
            <Heading className="mt-3 text-2xl font-medium text-primary">{update.title}</Heading>
            <p className="mt-3 leading-relaxed text-on-surface-variant">{update.summary}</p>
            {update.href && (
              <Link
                href={update.href}
                className="mt-5 inline-block text-primary underline underline-offset-4"
              >
                Read more<span className="sr-only"> about {update.title}</span>
              </Link>
            )}
          </div>
        </PaperCard>
      ))}
    </div>
  );
}
