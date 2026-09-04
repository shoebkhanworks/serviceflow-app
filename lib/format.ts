export function money(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

export function hhmm(m: number): string {
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return String(h).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
}

export function durLabel(d: number): string {
  if (d >= 60) {
    const h = Math.floor(d / 60);
    const rem = d % 60;
    return rem ? `${h} h ${rem} min` : `${h} h`;
  }
  return `${d} min`;
}

export function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

const SCHEDULE_BASE_MONDAY = new Date(2026, 7, 17);

export function weekDates(offset: number): Date[] {
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(SCHEDULE_BASE_MONDAY);
    d.setDate(d.getDate() + offset * 7 + i);
    return d;
  });
}

export function weekRangeLabel(offset: number): string {
  const [first, last] = [weekDates(offset)[0], weekDates(offset)[5]];
  const month = (d: Date) => d.toLocaleString("en-US", { month: "short" });
  const year = first.getFullYear();
  return month(first) === month(last)
    ? `${first.getDate()} – ${last.getDate()} ${month(first)} ${year}`
    : `${first.getDate()} ${month(first)} – ${last.getDate()} ${month(last)} ${year}`;
}

export function dayTabLabel(d: Date): string {
  return `${d.toLocaleString("en-US", { weekday: "short" })} ${d.getDate()}`;
}

export function dateLabel(d: Date = new Date()): string {
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "short" });
  return `${day} ${month} ${d.getFullYear()}`;
}

export function dateTimeLabel(d: Date = new Date()): string {
  return `${dateLabel(d)}, ${hhmm(d.getHours() * 60 + d.getMinutes())}`;
}

export function dateLabelPlusDays(days: number, from: Date = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return dateLabel(d);
}
