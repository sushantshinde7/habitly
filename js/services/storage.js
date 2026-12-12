
import { initialHabits } from "../data/habits.js";

const STORAGE_KEY = "habitly_habits_v1";

// --------------------------------------------------
// DATE VALIDATION
// --------------------------------------------------

function isValidDateKey(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);

  const isLeapYear =
    year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return (
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= daysInMonth[month - 1]
  );
}

// --------------------------------------------------
// HABIT VALIDATION
// --------------------------------------------------

function isValidHabit(habit) {
  return (
    habit &&
    typeof habit.id === "string" &&
    typeof habit.name === "string" &&
    typeof habit.emoji === "string" &&
    Array.isArray(habit.completedDates) &&
    habit.completedDates.every(isValidDateKey)
  );
}

// --------------------------------------------------
// DEFAULT HABITS
// --------------------------------------------------

function getDefaultHabits() {
  return initialHabits.map((habit) => ({
    ...habit,
    completedDates: [...habit.completedDates],
  }));
}

// --------------------------------------------------
// LOAD HABITS
// --------------------------------------------------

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

// --------------------------------------------------
// SAVE HABITS
// --------------------------------------------------

export function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.warn("Unable to save habits.", error);
    return false;
  }
}
