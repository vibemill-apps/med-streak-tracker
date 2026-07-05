"use client";

import React, { useState } from "react";
import { medications, badges } from "@/lib/data";
import type { MedData } from "@/lib/data";
import MapRegion from "@/lib/components/MapRegion";
import SidePanel from "@/lib/components/SidePanel";

export default function HomePage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectedMed = medications.find((m) => m.id === selectedId) ?? null;

  return (
    <main className="flex flex-col h-screen w-full">
      {/* minimal header */}
      <header className="flex items-center justify-between px-2 py-2 border-b border-gray-200 bg-white">
        <h1 className="text-lg font-bold text-gray-800">💊 MedStreak</h1>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded bg-blue-500" /> Adherence
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded bg-green-500" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded bg-red-500" /> Low
          </span>
          <span className="flex items-center gap-1">
            🔥 Streak badges
          </span>
        </div>
      </header>

      {/* map + side panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* MAP — SVG dominant */}
        <div className="flex-1 relative bg-gray-50">
          <svg
            viewBox="0 0 600 450"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* abstract background water */}
            <rect x="0" y="0" width="600" height="450" fill="#f1f5f9" rx="4" />
            {/* decorative grid lines */}
            {Array.from({ length: 12 }, (_, i) => (
              <line
                key={`h${i}`}
                x1={0}
                y1={i * 38}
                x2={600}
                y2={i * 38}
                stroke="#e2e8f0"
                strokeWidth={0.5}
              />
            ))}
            {Array.from({ length: 16 }, (_, i) => (
              <line
                key={`v${i}`}
                x1={i * 40}
                y1={0}
                x2={i * 40}
                y2={450}
                stroke="#e2e8f0"
                strokeWidth={0.5}
              />
            ))}
            {/* region labels */}
            {medications.map((med) => (
              <text
                key={`label-${med.id}`}
                x={(() => {
                  const parts = med.polygon.match(/M([\d\.]+),([\d\.]+)/);
                  return parts ? parseFloat(parts[1]) + 35 : 0;
                })()}
                y={(() => {
                  const parts = med.polygon.match(/M([\d\.]+),([\d\.]+)/);
                  return parts ? parseFloat(parts[2]) + 10 : 0;
                })()}
                fill={med.color}
                fontSize="11"
                fontWeight="500"
                className="pointer-events-none"
              >
                {med.label.split(" (")[0]}
              </text>
            ))}
            {/* map regions */}
            {medications.map((med) => (
              <MapRegion
                key={med.id}
                med={med}
                isSelected={selectedId === med.id}
                isHovered={hoveredId === med.id}
                onSelect={setSelectedId}
                onHover={setHoveredId}
              />
            ))}
          </svg>
          {/* filter legend overlay */}
          <div className="absolute bottom-2 left-2 flex gap-1">
            {badges.map((b) => (
              <span
                key={b.name}
                className="text-xs bg-white rounded px-1.5 py-0.5 shadow-sm border border-gray-200 cursor-default"
                title={`${b.threshold}+ day streak`}
              >
                {b.emoji} {b.threshold}d
              </span>
            ))}
          </div>
        </div>

        {/* side panel */}
        <div className="w-[30%] min-w-[260px] border-l border-gray-200 bg-white overflow-y-auto">
          <SidePanel med={selectedMed} />
        </div>
      </div>
    </main>
  );
}
