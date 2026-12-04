import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { Kicker, Mark, PaperChip, PhotoPrint, Statement } from "@/shared/components/editorial";

import { PUBLIC_PHOTOS } from "@/shared/constants/public-photos";

export function ImpactPreview() {
  return (
    <section aria-labelledby="impact-action" className="bg-background py-24 lg:py-28">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <RevealOnScroll className="lg:col-span-7">
          <PhotoPrint
            src={PUBLIC_PHOTOS.digitalClassroom.src}
            alt={PUBLIC_PHOTOS.digitalClassroom.alt}
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 56vw, 100vw"
            tilt="left"
          />
        </RevealOnScroll>
        <RevealOnScroll delay={0.15} className="lg:col-span-5">
          <Kicker>Real-world impact</Kicker>
          <Statement id="impact-action" className="mb-6">
            Our Impact{" "}
            <Mark variant="circle" accent className="text-primary">
              in Action
            </Mark>
          </Statement>
          <p className="mb-8 text-base leading-relaxed text-on-surface-variant">
            Witness the energy of Cambodia&apos;s next generation. Through our modern learning
            spaces, we provide the tools for digital literacy and leadership training that spark
            real-world change.
          </p>
          <PaperChip tone="butter">Education, housing and community service</PaperChip>
        </RevealOnScroll>
      </div>
    </section>
  );
}
