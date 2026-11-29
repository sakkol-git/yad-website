import { Kicker, Mark, Statement, PaperCard, PhotoPrint } from "@/shared/components/editorial";
export function DormitoryProgram() {
  return (
    <section id="programs-framework" className="overflow-x-clip bg-background py-24 lg:py-32">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Kicker>Dormitory & youth training</Kicker>
            <Statement>
              More than just <Mark accent>housing.</Mark>
            </Statement>
            <p className="mt-6 leading-relaxed text-on-surface-variant">
              Safe, affordable housing and academic resources help rural students pursue higher
              education in Phnom Penh. The program particularly supports young women and welcomes
              students of other genders.
            </p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-on-surface-variant">
              <li>Internet access, a computer lab and a library</li>
              <li>Leadership workshops, English and soft/life skills</li>
              <li>Community service and teaching experience</li>
              <li>Guest speakers and preparation for work</li>
            </ul>
          </div>
          <PhotoPrint
            src="/assets/images/yad-6.webp"
            alt="YAD community activities"
            ratio="aspect-[4/3]"
            sizes="(min-width:1024px) 50vw, 100vw"
            tilt="right"
          />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <PaperCard tone="forest" tilt="none">
            <h3 className="text-2xl font-semibold">Housing</h3>
            <p className="mt-3 leading-relaxed">A stable environment for university study.</p>
          </PaperCard>
          <PaperCard tone="forest" tilt="none">
            <h3 className="text-2xl font-semibold">Training</h3>
            <p className="mt-3 leading-relaxed">Leadership and life skills for personal growth.</p>
          </PaperCard>
        </div>
      </div>
    </section>
  );
}
