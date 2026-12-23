// Runs before the page is drawn, so dark mode never flashes light first.
(function () {
  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem("habitly_theme");
  } catch (error) {
    console.warn("Unable to read the saved theme.", error);
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  document.documentElement.dataset.theme =
    savedTheme || (prefersDark ? "dark" : "light");
})();