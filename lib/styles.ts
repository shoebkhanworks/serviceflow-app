import type { CSSProperties } from "react";
import { ACCENT, STATUS } from "./data";
import type { JobStatus, Priority } from "./types";

export function badgeStyle(status: JobStatus): CSSProperties {
  const s = STATUS[status] ?? STATUS.unassigned;
  return {
    display: "inline-flex",
    alignItems: "center",
    background: s.bg,
    color: s.fg,
    fontSize: "11px",
    fontWeight: 600,
    padding: "2px 8px",
    borderRadius: "20px",
    whiteSpace: "nowrap",
  };
}

export function prioStyle(p: Priority): CSSProperties {
  const s = p === "Urgent" ? STATUS.overdue : p === "High" ? STATUS.progress : STATUS.unassigned;
  return {
    display: "inline-flex",
    background: s.bg,
    color: s.fg,
    fontSize: "10.5px",
    fontWeight: 600,
    padding: "1px 7px",
    borderRadius: "20px",
  };
}

export function switchStyle(on: boolean, accent: string = ACCENT): CSSProperties {
  return {
    width: "32px",
    height: "18px",
    borderRadius: "20px",
    background: on ? accent : "#dcdbd7",
    padding: "2px",
    display: "flex",
    justifyContent: on ? "flex-end" : "flex-start",
    cursor: "pointer",
    flex: "0 0 32px",
    transition: "background .15s",
  };
}

export const knobStyle: CSSProperties = {
  width: "14px",
  height: "14px",
  borderRadius: "50%",
  background: "#fff",
};

export function statusOfCustomer(status: string): JobStatus {
  const map: Record<string, JobStatus> = { Active: "complete", "On hold": "unassigned", Overdue: "overdue" };
  return map[status] ?? "unassigned";
}

export function statusOfInvoice(status: string): JobStatus {
  const map: Record<string, JobStatus> = { draft: "unassigned", sent: "scheduled", paid: "complete", overdue: "overdue" };
  return map[status] ?? "unassigned";
}
