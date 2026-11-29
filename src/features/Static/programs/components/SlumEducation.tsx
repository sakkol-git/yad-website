import { Kicker, Mark, Statement, PaperCard, PhotoPrint } from "@/shared/components/editorial";
export function SlumEducation() {
  return (
    <section id="community-education" className="overflow-x-clip bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Kicker>Community education</Kicker>
            <Statement>
              Learning in the <Mark accent>community.</Mark>
            </Statement>
            <p className="mt-6 leading-relaxed text-on-surface-variant">
              Community centers provide education and activities for children and youth in
              underserved neighborhoods of Phnom Penh.
            </p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-on-surface-variant">
              <li>Food donation, English classes and computer classes</li>
              <li>Library activities and school trips</li>
              <li>Art and crafts, sport and recreation</li>
              <li>Basic health and hygiene</li>
              <li>Parent engagement, teaching and support</li>
            </ul>
          </div>
          <PhotoPrint
            src="/assets/images/yad-5.webp"
            alt="YAD community activities"
            ratio="aspect-[4/3]"
            sizes="(min-width:1024px) 50vw, 100vw"
            tilt="right"
          />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <PaperCard tone="butter" tilt="none">
            <h3 className="text-2xl font-semibold">Learning</h3>
            <p className="mt-3 leading-relaxed">Classes and activities for children and youth.</p>
          </PaperCard>
          <PaperCard tone="butter" tilt="none">
            <h3 className="text-2xl font-semibold">Wellbeing</h3>
            <p className="mt-3 leading-relaxed">Health, recreation and support for families.</p>
          </PaperCard>
        </div>
      </div>
    </section>
  );
}
