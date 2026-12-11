
import { getLocalDateKey } from "./date.js";

export function getCurrentStreak(completedDates, today = new Date()) {
  if (!Array.isArray(completedDates)) {
    return 0;
  }

  const completionSet = new Set(completedDates);

  const currentDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  // If today is incomplete, allow yesterday's streak to remain active.
  if (!completionSet.has(getLocalDateKey(currentDate))) {
    currentDate.setDate(currentDate.getDate() - 1);
  }

  let streak = 0;

  while (completionSet.has(getLocalDateKey(currentDate))) {
    streak += 1;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  return streak;
}
