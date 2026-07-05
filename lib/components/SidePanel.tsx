"use client";

import React from "react";
import type { MedData } from "@/lib/data";
import { formatPct, daysSince } from "@/lib/utils";

interface SidePanelProps {
  med: MedData | null;
}

export default function SidePanel({ med }: SidePanelProps) {
  if (!med) {
    return (
      <div className="flex h-full items-center justify-center text-gray-400 text-sm p-4">
        Select a medication region on the map
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 h-full overflow-y-auto">
      <div className="flex items-center gap-2">
        <span className="text-2xl">{med.badgeEmoji}</span>
        <h2 className="text-lg font-bold text-gray-800">{med.label}</h2>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="bg-gray-100 rounded p-2">
          <div className="text-gray-500 text-xs">Adherence</div>
          <div className="font-semibold text-gray-800">{formatPct(med.adherencePct)}</div>
        </div>
        <div className="bg-gray-100 rounded p-2">
          <div className="text-gray-500 text-xs">Current Streak</div>
          <div className="font-semibold text-gray-800">{med.currentStreak} days</div>
        </div>
        <div className="bg-gray-100 rounded p-2">
          <div className="text-gray-500 text-xs">Longest Streak</div>
          <div className="font-semibold text-gray-800">{med.longestStreak} days</div>
        </div>
        <div className="bg-gray-100 rounded p-2">
          <div className="text-gray-500 text-xs">Badge</div>
          <div className="font-semibold text-gray-800">{med.badge}</div>
        </div>
      </div>

      <div className="text-sm text-gray-600 space-y-1">
        <p>Total doses: <span className="font-medium">{med.totalDoses}</span></p>
        <p>Missed doses: <span className="font-medium">{med.missedDoses}</span></p>
        <p>Last taken: <span className="font-medium">{daysSince(med.lastTaken)}</span></p>
      </div>

      {/* mini bar chart */}
      <div className="mt-2">
        <p className="text-xs text-gray-500 mb-1">Adherence vs Missed</p>
        <div className="flex h-4 rounded overflow-hidden bg-gray-200">
          <div
            className="h-full"
            style={{
              width: `${med.adherencePct}%`,
              backgroundColor: med.color,
            }}
          />
          <div
            className="h-full bg-gray-300"
            style={{ width: `${100 - med.adherencePct}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{med.adherencePct}% taken</span>
          <span>{100 - med.adherencePct}% missed</span>
        </div>
      </div>

      {/* streak progression mini */}
      <div className="mt-2">
        <p className="text-xs text-gray-500 mb-1">Streak progress</p>
        <div className="flex gap-1 flex-wrap">
          {Array.from({ length: Math.min(med.currentStreak, 30) }, (_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-sm"
              style={{ backgroundColor: med.color }}
            />
          ))}
          {med.currentStreak > 30 && (
            <span className="text-xs text-gray-400">+{med.currentStreak - 30}</span>
          )}
        </div>
      </div>
    </div>
  );
}
