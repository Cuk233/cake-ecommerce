import { format } from "date-fns";

export function formatThousandsIDR(
  amount: string | number | null | undefined
): string {
  if (amount === null || amount === undefined || amount === "") {
    return "0";
  }
  const numeric = typeof amount === "number" ? amount : Number.parseFloat(amount);
  if (!Number.isFinite(numeric)) {
    return "0";
  }
  const inThousands = Math.round(numeric / 1000);
  return new Intl.NumberFormat("id-ID").format(inThousands);
}

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+62")) {
    return `0${digits.slice(3)}`;
  }
  if (digits.startsWith("62")) {
    return `0${digits.slice(2)}`;
  }
  if (digits.startsWith("8")) {
    return `0${digits}`;
  }
  return digits;
}

export function formatDisplayDate(date: Date): string {
  return format(date, "MMMM do, yyyy");
}

export function formatApiDate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}
