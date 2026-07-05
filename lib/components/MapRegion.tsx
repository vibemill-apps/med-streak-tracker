"use client";

import React from "react";
import type { MedData } from "@/lib/data";

interface MapRegionProps {
  med: MedData;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export default function MapRegion({
  med,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: MapRegionProps) {
  const opacity = isSelected ? 1 : isHovered ? 0.85 : 0.6;
  const strokeWidth = isSelected ? 3 : 1.5;
  const strokeColor = isSelected ? "#1e293b" : med.color;

  return (
    <path
      d={med.polygon}
      fill={med.color}
      fillOpacity={opacity}
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className="cursor-pointer transition-all duration-150"
      onClick={() => onSelect(med.id)}
      onMouseEnter={() => onHover(med.id)}
      onMouseLeave={() => onHover(null)}
    />
  );
}
