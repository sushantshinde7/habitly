import { getLocalDateKey } from "./date.js";
import { calculateStreak } from "./streak.js";

/** Returns the last `count` days as Date objects, oldest first. */
function getLastDays(count, today) {
  return Array.from(
    { length: count },
    (_, index) =>
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - (count - 1 - index)
      )
  );
}

function toPercent(part, whole) {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

/** Highest current streak across all habits. */
export function getBestStreak(habits) {
  return Math.max(
    0,
    ...habits.map((habit) => calculateStreak(habit.completedDates))
  );
}

/** Completion figures for each of the last 7 days and for the whole week. */
export function getWeeklyStats(habits, today = new Date()) {
  const days = getLastDays(7, today).map((date) => {
    const key = getLocalDateKey(date);
    const completed = habits.filter((habit) =>
      habit.completedDates.includes(key)
    ).length;

    return { date, completed, percent: toPercent(completed, habits.length) };
  });

  const totalCompleted = days.reduce((sum, day) => sum + day.completed, 0);

  return { days, rate: toPercent(totalCompleted, habits.length * days.length) };
}