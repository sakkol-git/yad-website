import { Kicker, Mark, Statement, PaperCard, PhotoPrint } from "@/shared/components/editorial";
export function DigitalInnovation() {
  return (
    <section id="digital-literacy" className="overflow-x-clip bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Kicker>Digital innovation</Kicker>
            <Statement>
              Bridging the digital <Mark accent>divide.</Mark>
            </Statement>
            <p className="mt-6 leading-relaxed text-on-surface-variant">
              The program supports high school students, particularly grades 10–12, with technology,
              community engagement and personal guidance.
            </p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-on-surface-variant">
              <li>Computer labs for a computer literacy program</li>
              <li>Leadership and soft/life skills training</li>
              <li>Mentorship</li>
            </ul>
          </div>
          <PhotoPrint
            src="/assets/images/yad-4.webp"
            alt="YAD community activities"
            ratio="aspect-[4/3]"
            sizes="(min-width:1024px) 50vw, 100vw"
            tilt="right"
          />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <PaperCard tone="sky" tilt="none">
            <h3 className="text-2xl font-semibold">Access</h3>
            <p className="mt-3 leading-relaxed">Digital tools for high school students.</p>
          </PaperCard>
          <PaperCard tone="sky" tilt="none">
            <h3 className="text-2xl font-semibold">Guidance</h3>
            <p className="mt-3 leading-relaxed">Mentorship alongside learning.</p>
          </PaperCard>
        </div>
      </div>
    </section>
  );
}
