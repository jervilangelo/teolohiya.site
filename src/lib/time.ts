const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-PH", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" });
}

export function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const s = (Date.now() - then) / 1000;
  let out: string;
  if (s < 60) return "Just now";
  if (s < 3600) out = rtf.format(-Math.floor(s / 60), "minute");
  else if (s < 86400) out = rtf.format(-Math.floor(s / 3600), "hour");
  else if (s < 30 * 86400) out = rtf.format(-Math.floor(s / 86400), "day");
  else return formatDate(iso);
  return out.charAt(0).toUpperCase() + out.slice(1);
}