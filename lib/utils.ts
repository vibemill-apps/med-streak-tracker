export function formatPct(n: number): string {
  return n.toFixed(0) + "%";
}

export function daysSince(dateStr: string): string {
  const lower = dateStr.toLowerCase();
  if (lower.includes("today")) return "Today";
  if (lower.includes("yesterday")) return "Yesterday";
  return dateStr;
}
