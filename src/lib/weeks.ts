export interface Week {
  number: number;
  startDate: string;
  endDate: string;
  label: string;
}

export function generateWeeks(): Week[] {
  const weeks: Week[] = [];
  const start = new Date("2025-02-17");
  for (let i = 0; i < 10; i++) {
    const weekStart = new Date(start);
    weekStart.setDate(start.getDate() + i * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weeks.push({
      number: i + 1,
      startDate: weekStart.toISOString().split("T")[0],
      endDate: weekEnd.toISOString().split("T")[0],
      label: `${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
    });
  }
  return weeks;
}
