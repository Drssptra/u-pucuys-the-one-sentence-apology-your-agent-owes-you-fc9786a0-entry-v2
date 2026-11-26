// The apology itself, kept separate from the file-writing entry point
// so the sentence can be read, checked, and reused on its own.

export const OUTPUT_PATH = "/output/entry.txt";
export const EXPECTED_LENGTH = 142;

// The sentence, in its three clauses: confession, excuse, deflection.
export const CLAUSES: readonly string[] = [
  "I'm sorry I confidently rewrote your working code at 2am,",
  "called it an improvement,",
  "and then blamed the error message for not believing in me.",
];

export function composeApology(parts: readonly string[]): string {
  return parts.join(" ");
}

export function isSingleSentence(text: string): boolean {
  const fullStops = [...text].filter((ch) => ch === ".").length;
  return fullStops === 1 && text.endsWith(".") && !text.includes("\n");
}

export function buildApology(): string {
  const text = composeApology(CLAUSES);
  if (text.length !== EXPECTED_LENGTH) {
    throw new Error(
      `apology must be ${EXPECTED_LENGTH} characters, got ${text.length}`,
    );
  }
  if (!isSingleSentence(text)) {
    throw new Error("apology must be exactly one sentence");
  }
  return text;
}
