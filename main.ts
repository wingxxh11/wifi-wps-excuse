// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// One line, in the router's own voice. The mechanism is real:
// pressing the WPS button opens a pairing window of about two
// minutes, during which the router accepts a new device without
// a password. The excuse treats that window as a marriage.
// The line is 130 characters, inside the 200-character gate,
// and the punch word ("next apartment") lands last when spoken.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I dropped you because someone pressed my WPS button, and for two minutes I was legally married to a printer in the next apartment.";

function main(): void {
  // Sealed gate: UTF-8 text of 1 to 200 characters, one line.
  if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
    throw new Error(`excuse must be one line of 1-200 chars, got ${excuse.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
}

main();
