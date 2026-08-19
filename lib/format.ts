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
