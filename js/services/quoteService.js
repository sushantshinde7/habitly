
const QUOTE_API_URL = "https://dummyjson.com/quotes/random";

export async function fetchRandomQuote() {
  const response = await fetch(QUOTE_API_URL, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Quote request failed: ${response.status}`);
  }

  const data = await response.json();

  if (
    typeof data.quote !== "string" ||
    !data.quote.trim() ||
    typeof data.author !== "string" ||
    !data.author.trim()
  ) {
    throw new Error("Invalid quote API response.");
  }

  return {
    quote: data.quote.trim(),
    author: data.author.trim(),
  };
}
