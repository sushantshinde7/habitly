
import { fetchRandomQuote } from "../services/quoteService.js";

export async function initializeQuote() {
  const quoteElement = document.querySelector("#daily-quote");
  const authorElement = document.querySelector("#daily-quote-author");
  const statusElement = document.querySelector("#quote-status");

  if (!quoteElement || !authorElement || !statusElement) {
    console.warn("Daily quote elements were not found.");
    return;
  }

  statusElement.textContent = "Loading today's motivation...";

  try {
    const { quote, author } = await fetchRandomQuote();

    quoteElement.textContent = `"${quote}"`;
    authorElement.textContent = `— ${author}`;

    statusElement.textContent = "";
  } catch (error) {
    console.warn(
      "Unable to load daily quote. Showing the fallback quote.",
      error
    );

    // Keep the original fallback quote and author.
    statusElement.textContent =
      "Unable to load a new quote. Showing your daily reminder instead.";
  }
}
