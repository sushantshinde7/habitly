
/**
 * Returns the current local date as YYYY-MM-DD.
 *
 * Avoids UTC conversion issues that can cause the
 * date to shift around midnight in different timezones.
 */
export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Returns a human-readable date for the application header.
 */
export function formatDisplayDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}
