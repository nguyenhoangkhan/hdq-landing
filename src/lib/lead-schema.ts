import type { SolutionKey } from "@/content/services";

export const ALLOWED_SOLUTIONS: readonly SolutionKey[] = [
  "ERP",
  "DMS",
  "E.Commerce",
  "WMS",
  "Software",
  "Data",
  "Consulting",
  "RnD",
  "AI",
  "Other",
];

export const MAX_NOTE_LENGTH = 1000;
export const MIN_PHONE_DIGITS = 9;
export const MAX_PHONE_DIGITS = 15;

export function extractDigits(input: string): string {
  return input.replace(/\D/g, "");
}

export function isValidSolution(value: unknown): value is SolutionKey {
  return (
    typeof value === "string" &&
    (ALLOWED_SOLUTIONS as readonly string[]).includes(value)
  );
}
