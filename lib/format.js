export function fmt(iso, tz) {
  try {
    return new Intl.DateTimeFormat("en", { dateStyle: "full", timeStyle: "short", timeZone: tz || "UTC" }).format(new Date(iso));
  } catch {
    return new Date(iso).toUTCString();
  }
}
