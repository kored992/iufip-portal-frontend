import type { ReregistrationWindow, WindowStatus } from "./types";

export function getWindowStatus(
  window: ReregistrationWindow,
  today = new Date().toISOString().slice(0, 10)
): WindowStatus {
  if (today < window.opensOn) return "UPCOMING";
  if (today > window.closesOn) return "CLOSED";
  return "OPEN";
}

export function formatDateOnly(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function formatDateTime(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
