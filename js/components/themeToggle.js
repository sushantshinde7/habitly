const THEME_KEY = "habitly_theme";
const root = document.documentElement;

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    console.warn("Unable to read the saved theme.", error);
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.warn("Unable to save the theme.", error);
  }
}

function applyTheme(theme, button) {
  const nextTheme = theme === "dark" ? "light" : "dark";

  root.dataset.theme = theme;
  button.textContent = theme === "dark" ? "☀" : "☾";
  button.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
  button.title = `Switch to ${nextTheme} mode`;
}

function fadeThemeChange() {
  root.classList.add("theme-transition");
  setTimeout(() => root.classList.remove("theme-transition"), 350);
}

export function initializeTheme() {
  const button = document.querySelector("#theme-toggle");

  applyTheme(root.dataset.theme, button);

  button.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";

    fadeThemeChange();
    applyTheme(theme, button);
    saveTheme(theme);
  });

  // Keep following the system until the visitor chooses a theme.
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {
      if (getSavedTheme()) return;

      fadeThemeChange();
      applyTheme(event.matches ? "dark" : "light", button);
    });
}