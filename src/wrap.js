// Breaks one text into lines of a given width.
import { words } from "./text.js";

/** `text` as lines of at most `width` characters, broken only between words; a longer word gets its own line. */
export function wrap(text, width) {
  const lines = [];
  for (const word of words(text)) {
    const last = lines.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= width) {
      lines[lines.length - 1] = `${last} ${word}`;
    } else {
      lines.push(word);
    }
  }
  return lines;
}
