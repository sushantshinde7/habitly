import { calculateStreak } from "../utils/streak.js";
import { getLocalDateKey } from "../utils/date.js";

// Remembered between renders, so only real changes are animated.
const previousStreaks = new Map();
let previousCardIds = new Set();

/**
 * Creates a habit card element.
 */
function createHabitCard(habit, today, justCompletedId) {
  const isCompleted = habit.completedDates.includes(today);

  const card = document.createElement("article");
  card.className = `habit-card${isCompleted ? " completed" : ""}`;
  card.dataset.habitId = habit.id;
  card.classList.toggle("fade-in", !previousCardIds.has(habit.id));

  const cardTop = document.createElement("div");
  cardTop.className = "habit-card-top";

  const emoji = document.createElement("span");
  emoji.className = "habit-emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = habit.emoji;

  const status = document.createElement("span");
  status.className = `habit-status${isCompleted ? "" : " pending"}`;
  status.textContent = isCompleted ? "Completed" : "Pending";

  cardTop.append(emoji, status);

  const title = document.createElement("h3");
  title.textContent = habit.name;

  const currentStreak = calculateStreak(habit.completedDates);

  const hasCompletedBefore = habit.completedDates.some(
    (completionDate) => completionDate <= today
  );

  const streak = document.createElement("p");
  streak.className = "habit-streak";

  streak.textContent =
    currentStreak > 0
      ? `🔥 ${currentStreak} ${currentStreak === 1 ? "day" : "days"} streak`
      : hasCompletedBefore
        ? "🌱 Build a new streak"
        : "🔥 Start your streak";

  const previousStreak = previousStreaks.get(habit.id);
  streak.classList.toggle(
    "bump",
    previousStreak !== undefined && previousStreak !== currentStreak
  );
  previousStreaks.set(habit.id, currentStreak);

  const completionButton = document.createElement("button");
  completionButton.type = "button";
  completionButton.className = "complete-button";
  completionButton.classList.toggle("pop", habit.id === justCompletedId);
  completionButton.dataset.action = "toggle-completion";
  completionButton.setAttribute("aria-pressed", String(isCompleted));

  completionButton.textContent = isCompleted ? "✓ Completed" : "✓ Complete";

  completionButton.setAttribute(
    "aria-label",
    `${isCompleted ? "Completed" : "Complete"}: ${habit.name}`
  );

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.dataset.action = "delete-habit";
  deleteButton.setAttribute("aria-label", `Delete habit: ${habit.name}`);
  deleteButton.textContent = "Delete";

  const actions = document.createElement("div");
  actions.className = "habit-card-actions";
  actions.append(completionButton, deleteButton);

  card.append(cardTop, title, streak, actions);

  return card;
}

/**
 * Filters habits according to their completion status.
 */
export function filterHabits(habits, filter, today = getLocalDateKey()) {
  switch (filter) {
    case "completed":
      return habits.filter((habit) => habit.completedDates.includes(today));

    case "pending":
      return habits.filter((habit) => !habit.completedDates.includes(today));

    default:
      return habits;
  }
}

/**
 * Renders the supplied habits into the habit grid.
 */
export function renderHabits({
  container,
  emptyState,
  emptyTitle,
  emptyMessage,
  habits,
  filter,
  today = getLocalDateKey(),
  justCompletedId,
}) {
  const visibleHabits = filterHabits(habits, filter, today);

  const fragment = document.createDocumentFragment();

  visibleHabits.forEach((habit) => {
    fragment.append(createHabitCard(habit, today, justCompletedId));
  });

  container.replaceChildren(fragment);
  previousCardIds = new Set(visibleHabits.map((habit) => habit.id));

  const isEmpty = visibleHabits.length === 0;

  emptyState.hidden = !isEmpty;

  if (isEmpty) {
    const noHabitsExist = habits.length === 0;

    emptyTitle.textContent = noHabitsExist
      ? "No habits yet"
      : "No matching habits";

    emptyMessage.textContent = noHabitsExist
      ? "Start small. Create your first habit and build a better routine."
      : filter === "completed"
        ? "You haven't completed any habits today. Keep going!"
        : "Great job! You've completed all your habits for today.";
  }
}