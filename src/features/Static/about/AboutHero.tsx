import Image from "next/image";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { TextReveal } from "@/shared/components/animations/TextReveal";
import heroImg from "../../../../public/assets/images/yad-4.webp";

export function AboutHero() {
  return (
    <section className="relative w-full bg-background pt-36 pb-16 lg:pt-48 lg:pb-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-container-max">
        {/* Editorial Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Typographic Focus (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col z-10">
            <RevealOnScroll delay={0.1}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-6 h-[1px] bg-primary" />
                <span className="uppercase tracking-[0.2em] text-xs font-bold text-primary">
                  Who We Are
                </span>
              </div>
            </RevealOnScroll>

            {/* Massive, Tension-filled Headline */}
            <TextReveal
              as="h1"
              text="Youth Advancement for development"
              className="text-[3rem] md:text-[4rem] lg:text-[5rem] text-primary tracking-tighter leading-[1.0] mb-6"
              delay={0.2}
            />

            {/* Subtext */}
            <RevealOnScroll delay={0.3}>
              <p className="text-base md:text-lg text-on-surface-variant font-light leading-relaxed max-w-sm mb-10">
                Previously known as the Attitude Centre for Education (ACE), YAD is an independent
                Cambodian NGO dedicated to nurturing the next generation of leaders. We provide
                education, housing, training, and work experience to disadvantaged youth.
              </p>
            </RevealOnScroll>
          </div>

          {/* Right Column: Un-obscured Cinematic Image (7 Columns) */}
          <div className="lg:col-span-7 relative h-[50vh] lg:h-[60vh] max-h-[600px] min-h-[400px] w-full mt-10 lg:mt-0">
            <RevealOnScroll
              delay={0.3}
              className="w-full h-full relative rounded-2xl overflow-hidden shadow-ambient border border-outline-variant/20"
            >
              <Image
                src={heroImg}
                alt="Cambodian youth engaging in educational activities"
                fill
                placeholder="blur"
                className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
