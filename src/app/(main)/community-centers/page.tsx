import type { Metadata } from "next";
import Link from "next/link";
import { Mark, PageHero, PaperCard } from "@/shared/components/editorial";

export const metadata: Metadata = {
  title: "Community Centers",
  description:
    "Meet Ponlok Tompeang Center, where YAD dormitory residents teach math, English and computer skills and YAD supports community meals and learning materials.",
  alternates: { canonical: "/community-centers" },
};

export default function CommunityCentersPage() {
  return (
    <main>
      <PageHero
        kicker="Our Work"
        title={
          <>
            Community <Mark accent>Centers</Mark>
          </>
        }
        intro="YAD builds and supports learning centers in rural communities and underserved urban neighborhoods. Children can learn close to home with help from YAD’s dormitory residents."
      />
      <section
        aria-labelledby="ponlok-tompeang"
        className="mx-auto max-w-container-max px-margin-mobile py-section-gap md:px-margin-desktop"
      >
        <h2
          id="ponlok-tompeang"
          className="text-4xl font-bold tracking-tight text-primary md:text-5xl"
        >
          Ponlok Tompeang Center
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <PaperCard tone="forest">
            <h3 className="text-2xl font-semibold">Classes with YAD residents</h3>
            <p className="mt-4 leading-relaxed">
              YAD dormitory residents teach children at Ponlok Tompeang Center, helping them
              practice math, English and computer skills.
            </p>
            <Link
              href="/about/team/resident"
              className="mt-5 inline-block underline underline-offset-4"
            >
              Meet our residents
            </Link>
          </PaperCard>
          <PaperCard tone="butter">
            <h3 className="text-2xl font-semibold">Food and learning materials</h3>
            <p className="mt-4 leading-relaxed">
              YAD regularly provides food and supplies for lessons at the center. This support often
              arrives monthly.
            </p>
          </PaperCard>
          <PaperCard tone="sky">
            <h3 className="text-2xl font-semibold">Meals and community events</h3>
            <p className="mt-4 leading-relaxed">
              Children at the center take part in Porridge for Hope and other community events
              supported by YAD.
            </p>
            <Link
              href="/programs/porridge-nutrition"
              className="mt-5 inline-block underline underline-offset-4"
            >
              Explore the nutrition program
            </Link>
          </PaperCard>
        </div>
      </section>
    </main>
  );
}
