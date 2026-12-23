import { getLocalDateKey, formatDisplayDate } from "./utils/date.js";
import { renderHabits } from "./components/habitRenderer.js";
import { loadHabits, saveHabits } from "./services/storage.js";
import { initializeQuote } from "./components/quote.js";
import { renderInsights } from "./components/insights.js";
import { initializeTheme } from "./components/themeToggle.js";

// --------------------------------------------------
// DOM ELEMENTS
// --------------------------------------------------

const elements = {
  currentDate: document.querySelector("#current-date"),

  habitForm: document.querySelector("#habit-form"),
  habitInput: document.querySelector("#habit-name"),
  habitFeedback: document.querySelector("#habit-feedback"),

  emojiOptions: document.querySelector(".emoji-options"),

  habitGrid: document.querySelector("#habit-grid"),
  emptyState: document.querySelector("#empty-state"),
  emptyTitle: document.querySelector("#empty-state-title"),
  emptyMessage: document.querySelector("#empty-state-message"),

  completedCount: document.querySelector("#completed-count"),
  totalCount: document.querySelector("#total-count"),

  allCount: document.querySelector("#all-count"),
  doneFilterCount: document.querySelector("#done-filter-count"),
  pendingCount: document.querySelector("#pending-count"),

  habitFilters: document.querySelector(".habit-filters"),
};

// --------------------------------------------------
// APPLICATION STATE
// --------------------------------------------------

let habits = [];

let selectedEmoji = "📚";
let activeFilter = "all";

// --------------------------------------------------
// INITIALIZATION
// --------------------------------------------------

function initializeApp() {
  habits = loadHabits();

  elements.currentDate.textContent = formatDisplayDate();

  initializeTheme();
  bindEventListeners();
  updateUI();

  initializeQuote();
}

// --------------------------------------------------
// EVENT LISTENERS
// --------------------------------------------------

function bindEventListeners() {
  elements.habitForm.addEventListener("submit", handleAddHabit);

  elements.emojiOptions.addEventListener(
    "click",
    handleEmojiSelection
  );

  elements.habitGrid.addEventListener(
    "click",
    handleHabitAction
  );

  elements.habitFilters.addEventListener(
    "click",
    handleFilterSelection
  );

  elements.habitInput.addEventListener("input", clearFeedback);
}

// --------------------------------------------------
// HABIT CREATION
// --------------------------------------------------

function handleAddHabit(event) {
  event.preventDefault();

  const name = elements.habitInput.value.trim();

  if (!name) {
    showFeedback("Please enter a habit name.", "error");
    elements.habitInput.focus();
    return;
  }

  const duplicateExists = habits.some(
    (habit) => habit.name.toLowerCase() === name.toLowerCase()
  );

  if (duplicateExists) {
    showFeedback("This habit already exists.", "error");
    elements.habitInput.focus();
    return;
  }

  const newHabit = {
    id: createHabitId(),
    name,
    emoji: selectedEmoji,
    completedDates: [],
  };

  habits.push(newHabit);
  const saved = persistHabits();

  elements.habitInput.value = "";
  resetEmojiSelection();

  if (saved) {
    showFeedback(
      activeFilter === "completed"
        ? "Habit added! You'll find it under Pending."
        : "Your new habit has been added!",
      "success"
    );
  }

  updateUI();
  elements.habitInput.focus();
}

// --------------------------------------------------
// UNIQUE HABIT ID
// --------------------------------------------------

function createHabitId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `habit-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// --------------------------------------------------
// EMOJI SELECTION
// --------------------------------------------------

function handleEmojiSelection(event) {
  const button = event.target.closest("[data-emoji]");

  if (!button) return;

  selectedEmoji = button.dataset.emoji;

  elements.emojiOptions
    .querySelectorAll("[data-emoji]")
    .forEach((option) => {
      const isSelected = option === button;

      option.classList.toggle("selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });
}

function resetEmojiSelection() {
  selectedEmoji = "📚";

  elements.emojiOptions
    .querySelectorAll("[data-emoji]")
    .forEach((option) => {
      const isSelected = option.dataset.emoji === selectedEmoji;

      option.classList.toggle("selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });
}

// --------------------------------------------------
// HABIT ACTIONS
// --------------------------------------------------

function handleHabitAction(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const card = button.closest("[data-habit-id]");

  if (!card) return;

  const habitId = card.dataset.habitId;

  switch (button.dataset.action) {
    case "toggle-completion":
      toggleHabitCompletion(habitId);
      break;

    case "delete-habit":
      deleteHabit(habitId);
      break;
  }
}

// --------------------------------------------------
// COMPLETE / UNDO HABIT
// --------------------------------------------------

function toggleHabitCompletion(habitId) {
  const habit = findHabit(habitId);

  if (!habit) return;

  const today = getLocalDateKey();

  const completionIndex = habit.completedDates.indexOf(today);
  const isCompleting = completionIndex === -1;

  if (isCompleting) {
    habit.completedDates.push(today);
  } else {
    habit.completedDates.splice(completionIndex, 1);
  }

  updateUI(isCompleting ? habitId : undefined);
  restoreCardFocus(habitId);
  persistHabits();
}

// --------------------------------------------------
// DELETE HABIT
// --------------------------------------------------

function deleteHabit(habitId) {
  const habit = findHabit(habitId);

  if (!habit) return;

  const confirmed = window.confirm(
    `Are you sure you want to delete "${habit.name}"?`
  );

  if (!confirmed) return;

  habits = habits.filter((item) => item.id !== habitId);

  updateUI();
  focusActiveFilter();
  persistHabits();
}

// --------------------------------------------------
// KEYBOARD FOCUS
// --------------------------------------------------

// Cards are rebuilt on every change, so focus has to be put back.
function restoreCardFocus(habitId) {
  const button = elements.habitGrid.querySelector(
    `[data-habit-id="${CSS.escape(habitId)}"] .complete-button`
  );

  if (button) {
    button.focus();
  } else {
    focusActiveFilter();
  }
}

function focusActiveFilter() {
  elements.habitFilters.querySelector(".active").focus();
}

// --------------------------------------------------
// HABIT LOOKUP
// --------------------------------------------------

function findHabit(habitId) {
  return habits.find((habit) => habit.id === habitId);
}

// --------------------------------------------------
// FILTER SELECTION
// --------------------------------------------------

function handleFilterSelection(event) {
  const button = event.target.closest("[data-filter]");

  if (!button) return;

  activeFilter = button.dataset.filter;

  updateFilterButtons();
  updateUI();
}

function updateFilterButtons() {
  elements.habitFilters
    .querySelectorAll("[data-filter]")
    .forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
}

// --------------------------------------------------
// FORM FEEDBACK
// --------------------------------------------------

function showFeedback(message, type) {
  elements.habitFeedback.textContent = message;
  elements.habitFeedback.dataset.type = type;
}

function clearFeedback() {
  elements.habitFeedback.textContent = "";
  delete elements.habitFeedback.dataset.type;
}

// --------------------------------------------------
// HABIT PERSISTENCE
// --------------------------------------------------

function persistHabits() {
  const saved = saveHabits(habits);

  if (!saved) {
    showFeedback(
      "Changes couldn't be saved. They may be lost after refreshing.",
      "error"
    );
  }

  return saved;
}

// --------------------------------------------------
// STATISTICS
// --------------------------------------------------

function updateStatistics() {
  const today = getLocalDateKey();

  const total = habits.length;

  const completed = habits.filter((habit) =>
    habit.completedDates.includes(today)
  ).length;

  const pending = total - completed;

  elements.completedCount.textContent = completed;

  // Keep the total inside the existing stat markup.
  elements.totalCount.textContent = `/${total}`;

  elements.allCount.textContent = total;
  elements.doneFilterCount.textContent = completed;
  elements.pendingCount.textContent = pending;
}

// --------------------------------------------------
// UI RENDERING
// --------------------------------------------------

function updateUI(justCompletedId) {
  const today = getLocalDateKey();

  renderHabits({
    container: elements.habitGrid,
    emptyState: elements.emptyState,
    emptyTitle: elements.emptyTitle,
    emptyMessage: elements.emptyMessage,
    habits,
    filter: activeFilter,
    today,
    justCompletedId,
  });

  updateStatistics();
  renderInsights(habits);
}

// --------------------------------------------------
// START APPLICATION
// --------------------------------------------------

initializeApp();