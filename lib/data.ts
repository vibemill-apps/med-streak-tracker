export interface MedData {
  id: string;
  label: string;
  adherencePct: number;
  currentStreak: number;
  longestStreak: number;
  totalDoses: number;
  missedDoses: number;
  lastTaken: string;
  color: string;
  polygon: string;
  badge: string;
  badgeEmoji: string;
}

export interface BadgeDef {
  name: string;
  emoji: string;
  threshold: number;
}

export const badges: BadgeDef[] = [
  { name: "Starter Pill", emoji: "💊", threshold: 1 },
  { name: "Week Warrior", emoji: "🔥", threshold: 7 },
  { name: "Fortress", emoji: "🏰", threshold: 14 },
  { name: "Monthly Master", emoji: "👑", threshold: 30 },
  { name: "Quarterly Champ", emoji: "🏆", threshold: 90 },
];

export function getBadgeForStreak(streak: number): { name: string; emoji: string } {
  let best = badges[0];
  for (const b of badges) {
    if (streak >= b.threshold) best = b;
  }
  return { name: best.name, emoji: best.emoji };
}

export const medications: MedData[] = [
  {
    id: "adhd-am",
    label: "ADHD Meds (AM)",
    adherencePct: 87,
    currentStreak: 12,
    longestStreak: 34,
    totalDoses: 210,
    missedDoses: 30,
    lastTaken: "Today 8:15 AM",
    color: "#3b82f6",
    polygon: "M120,40 L200,30 L280,50 L270,130 L190,140 L110,120 Z",
    badge: "Fortress",
    badgeEmoji: "🏰",
  },
  {
    id: "diabetes-pm",
    label: "Metformin (PM)",
    adherencePct: 73,
    currentStreak: 5,
    longestStreak: 22,
    totalDoses: 180,
    missedDoses: 48,
    lastTaken: "Yesterday 9:00 PM",
    color: "#ef4444",
    polygon: "M320,50 L410,60 L400,150 L310,140 Z",
    badge: "Week Warrior",
    badgeEmoji: "🔥",
  },
  {
    id: "ssri-am",
    label: "SSRI (Morning)",
    adherencePct: 94,
    currentStreak: 28,
    longestStreak: 61,
    totalDoses: 240,
    missedDoses: 15,
    lastTaken: "Today 7:45 AM",
    color: "#10b981",
    polygon: "M160,170 L260,160 L270,260 L170,270 Z",
    badge: "Monthly Master",
    badgeEmoji: "👑",
  },
  {
    id: "pain-mgmt",
    label: "Pain Mgmt (As Needed)",
    adherencePct: 62,
    currentStreak: 3,
    longestStreak: 9,
    totalDoses: 95,
    missedDoses: 58,
    lastTaken: "2 days ago 2:30 PM",
    color: "#f59e0b",
    polygon: "M60,200 L150,190 L160,290 L70,300 Z",
    badge: "Starter Pill",
    badgeEmoji: "💊",
  },
  {
    id: "vitamin-d",
    label: "Vitamin D (Daily)",
    adherencePct: 91,
    currentStreak: 17,
    longestStreak: 45,
    totalDoses: 300,
    missedDoses: 27,
    lastTaken: "Today 6:30 AM",
    color: "#8b5cf6",
    polygon: "M430,170 L520,180 L510,280 L420,270 Z",
    badge: "Fortress",
    badgeEmoji: "🏰",
  },
  {
    id: "blood-pressure",
    label: "Lisinopril (AM)",
    adherencePct: 78,
    currentStreak: 9,
    longestStreak: 19,
    totalDoses: 160,
    missedDoses: 45,
    lastTaken: "Today 7:00 AM",
    color: "#ec4899",
    polygon: "M80,320 L180,310 L190,420 L90,430 Z",
    badge: "Week Warrior",
    badgeEmoji: "🔥",
  },
];
// idk
// hmm
// hmm
