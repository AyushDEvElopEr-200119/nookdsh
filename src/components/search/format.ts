import { format } from "date-fns";

export const fmtLong = (d: Date | null) => (d ? format(d, "EEE, dd MMM yyyy") : "");
export const toParam = (d: Date | null) => (d ? format(d, "yyyy-MM-dd") : undefined);
export function fromParam(s: unknown, fallback: Date | null): Date | null {
  if (typeof s !== "string") return fallback;
  const d = new Date(`${s}T00:00:00`);
  return Number.isNaN(d.getTime()) ? fallback : d;
}
