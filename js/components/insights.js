import { getBestStreak, getWeeklyStats } from "../utils/stats.js";

const dayName = new Intl.DateTimeFormat("en-IN", { weekday: "short" });

// Remembered between renders, so only changed bars grow again.
let previousPercents = [];

function createChartColumn({ date, percent }, isToday, hasChanged) {
  const column = document.createElement("div");
  column.className = `chart-column${isToday ? " today" : ""}`;

  const value = document.createElement("span");
  value.textContent = `${percent}%`;

  const track = document.createElement("div");
  track.className = "chart-track";

  const bar = document.createElement("div");
  bar.className = `chart-bar${hasChanged ? " grow" : ""}`;
  bar.style.setProperty("--bar-height", `${percent}%`);
  track.append(bar);

  const label = document.createElement("span");
  label.textContent = dayName.format(date);

  column.append(value, track, label);
  return column;
}

/** Updates the best streak, weekly rate and 7-day chart. */
export function renderInsights(habits) {
  const { days, rate } = getWeeklyStats(habits);
  const bestStreak = getBestStreak(habits);
  const chart = document.querySelector("#weekly-chart");

  document.querySelector("#best-streak").textContent = bestStreak;
  document.querySelector("#week-rate").textContent = `${rate}%`;

  chart.replaceChildren(
    ...days.map((day, index) =>
      createChartColumn(
        day,
        index === days.length - 1,
        day.percent !== previousPercents[index]
      )
    )
  );
  previousPercents = days.map((day) => day.percent);

  chart.setAttribute(
    "aria-label",
    `Habits completed in the last 7 days: ${days
      .map((day) => `${dayName.format(day.date)} ${day.percent}%`)
      .join(", ")}`
  );
}