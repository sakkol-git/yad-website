"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RevealOnScroll } from "@/shared/components/animations/RevealOnScroll";
import { StaggerGroup } from "@/shared/components/animations/StaggerGroup";
import { Mark, PaperCard, Statement } from "@/shared/components/editorial";
import type { PartnerItem } from "@/features/Entities/partners/types/partner.types";
import { CATEGORIES } from "@/shared/constants/partners";

interface PartnerGridProps {
  partners: PartnerItem[];
}

export function PartnerGrid({ partners }: PartnerGridProps) {
  const [activeCategory, setActiveCategory] = useState("All Partners");
  const filteredPartners = partners.filter(
    (partner) => activeCategory === "All Partners" || partner.category === activeCategory,
  );

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="container mx-auto max-w-container-max px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-10 max-w-3xl">
          <Statement className="text-primary">
            Global Network, <Mark>Local Impact.</Mark>
          </Statement>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-on-surface-variant">
            Our network spans international NGOs, local grassroots organizations, and corporate
            partners committed to youth advancement.
          </p>
        </RevealOnScroll>

        <div className="mb-14 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-md border px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background ${
                activeCategory === cat
                  ? "border-primary bg-primary text-on-primary shadow-md"
                  : "border-outline-variant/40 bg-surface text-on-surface-variant hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <StaggerGroup
          y={28}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {filteredPartners.map((partner, index) => (
            <PaperCard
              key={partner.id}
              tone={partner.featured ? "butter" : index % 3 === 2 ? "sky" : "paper"}
              tape={partner.featured}
              className={partner.featured ? "min-w-0 lg:col-span-2" : "min-w-0"}
            >
              <Link
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full min-h-40 flex-col items-center justify-center gap-6 rounded-sm text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                {partner.logoUrl ? (
                  <div className="relative h-24 w-full rounded-sm bg-white">
                    <Image
                      src={partner.logoUrl}
                      alt={`${partner.name} logo`}
                      fill
                      className="object-contain p-3 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                      sizes={
                        partner.featured
                          ? "(min-width: 1024px) 50vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                          : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                      }
                    />
                  </div>
                ) : (
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-5xl text-primary"
                  >
                    {partner.icon}
                  </span>
                )}
                <span className="w-full break-words text-lg font-semibold leading-snug">
                  {partner.name}
                </span>
              </Link>
            </PaperCard>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
