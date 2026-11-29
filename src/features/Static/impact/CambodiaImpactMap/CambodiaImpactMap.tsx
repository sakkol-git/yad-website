"use client";

import { Kicker, Statement } from "@/shared/components/editorial";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useInViewAnimation } from "@/shared/hooks/useInViewAnimation";
import { PROVINCE_REPORTING } from "@/shared/constants/impact-updates";

const MapCanvas = dynamic(() => import("./CambodiaMapClient"), { ssr: false });

export function CambodiaImpactMap() {
  const { provinces, period, isSample, source } = PROVINCE_REPORTING;
  const [selected, setSelected] = useState(provinces[0]?.boundary ?? "");
  const [ref, visible] = useInViewAnimation<HTMLDivElement>({ threshold: 0, rootMargin: "200px" });
  const province = provinces.find((entry) => entry.boundary === selected);
  if (!province) return null;

  return (
    <section aria-labelledby="province-impact-title" className="my-16">
      <Kicker>Where we work</Kicker>
      <Statement id="province-impact-title">Impact by province</Statement>
      <p className="mt-3 max-w-2xl text-on-surface-variant">
        {isSample ? "Sample data. Highlighted locations and figures illustrate the design. " : ""}
        Choose a highlighted area or select a province below to explore its activities.
      </p>
      <div className="relative mt-10 grid overflow-hidden rounded-md border border-outline-variant/40 bg-surface shadow-lg lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0 bg-cream p-4 sm:p-6">
          <div ref={ref} className="mx-auto aspect-[680/490] max-w-2xl" aria-hidden="true">
            {visible && <MapCanvas selected={selected} onSelect={setSelected} />}
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-on-surface-variant">
            <span>
              <i aria-hidden="true" className="mr-2 inline-block size-3 rounded-full bg-primary" />
              Selected
            </span>
            <span>
              <i
                aria-hidden="true"
                className="mr-2 inline-block size-3 rounded-full bg-[#81ad95]"
              />
              With figures
            </span>
            <span>
              <i
                aria-hidden="true"
                className="mr-2 inline-block size-3 rounded-full bg-[#e2e3d8]"
              />
              No figures shown
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-center bg-primary p-6 text-on-primary sm:p-10">
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Province or capital
            <select
              className="min-h-11 rounded-control bg-white px-3 text-on-surface"
              value={selected}
              onChange={(event) => setSelected(event.target.value)}
            >
              {provinces.map((item) => (
                <option value={item.boundary} key={item.boundary}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <div aria-live="polite" aria-atomic="true" className="mt-6 border-t border-white/30 pt-6">
            <h3 className="text-2xl font-semibold">{province.name}</h3>
            <p className="mt-3">
              <strong className="text-5xl tabular-nums">
                {province.children.toLocaleString("en-US")}
              </strong>{" "}
              children reached{isSample ? " (sample)" : ""}
            </p>
            <p className="mt-5 font-semibold">{province.activity}</p>
            <p className="mt-1 leading-relaxed">{province.detail}</p>
          </div>
          <p className="mt-6 text-sm">
            {period} · {source}
          </p>
        </div>
      </div>
    </section>
  );
}
