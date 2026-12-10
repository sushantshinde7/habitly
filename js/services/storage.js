
import { initialHabits } from "../data/habits.js";

const STORAGE_KEY = "habitly_habits_v1";

function isValidHabit(habit) {
  return (
    habit &&
    typeof habit.id === "string" &&
    typeof habit.name === "string" &&
    typeof habit.emoji === "string" &&
    Array.isArray(habit.completedDates) &&
    habit.completedDates.every(
      (date) =>
        typeof date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(date)
    )
  );
}

function getDefaultHabits() {
  return initialHabits.map((habit) => ({
    ...habit,
    completedDates: [...habit.completedDates],
  }));
}

export function loadHabits() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return getDefaultHabits();
    }

    const parsedData = JSON.parse(savedData);

    if (
      !Array.isArray(parsedData) ||
      !parsedData.every(isValidHabit)
    ) {
      throw new Error("Invalid saved habit data.");
    }

    return parsedData;
  } catch (error) {
    console.warn("Unable to load saved habits. Using defaults.", error);
    return getDefaultHabits();
  }
}

export function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.warn("Unable to save habits.", error);
    return false;
  }
}
