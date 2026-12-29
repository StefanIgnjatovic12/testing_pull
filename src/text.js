// Small helpers that shape one piece of text.
/** `text` with its first letter in upper case. */
export function capitalize(text) {
  if (text === "") return "";
  return text[0].toUpperCase() + text.slice(1);
}

/** `text` cut to at most `max` characters, ending in "..." when it was cut. */
export function truncate(text, max) {
  if (text.length <= max) return text;
  if (max <= 3) return text.slice(0, max);
  return text.slice(0, max - 3) + "...";
}

/** The words of `text`, split on any run of whitespace. */
export function words(text) {
  const trimmed = text.trim();
  return trimmed === "" ? [] : trimmed.split(/\s+/);
}

/** `text` with every run of whitespace made one space. */
export function squeeze(text) {
  return words(text).join(" ");
}
