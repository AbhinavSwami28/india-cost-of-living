"use client";

import { useState } from "react";
import Link from "next/link";
import { calculateCostIndex, formatPrice, cities } from "@/lib/data";
import geo from "./indiaMapGeo.json";

// Pre-computed with the same projection react-simple-maps used (see scripts/gen-india-map.mjs).
const { paths: STATE_PATHS, markers: CITY_POINTS } = geo as unknown as {
  paths: string[];
  markers: Record<string, [number, number]>;
};

const MAP_CSS = `
.india-map-state{fill:#e8ede8;stroke:#bbb;stroke-width:0.4px;outline:none}
.dark .india-map-state{fill:#1a1a1a;stroke:#555}
.india-map-state:hover{fill:#fde68a}
`;

export default function IndiaMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const hoveredCity = hovered ? cities.find((c) => c.slug === hovered) : null;

  return (
    <div className="relative" onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }}>
      <svg viewBox="0 0 550 580" className="rsm-svg w-full h-auto max-w-lg mx-auto">
        <style>{MAP_CSS}</style>
        {STATE_PATHS.map((d, i) => (
          <path key={i} d={d} className="india-map-state" />
        ))}

        {cities.map((city) => {
          const coords = CITY_POINTS[city.slug];
          if (!coords) return null;
          const isHovered = hovered === city.slug;

          return (
            <g key={city.slug} transform={`translate(${coords[0]}, ${coords[1]})`}>
              <Link
                prefetch={false}
                href={`/cost-of-living/${city.slug}/prices`}
                aria-label={`View cost of living in ${city.name}`}
              >
                <g
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(city.slug)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Invisible larger hit area for easier clicking */}
                  <circle r={8} fill="transparent" />
                  <circle
                    r={isHovered ? 5 : 2.5}
                    fill={isHovered ? "#f97316" : "#ea580c"}
                    stroke="#fff"
                    strokeWidth={isHovered ? 1.5 : 0.8}
                    className="transition-all duration-150 pointer-events-none"
                  />
                </g>
              </Link>
            </g>
          );
        })}
      </svg>

      {hoveredCity && (() => {
        const index = calculateCostIndex(hoveredCity);
        const rent = hoveredCity.prices.find((p) => p.item === "1 BHK in City Centre");
        return (
          <div className="absolute z-20 bg-gray-900 text-white rounded-lg px-3 py-2 text-xs shadow-xl pointer-events-none"
            style={{ left: mousePos.x + 16, top: mousePos.y - 10 }}>
            <div className="font-bold text-sm">{hoveredCity.name}</div>
            <div className="text-gray-400">{hoveredCity.state}</div>
            <div className="mt-1.5 space-y-0.5">
              <div>COL Index: <strong className="text-orange-400">{index}</strong></div>
              {rent && <div>1BHK: <strong className="text-orange-400">{formatPrice(rent.price)}/mo</strong></div>}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
