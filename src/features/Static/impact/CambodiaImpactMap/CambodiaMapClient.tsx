"use client";

import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { PROVINCE_REPORTING } from "@/shared/constants/impact-updates";

export default function CambodiaMapClient({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (boundary: string) => void;
}) {
  return (
    <ComposableMap
      projection="geoMercator"
      projectionConfig={{ center: [104.9, 12.55], scale: 6100 }}
      width={680}
      height={490}
      style={{ width: "100%", height: "auto" }}
    >
      <Geographies geography="/assets/data/cambodia.topo.json">
        {({ geographies }) =>
          geographies.map((geo) => {
            const boundary = geo.properties.name;
            const province = PROVINCE_REPORTING.provinces.find(
              (item) => item.boundary === boundary,
            );
            const fill = province
              ? boundary === selected
                ? "var(--color-primary)"
                : "#81ad95"
              : "#e2e3d8";
            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                tabIndex={-1}
                aria-label={province?.name ?? boundary}
                fill={fill}
                stroke="var(--color-cream)"
                strokeWidth={1.3}
                onClick={province ? () => onSelect(boundary) : undefined}
                style={{
                  default: { outline: "none" },
                  hover: {
                    fill: province ? "var(--color-primary)" : fill,
                    cursor: province ? "pointer" : "default",
                  },
                  pressed: { fill },
                }}
              />
            );
          })
        }
      </Geographies>
    </ComposableMap>
  );
}
