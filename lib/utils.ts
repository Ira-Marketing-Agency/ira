export { cn } from "cn";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

/** Converts ASCII digits in a string to Persian digits. */
export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/** Locale-aware digit formatting. */
export function localizeDigits(input: string | number, locale: "fa" | "en"): string {
  return locale === "fa" ? toPersianDigits(input) : String(input);
}
