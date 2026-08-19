export type JobStatus =
  | "unassigned"
  | "scheduled"
  | "progress"
  | "complete"
  | "invoiced"
  | "overdue";

export type Priority = "Normal" | "High" | "Urgent";

export type Role = "Admin" | "Dispatcher" | "Technician";

export type Screen =
  | "dashboard"
  | "schedule"
  | "customers"
  | "customerDetail"
  | "invoices"
  | "invoiceDetail"
  | "team"
  | "settings"
  | "mobile"
  | "profile";

export type BoardView = "day" | "week";

export interface Job {
  id: string;
  cust: string;
  svc: string;
  tech: string | null;
  day: number;
  start: number | null;
  dur: number;
  status: JobStatus;
  prio: Priority;
  addr: string;
  phone: string;
  desc: string;
  want?: string;
  signed: boolean;
}

export interface Technician {
  id: string;
  name: string;
  role: string;
  initials: string;
  phone: string;
  skills: string[];
  week: string;
  active: boolean;
  roleTag: "Technician";
}

export interface StaffMember {
  id: string;
  name: string;
  role: "Admin" | "Dispatcher";
  initials: string;
  phone: string;
  skills: string[];
  week: string;
  active: boolean;
}

export interface Tenant {
  name: string;
  plan: string;
  initials: string;
  address: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  addr: string;
  jobs: number;
  last: string;
  status: "Active" | "On hold" | "Overdue";
  since: string;
  due: number;
}

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";

export interface Invoice {
  no: string;
  cust: string;
  job: string;
  amount: number;
  issued: string;
  due: string;
  status: InvoiceStatus;
  svc: string;
  tech: string;
  jobDate: string;
}

export interface InvoiceItem {
  name: string;
  kind: string;
  qty: string;
  rate: string;
  amount: string;
}

export interface ServiceType {
  name: string;
  meta: string;
  color: string;
}
