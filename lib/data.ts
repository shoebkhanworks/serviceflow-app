import type {
  Customer,
  Invoice,
  InvoiceItem,
  Job,
  ServiceType,
  StaffMember,
  Technician,
  Tenant,
} from "./types";

export const ACCENT = "#1a56a8";

export const STATUS = {
  unassigned: { label: "Unassigned", fg: "#5c5b57", bg: "#f0efec", dot: "#8a8983", tint: "#fbfbfa", line: "#c3c2bd" },
  scheduled: { label: "Scheduled", fg: "#17457f", bg: "#e8effa", dot: "#1a56a8", tint: "#f3f7fd", line: "#1a56a8" },
  progress: { label: "In progress", fg: "#8a4a06", bg: "#fdf1e0", dot: "#c2740b", tint: "#fefaf2", line: "#c2740b" },
  complete: { label: "Complete", fg: "#14652f", bg: "#e8f4ec", dot: "#1f8a45", tint: "#f4faf6", line: "#1f8a45" },
  invoiced: { label: "Invoiced", fg: "#5a24bd", bg: "#f1eafd", dot: "#7c3aed", tint: "#f9f6fe", line: "#7c3aed" },
  overdue: { label: "Overdue", fg: "#9e2016", bg: "#fdeceb", dot: "#c8372a", tint: "#fef7f6", line: "#c8372a" },
} as const;

export const DAYS = ["Mon 17", "Tue 18", "Wed 19", "Thu 20", "Fri 21", "Sat 22"];
export const DAY_START = 7;
export const DAY_END = 19;
export const PX_PER_HOUR = 60;

export const TECHS: Technician[] = [
  { id: "t1", name: "Ravi Kulkarni", role: "HVAC Lead", initials: "RK", phone: "+91 98450 22417", skills: ["AC Servicing", "Boiler Service", "Electrical"], week: "11 jobs · 38.5 h", active: true, roleTag: "Technician" },
  { id: "t2", name: "Sarah Mitchell", role: "Plumbing", initials: "SM", phone: "+91 98865 71203", skills: ["Leak Repair", "Drain Clearing"], week: "9 jobs · 31 h", active: true, roleTag: "Technician" },
  { id: "t3", name: "Aditya Sharma", role: "Pest Control", initials: "AS", phone: "+91 99001 45882", skills: ["Quarterly Pest Control", "Termite Treatment"], week: "10 jobs · 27.5 h", active: true, roleTag: "Technician" },
  { id: "t4", name: "Grace Okoye", role: "Cleaning", initials: "GO", phone: "+91 90192 33471", skills: ["Deep Cleaning", "Post-build Clean"], week: "7 jobs · 24 h", active: true, roleTag: "Technician" },
  { id: "t5", name: "Daniel Reyes", role: "HVAC", initials: "DR", phone: "+91 91088 60214", skills: ["AC Servicing", "Duct Cleaning"], week: "8 jobs · 29 h", active: false, roleTag: "Technician" },
];

export const STAFF: StaffMember[] = [
  { id: "s1", name: "Meera Iyer", role: "Admin", initials: "MI", phone: "+91 80 4155 2200", skills: ["Billing", "Payroll"], week: "Office", active: true },
  { id: "s2", name: "Tom Whitaker", role: "Dispatcher", initials: "TW", phone: "+91 98860 11742", skills: ["Scheduling", "Escalations"], week: "Office", active: true },
];

export const TENANTS: Tenant[] = [
  { name: "Nordwind Home Services", plan: "Pro · 5 technicians", initials: "NH", address: "18 Cambridge Road, Ulsoor, Bengaluru 560008" },
  { name: "Kapoor Cooling & Plumbing", plan: "Starter · 2 technicians", initials: "KC", address: "204 Lajpat Nagar II, New Delhi 110024" },
  { name: "BrightPath Cleaning Co.", plan: "Pro · 8 technicians", initials: "BP", address: "61 Turner Road, Bandra West, Mumbai 400050" },
];

export const CUSTOMERS: Customer[] = [
  { id: "c1", name: "Priya Deshmukh", phone: "+91 98450 71234", addr: "12 Rosewood Lane, Whitefield, Bengaluru 560066", jobs: 14, last: "18 Aug 2026", status: "Active", since: "Mar 2022", due: 0 },
  { id: "c2", name: "Michael Brennan", phone: "+91 99863 20114", addr: "44 Alder Street, Indiranagar, Bengaluru 560038", jobs: 6, last: "18 Aug 2026", status: "Active", since: "Jan 2024", due: 4720 },
  { id: "c3", name: "Sunrise Dental Clinic", phone: "+91 80 2558 9012", addr: "7 MG Road, Shivajinagar, Bengaluru 560001", jobs: 22, last: "18 Aug 2026", status: "Active", since: "Sep 2021", due: 0 },
  { id: "c4", name: "Helen Okafor", phone: "+91 90080 55631", addr: "9 Brunton Road, Ashok Nagar, Bengaluru 560025", jobs: 3, last: "02 Jul 2026", status: "Overdue", since: "Feb 2026", due: 18400 },
  { id: "c5", name: "Vikram Nair", phone: "+91 97400 33218", addr: "56 Sarjapur Main Road, Bengaluru 560035", jobs: 9, last: "11 Aug 2026", status: "Active", since: "Jun 2023", due: 0 },
  { id: "c6", name: "Greenfield Apartments", phone: "+91 80 4123 7788", addr: "Greenfield Apts, Hennur Main Road, Bengaluru 560043", jobs: 31, last: "05 Aug 2026", status: "Active", since: "Apr 2020", due: 0 },
  { id: "c7", name: "Laura Bennett", phone: "+91 99013 87720", addr: "3 Wellington Court, Richmond Town, Bengaluru 560025", jobs: 5, last: "29 Jul 2026", status: "On hold", since: "Nov 2024", due: 0 },
  { id: "c8", name: "Rohit Menon", phone: "+91 98452 66190", addr: "88 HSR Layout Sector 2, Bengaluru 560102", jobs: 8, last: "18 Aug 2026", status: "Active", since: "Aug 2023", due: 2600 },
  { id: "c9", name: "Bright Steps Preschool", phone: "+91 80 2666 4411", addr: "31 Kanakapura Road, Bengaluru 560062", jobs: 12, last: "18 Aug 2026", status: "Active", since: "Jul 2022", due: 0 },
  { id: "c10", name: "Fatima Sheikh", phone: "+91 98860 22114", addr: "14 Cunningham Road, Bengaluru 560052", jobs: 2, last: "19 Aug 2026", status: "Active", since: "Jun 2026", due: 0 },
];

export const INVOICES: Invoice[] = [
  { no: "NW-2026-0147", cust: "Michael Brennan", job: "JOB-2419", amount: 4720, issued: "18 Aug 2026", due: "01 Sep 2026", status: "draft", svc: "Leak Repair", tech: "Sarah Mitchell", jobDate: "18 Aug 2026, 09:30" },
  { no: "NW-2026-0146", cust: "Rohit Menon", job: "JOB-2432", amount: 2600, issued: "18 Aug 2026", due: "01 Sep 2026", status: "sent", svc: "AC Servicing", tech: "Ravi Kulkarni", jobDate: "18 Aug 2026, 16:00" },
  { no: "NW-2026-0145", cust: "Sunrise Dental Clinic", job: "JOB-2402", amount: 5400, issued: "12 Aug 2026", due: "26 Aug 2026", status: "paid", svc: "Quarterly Pest Control", tech: "Aditya Sharma", jobDate: "12 Aug 2026, 09:00" },
  { no: "NW-2026-0144", cust: "Helen Okafor", job: "JOB-2388", amount: 18400, issued: "02 Jul 2026", due: "16 Jul 2026", status: "overdue", svc: "Deep Cleaning", tech: "Grace Okoye", jobDate: "02 Jul 2026, 10:00" },
  { no: "NW-2026-0143", cust: "Priya Deshmukh", job: "JOB-2381", amount: 1450, issued: "28 Jun 2026", due: "12 Jul 2026", status: "paid", svc: "AC Servicing", tech: "Ravi Kulkarni", jobDate: "28 Jun 2026, 08:00" },
  { no: "NW-2026-0142", cust: "Greenfield Apartments", job: "JOB-2377", amount: 26800, issued: "24 Jun 2026", due: "08 Jul 2026", status: "paid", svc: "Quarterly Pest Control", tech: "Aditya Sharma", jobDate: "24 Jun 2026, 11:00" },
  { no: "NW-2026-0141", cust: "Laura Bennett", job: "JOB-2370", amount: 3100, issued: "18 Jun 2026", due: "02 Jul 2026", status: "overdue", svc: "Leak Repair", tech: "Sarah Mitchell", jobDate: "18 Jun 2026, 14:30" },
];

export const ITEMS: InvoiceItem[] = [
  { name: "Labour — diagnosis and repair", kind: "Labour · 1.5 h @ ₹800/h", qty: "1.5", rate: "₹800", amount: "₹1,200" },
  { name: "Flexible tail connector 15 mm", kind: "Part · in van stock", qty: "2", rate: "₹340", amount: "₹680" },
  { name: "Silicone sealant cartridge", kind: "Part", qty: "1", rate: "₹260", amount: "₹260" },
  { name: "Callout charge", kind: "Fixed", qty: "1", rate: "₹600", amount: "₹600" },
];

export const SERVICE_TYPES: ServiceType[] = [
  { name: "AC Servicing", meta: "90 min default · ₹1,450 base", color: "#1a56a8" },
  { name: "Leak Repair", meta: "60 min default · ₹900 base", color: "#1f8a45" },
  { name: "Quarterly Pest Control", meta: "45 min default · ₹1,100 base", color: "#7c3aed" },
  { name: "Deep Cleaning", meta: "180 min default · ₹3,200 base", color: "#c2740b" },
  { name: "Boiler Service", meta: "75 min default · ₹1,850 base", color: "#c8372a" },
];

export const JOBS_SEED: Job[] = [
  { id: "JOB-2411", cust: "Priya Deshmukh", svc: "AC Servicing", tech: "t1", day: 1, start: 8 * 60, dur: 90, status: "complete", prio: "Normal", addr: "12 Rosewood Lane, Whitefield, Bengaluru 560066", phone: "+91 98450 71234", desc: "Split unit in the master bedroom is cooling weakly and drips onto the sill. Filter last cleaned in January.", signed: true },
  { id: "JOB-2419", cust: "Michael Brennan", svc: "Leak Repair", tech: "t2", day: 1, start: 9 * 60 + 30, dur: 60, status: "progress", prio: "Urgent", addr: "44 Alder Street, Indiranagar, Bengaluru 560038", phone: "+91 99863 20114", desc: "Water pooling under the kitchen sink since last night. Customer has shut the stopcock, needs it back on today.", signed: false },
  { id: "JOB-2422", cust: "Sunrise Dental Clinic", svc: "Quarterly Pest Control", tech: "t3", day: 1, start: 9 * 60, dur: 45, status: "scheduled", prio: "Normal", addr: "7 MG Road, Shivajinagar, Bengaluru 560001", phone: "+91 80 2558 9012", desc: "Routine quarterly treatment. Reception must stay open — treat the back rooms first.", signed: false },
  { id: "JOB-2423", cust: "Anita Rao", svc: "Quarterly Pest Control", tech: "t3", day: 1, start: 9 * 60 + 30, dur: 60, status: "scheduled", prio: "Normal", addr: "221 Palm Meadows, Varthur Road, Bengaluru 560087", phone: "+91 98801 44120", desc: "Ants in the kitchen and pantry. Customer has a cat — use pet-safe treatment only.", signed: false },
  { id: "JOB-2425", cust: "Helen Okafor", svc: "Deep Cleaning", tech: "t4", day: 1, start: 10 * 60, dur: 180, status: "scheduled", prio: "Normal", addr: "9 Brunton Road, Ashok Nagar, Bengaluru 560025", phone: "+91 90080 55631", desc: "Three-bedroom flat, end of tenancy. Oven and balcony grille included, keys with the security desk.", signed: false },
  { id: "JOB-2427", cust: "Vikram Nair", svc: "AC Servicing", tech: "t1", day: 1, start: 11 * 60, dur: 90, status: "scheduled", prio: "Normal", addr: "56 Sarjapur Main Road, Bengaluru 560035", phone: "+91 97400 33218", desc: "Annual service on two split units. Customer works from home, prefers after 11.", signed: false },
  { id: "JOB-2429", cust: "Bright Steps Preschool", svc: "Boiler Service", tech: "t5", day: 1, start: 13 * 60, dur: 75, status: "scheduled", prio: "High", addr: "31 Kanakapura Road, Bengaluru 560062", phone: "+91 80 2666 4411", desc: "Water heater cutting out mid-cycle. Needs to be done before pickup at 15:30.", signed: false },
  { id: "JOB-2430", cust: "Laura Bennett", svc: "Leak Repair", tech: "t2", day: 1, start: 14 * 60 + 30, dur: 60, status: "scheduled", prio: "Normal", addr: "3 Wellington Court, Richmond Town, Bengaluru 560025", phone: "+91 99013 87720", desc: "Slow drip from the bathroom mixer tap. Cartridge likely worn.", signed: false },
  { id: "JOB-2432", cust: "Rohit Menon", svc: "AC Servicing", tech: "t1", day: 1, start: 16 * 60, dur: 60, status: "invoiced", prio: "Normal", addr: "88 HSR Layout Sector 2, Bengaluru 560102", phone: "+91 98452 66190", desc: "Gas top-up after last month's coil replacement.", signed: true },
  { id: "JOB-2434", cust: "Fatima Sheikh", svc: "Deep Cleaning", tech: "t4", day: 2, start: 9 * 60, dur: 180, status: "scheduled", prio: "Normal", addr: "14 Cunningham Road, Bengaluru 560052", phone: "+91 98860 22114", desc: "Post-renovation clean, dust on every surface.", signed: false },
  { id: "JOB-2435", cust: "Daniel Whitfield", svc: "Boiler Service", tech: "t5", day: 2, start: 11 * 60, dur: 75, status: "scheduled", prio: "Normal", addr: "5 Langford Gardens, Bengaluru 560025", phone: "+91 97310 44821", desc: "Annual service and safety check.", signed: false },
  { id: "JOB-2436", cust: "Kavya Reddy", svc: "Quarterly Pest Control", tech: "t3", day: 3, start: 10 * 60, dur: 45, status: "scheduled", prio: "Normal", addr: "62 Jayanagar 4th Block, Bengaluru 560011", phone: "+91 99450 11207", desc: "Quarterly visit, garden perimeter included.", signed: false },
  { id: "JOB-2437", cust: "Emma Larsson", svc: "AC Servicing", tech: "t1", day: 3, start: 14 * 60, dur: 90, status: "scheduled", prio: "Normal", addr: "27 Domlur Layout, Bengaluru 560071", phone: "+91 98191 66354", desc: "Unit rattles at high fan speed.", signed: false },
  { id: "JOB-2438", cust: "Arjun Pillai", svc: "Leak Repair", tech: "t2", day: 4, start: 8 * 60 + 30, dur: 60, status: "scheduled", prio: "High", addr: "101 Bellandur Gate, Bengaluru 560103", phone: "+91 98867 30021", desc: "Overflow pipe dripping onto the neighbour's balcony.", signed: false },
  { id: "JOB-2439", cust: "Greenfield Apartments", svc: "Quarterly Pest Control", tech: "t3", day: 4, start: 11 * 60, dur: 120, status: "scheduled", prio: "Normal", addr: "Greenfield Apts, Hennur Main Road, Bengaluru 560043", phone: "+91 80 4123 7788", desc: "Common areas and basement parking, 42 units.", signed: false },
  { id: "JOB-2440", cust: "Claire Dufour", svc: "Deep Cleaning", tech: "t4", day: 5, start: 9 * 60 + 30, dur: 180, status: "scheduled", prio: "Normal", addr: "8 Benson Cross Road, Bengaluru 560046", phone: "+91 99724 55810", desc: "Move-in clean before furniture arrives Monday.", signed: false },
  { id: "JOB-2441", cust: "Sanjay Gupta", svc: "AC Servicing", tech: null, day: 1, start: null, dur: 90, status: "unassigned", prio: "Urgent", addr: "19 Koramangala 5th Block, Bengaluru 560095", phone: "+91 98456 77120", desc: "Office AC dead since morning, eight people in the room. Asked for someone today.", want: "Wants today", signed: false },
  { id: "JOB-2442", cust: "Rebecca Hale", svc: "Leak Repair", tech: null, day: 1, start: null, dur: 60, status: "unassigned", prio: "Normal", addr: "73 Frazer Town, Bengaluru 560005", phone: "+91 99805 12234", desc: "Toilet cistern refills constantly. Any afternoon works.", want: "Any day", signed: false },
  { id: "JOB-2443", cust: "Nirmala Trust School", svc: "Quarterly Pest Control", tech: null, day: 2, start: null, dur: 120, status: "unassigned", prio: "Normal", addr: "2 Tannery Road, Bengaluru 560005", phone: "+91 80 2547 1190", desc: "Term-break treatment across two blocks. Must be a weekday before 15:00.", want: "Wed onward", signed: false },
  { id: "JOB-2444", cust: "Oliver Grant", svc: "Boiler Service", tech: null, day: 1, start: null, dur: 75, status: "unassigned", prio: "High", addr: "40 Vittal Mallya Road, Bengaluru 560001", phone: "+91 97402 88316", desc: "No hot water on the second floor. Tenant home after 14:00.", want: "Wants today", signed: false },
];

export interface CompanyField {
  label: string;
  value: string;
}

export const COMPANY_FIELDS_SEED: CompanyField[] = [
  { label: "Company name", value: "Nordwind Home Services" },
  { label: "Support phone", value: "+91 80 4155 2200" },
  { label: "Billing email", value: "accounts@nordwind.in" },
  { label: "Registered address", value: "18 Cambridge Road, Ulsoor, Bengaluru 560008" },
];

export interface WorkingHour {
  day: string;
  on: boolean;
  hours: string;
  note: string;
}

export const WORKING_HOURS_SEED: WorkingHour[] = [
  { day: "Mon", on: true, hours: "08:00 – 18:00", note: "" },
  { day: "Tue", on: true, hours: "08:00 – 18:00", note: "" },
  { day: "Wed", on: true, hours: "08:00 – 18:00", note: "" },
  { day: "Thu", on: true, hours: "08:00 – 18:00", note: "" },
  { day: "Fri", on: true, hours: "08:00 – 18:00", note: "" },
  { day: "Sat", on: true, hours: "09:00 – 14:00", note: "Emergency only" },
  { day: "Sun", on: false, hours: "Closed", note: "" },
];

export interface NotifPref {
  label: string;
  on: boolean;
  sub: string;
}

export const NOTIF_PREFS_SEED: NotifPref[] = [
  { label: "Text customer on the way", on: true, sub: "Sends when a technician taps Start." },
  { label: "Email invoice on completion", on: true, sub: "Draft goes to the office first for approval." },
  { label: "Alert dispatcher on conflicts", on: true, sub: "Fires when two jobs overlap for one technician." },
  { label: "Daily 07:00 summary", on: false, sub: "Yesterday’s revenue and today’s load." },
];

export interface CustomerHistoryEntry {
  service: string;
  status: JobStatusLabelKey;
  meta: string;
  note: string;
}

type JobStatusLabelKey = "progress" | "complete" | "invoiced";

export const CUSTOMER_HISTORY: CustomerHistoryEntry[] = [
  { service: "Leak Repair", status: "progress", meta: "18 Aug 2026, 09:30 · Sarah Mitchell · JOB-2419", note: "Water pooling under the kitchen sink. Stopcock shut on arrival." },
  { service: "AC Servicing", status: "complete", meta: "11 Jun 2026, 08:00 · Ravi Kulkarni · JOB-2298", note: "Annual service, filters replaced. Ran 20 min over." },
  { service: "Drain Clearing", status: "invoiced", meta: "02 Mar 2026, 14:00 · Sarah Mitchell · JOB-2104", note: "Cleared blockage in the main stack. Recommended six-monthly check." },
  { service: "Quarterly Pest Control", status: "complete", meta: "14 Jan 2026, 10:30 · Aditya Sharma · JOB-1988", note: "First visit. Cockroach treatment in kitchen and utility." },
];

export const CUSTOMER_NOTES = [
  { text: "Gate code 4417. Dog in the yard — ask the owner to hold him before going round the back.", by: "Tom Whitaker · 12 Jun 2026" },
  { text: "Pays by bank transfer, usually two days after the invoice lands.", by: "Meera Iyer · 04 Mar 2026" },
];

export interface TenantData {
  techs: Technician[];
  staff: StaffMember[];
  serviceTypes: ServiceType[];
  customers: Customer[];
  jobs: Job[];
  invoices: Invoice[];
  companyFields: CompanyField[];
  invPrefix: string;
  invNext: string;
}

const KAPOOR_TECHS: Technician[] = [
  { id: "k-t1", name: "Arjun Malhotra", role: "HVAC Technician", initials: "AM", phone: "+91 98100 22341", skills: ["AC Servicing", "Boiler Service"], week: "6 jobs · 21 h", active: true, roleTag: "Technician" },
  { id: "k-t2", name: "Deepak Chauhan", role: "Plumbing", initials: "DC", phone: "+91 98765 40912", skills: ["Leak Repair", "Drain Clearing"], week: "5 jobs · 18 h", active: true, roleTag: "Technician" },
];

const KAPOOR_STAFF: StaffMember[] = [
  { id: "k-s1", name: "Neha Kapoor", role: "Admin", initials: "NK", phone: "+91 11 4155 8820", skills: ["Billing", "Scheduling"], week: "Office", active: true },
];

const KAPOOR_SERVICE_TYPES: ServiceType[] = [
  { name: "AC Servicing", meta: "90 min default · ₹1,300 base", color: "#1a56a8" },
  { name: "Leak Repair", meta: "60 min default · ₹800 base", color: "#1f8a45" },
  { name: "Boiler Service", meta: "75 min default · ₹1,600 base", color: "#c8372a" },
  { name: "Drain Clearing", meta: "60 min default · ₹700 base", color: "#c2740b" },
];

const KAPOOR_CUSTOMERS: Customer[] = [
  { id: "kc1", name: "Ramesh Verma", phone: "+91 98110 22341", addr: "12 Defence Colony, New Delhi 110024", jobs: 8, last: "18 Aug 2026", status: "Active", since: "Feb 2023", due: 0 },
  { id: "kc2", name: "Anita Kapoor", phone: "+91 98730 11209", addr: "45 Lajpat Nagar III, New Delhi 110024", jobs: 5, last: "18 Aug 2026", status: "Active", since: "Jun 2024", due: 3200 },
  { id: "kc3", name: "Sunshine Public School", phone: "+91 11 4022 7710", addr: "8 Vasant Kunj, New Delhi 110070", jobs: 14, last: "12 Aug 2026", status: "Active", since: "Mar 2021", due: 0 },
  { id: "kc4", name: "Harpreet Singh", phone: "+91 98999 44210", addr: "21 Greater Kailash I, New Delhi 110048", jobs: 3, last: "30 Jun 2026", status: "Overdue", since: "Jan 2026", due: 6100 },
  { id: "kc5", name: "Meera Bhatia", phone: "+91 98180 33217", addr: "67 Saket, New Delhi 110017", jobs: 6, last: "05 Aug 2026", status: "Active", since: "Sep 2023", due: 0 },
];

const KAPOOR_JOBS: Job[] = [
  { id: "KJOB-3011", cust: "Ramesh Verma", svc: "AC Servicing", tech: "k-t1", day: 1, start: 9 * 60, dur: 90, status: "progress", prio: "Urgent", addr: "12 Defence Colony, New Delhi 110024", phone: "+91 98110 22341", desc: "Central AC unit not cooling on the top floor, tenant reports warm air only.", signed: false },
  { id: "KJOB-3012", cust: "Anita Kapoor", svc: "Leak Repair", tech: "k-t2", day: 1, start: 11 * 60, dur: 60, status: "scheduled", prio: "Normal", addr: "45 Lajpat Nagar III, New Delhi 110024", phone: "+91 98730 11209", desc: "Kitchen tap leaking steadily overnight.", signed: false },
  { id: "KJOB-3013", cust: "Sunshine Public School", svc: "Boiler Service", tech: "k-t1", day: 1, start: 13 * 60, dur: 75, status: "complete", prio: "Normal", addr: "8 Vasant Kunj, New Delhi 110070", phone: "+91 11 4022 7710", desc: "Annual boiler safety check ahead of winter term.", signed: true },
  { id: "KJOB-3014", cust: "Meera Bhatia", svc: "Drain Clearing", tech: "k-t2", day: 2, start: 10 * 60, dur: 60, status: "scheduled", prio: "Normal", addr: "67 Saket, New Delhi 110017", phone: "+91 98180 33217", desc: "Bathroom drain backing up slowly.", signed: false },
  { id: "KJOB-3015", cust: "Harpreet Singh", svc: "AC Servicing", tech: null, day: 1, start: null, dur: 90, status: "unassigned", prio: "High", addr: "21 Greater Kailash I, New Delhi 110048", phone: "+91 98999 44210", desc: "Split unit tripping the breaker every few hours.", want: "Wants today", signed: false },
  { id: "KJOB-3016", cust: "Ramesh Verma", svc: "AC Servicing", tech: "k-t1", day: 4, start: 9 * 60 + 30, dur: 90, status: "invoiced", prio: "Normal", addr: "12 Defence Colony, New Delhi 110024", phone: "+91 98110 22341", desc: "Follow-up gas top-up after last week's repair.", signed: true },
];

const KAPOOR_INVOICES: Invoice[] = [
  { no: "KC-2026-0003", cust: "Ramesh Verma", job: "KJOB-3016", amount: 1950, issued: "18 Aug 2026", due: "01 Sep 2026", status: "draft", svc: "AC Servicing", tech: "Arjun Malhotra", jobDate: "18 Aug 2026, 09:30" },
  { no: "KC-2026-0002", cust: "Sunshine Public School", job: "KJOB-3013", amount: 4200, issued: "18 Aug 2026", due: "01 Sep 2026", status: "sent", svc: "Boiler Service", tech: "Arjun Malhotra", jobDate: "18 Aug 2026, 13:00" },
  { no: "KC-2026-0001", cust: "Harpreet Singh", job: "KJOB-3009", amount: 6100, issued: "20 Jun 2026", due: "04 Jul 2026", status: "overdue", svc: "AC Servicing", tech: "Arjun Malhotra", jobDate: "20 Jun 2026, 10:00" },
];

const KAPOOR_COMPANY_FIELDS: CompanyField[] = [
  { label: "Company name", value: "Kapoor Cooling & Plumbing" },
  { label: "Support phone", value: "+91 11 4155 8820" },
  { label: "Billing email", value: "accounts@kapoorcp.in" },
  { label: "Registered address", value: "204 Lajpat Nagar II, New Delhi 110024" },
];

const BRIGHTPATH_TECHS: Technician[] = [
  { id: "b-t1", name: "Ananya Joshi", role: "Cleaning Lead", initials: "AJ", phone: "+91 98200 11743", skills: ["Deep Clean", "Move-out Clean"], week: "9 jobs · 30 h", active: true, roleTag: "Technician" },
  { id: "b-t2", name: "Farah Sheikh", role: "Cleaning", initials: "FS", phone: "+91 98330 22841", skills: ["Standard Clean", "Office Clean"], week: "8 jobs · 27 h", active: true, roleTag: "Technician" },
  { id: "b-t3", name: "Vikas Chavan", role: "Cleaning", initials: "VC", phone: "+91 98920 44172", skills: ["Standard Clean", "Deep Clean"], week: "7 jobs · 24 h", active: true, roleTag: "Technician" },
  { id: "b-t4", name: "Meenal Kulkarni", role: "Cleaning", initials: "MK", phone: "+91 98675 30219", skills: ["Office Clean", "Move-out Clean"], week: "6 jobs · 21 h", active: false, roleTag: "Technician" },
];

const BRIGHTPATH_STAFF: StaffMember[] = [
  { id: "b-s1", name: "Rahul Deshpande", role: "Dispatcher", initials: "RD", phone: "+91 22 4022 6690", skills: ["Scheduling", "Escalations"], week: "Office", active: true },
];

const BRIGHTPATH_SERVICE_TYPES: ServiceType[] = [
  { name: "Standard Clean", meta: "90 min default · ₹1,100 base", color: "#1a56a8" },
  { name: "Deep Clean", meta: "180 min default · ₹2,600 base", color: "#7c3aed" },
  { name: "Move-out Clean", meta: "240 min default · ₹3,800 base", color: "#c2740b" },
  { name: "Office Clean", meta: "120 min default · ₹1,900 base", color: "#1f8a45" },
];

const BRIGHTPATH_CUSTOMERS: Customer[] = [
  { id: "bp1", name: "Kabir Anand", phone: "+91 98200 55671", addr: "14 Carter Road, Bandra West, Mumbai 400050", jobs: 10, last: "18 Aug 2026", status: "Active", since: "May 2022", due: 0 },
  { id: "bp2", name: "Meridian Coworks", phone: "+91 22 6612 3390", addr: "Level 4, BKC, Mumbai 400051", jobs: 24, last: "18 Aug 2026", status: "Active", since: "Jan 2021", due: 0 },
  { id: "bp3", name: "Simran Kaur", phone: "+91 98670 12234", addr: "9 Pali Hill, Bandra West, Mumbai 400050", jobs: 4, last: "01 Jul 2026", status: "Overdue", since: "Mar 2026", due: 5400 },
  { id: "bp4", name: "Oceanview Residency", phone: "+91 22 2650 8871", addr: "Juhu Tara Road, Mumbai 400049", jobs: 18, last: "10 Aug 2026", status: "Active", since: "Aug 2020", due: 0 },
  { id: "bp5", name: "Devika Rao", phone: "+91 98192 44520", addr: "22 Prabhadevi, Mumbai 400025", jobs: 3, last: "22 Jul 2026", status: "On hold", since: "Nov 2025", due: 0 },
  { id: "bp6", name: "Bayview Montessori", phone: "+91 22 2445 1180", addr: "Versova, Mumbai 400061", jobs: 9, last: "18 Aug 2026", status: "Active", since: "Jul 2023", due: 1900 },
];

const BRIGHTPATH_JOBS: Job[] = [
  { id: "BJOB-4101", cust: "Kabir Anand", svc: "Standard Clean", tech: "b-t2", day: 1, start: 9 * 60, dur: 90, status: "progress", prio: "Normal", addr: "14 Carter Road, Bandra West, Mumbai 400050", phone: "+91 98200 55671", desc: "Weekly clean, two-bedroom flat. Keys with the doorman.", signed: false },
  { id: "BJOB-4102", cust: "Meridian Coworks", svc: "Office Clean", tech: "b-t4", day: 1, start: 8 * 60, dur: 120, status: "complete", prio: "Normal", addr: "Level 4, BKC, Mumbai 400051", phone: "+91 22 6612 3390", desc: "Before-hours clean, all floors including the pantry.", signed: true },
  { id: "BJOB-4103", cust: "Oceanview Residency", svc: "Deep Clean", tech: "b-t1", day: 1, start: 11 * 60, dur: 180, status: "scheduled", prio: "High", addr: "Juhu Tara Road, Mumbai 400049", phone: "+91 22 2650 8871", desc: "Clubhouse and lobby deep clean ahead of the AGM.", signed: false },
  { id: "BJOB-4104", cust: "Bayview Montessori", svc: "Standard Clean", tech: "b-t3", day: 1, start: 14 * 60, dur: 90, status: "scheduled", prio: "Normal", addr: "Versova, Mumbai 400061", phone: "+91 22 2445 1180", desc: "After-hours clean of classrooms and play area.", signed: false },
  { id: "BJOB-4105", cust: "Simran Kaur", svc: "Move-out Clean", tech: null, day: 1, start: null, dur: 240, status: "unassigned", prio: "Urgent", addr: "9 Pali Hill, Bandra West, Mumbai 400050", phone: "+91 98670 12234", desc: "Full move-out clean, handover to landlord tomorrow morning.", want: "Wants today", signed: false },
  { id: "BJOB-4106", cust: "Devika Rao", svc: "Standard Clean", tech: "b-t2", day: 2, start: 10 * 60, dur: 90, status: "scheduled", prio: "Normal", addr: "22 Prabhadevi, Mumbai 400025", phone: "+91 98192 44520", desc: "Fortnightly clean, please water the balcony plants.", signed: false },
  { id: "BJOB-4107", cust: "Kabir Anand", svc: "Standard Clean", tech: "b-t2", day: 4, start: 9 * 60, dur: 90, status: "invoiced", prio: "Normal", addr: "14 Carter Road, Bandra West, Mumbai 400050", phone: "+91 98200 55671", desc: "Weekly clean.", signed: true },
  { id: "BJOB-4108", cust: "Meridian Coworks", svc: "Office Clean", tech: null, day: 3, start: null, dur: 120, status: "unassigned", prio: "Normal", addr: "Level 4, BKC, Mumbai 400051", phone: "+91 22 6612 3390", desc: "Additional clean requested for the client demo day.", want: "Any day", signed: false },
];

const BRIGHTPATH_INVOICES: Invoice[] = [
  { no: "BP-2026-0004", cust: "Kabir Anand", job: "BJOB-4107", amount: 1900, issued: "18 Aug 2026", due: "01 Sep 2026", status: "draft", svc: "Standard Clean", tech: "Farah Sheikh", jobDate: "18 Aug 2026, 09:00" },
  { no: "BP-2026-0003", cust: "Meridian Coworks", job: "BJOB-4102", amount: 3800, issued: "18 Aug 2026", due: "01 Sep 2026", status: "sent", svc: "Office Clean", tech: "Meenal Kulkarni", jobDate: "18 Aug 2026, 08:00" },
  { no: "BP-2026-0002", cust: "Oceanview Residency", job: "BJOB-4090", amount: 12600, issued: "05 Aug 2026", due: "19 Aug 2026", status: "paid", svc: "Deep Clean", tech: "Ananya Joshi", jobDate: "05 Aug 2026, 11:00" },
  { no: "BP-2026-0001", cust: "Simran Kaur", job: "BJOB-4071", amount: 5400, issued: "17 Jun 2026", due: "01 Jul 2026", status: "overdue", svc: "Move-out Clean", tech: "Vikas Chavan", jobDate: "17 Jun 2026, 09:00" },
];

const BRIGHTPATH_COMPANY_FIELDS: CompanyField[] = [
  { label: "Company name", value: "BrightPath Cleaning Co." },
  { label: "Support phone", value: "+91 22 4022 6690" },
  { label: "Billing email", value: "accounts@brightpathclean.in" },
  { label: "Registered address", value: "61 Turner Road, Bandra West, Mumbai 400050" },
];

export const TENANT_DATA: TenantData[] = [
  {
    techs: TECHS,
    staff: STAFF,
    serviceTypes: SERVICE_TYPES,
    customers: CUSTOMERS,
    jobs: JOBS_SEED,
    invoices: INVOICES,
    companyFields: COMPANY_FIELDS_SEED,
    invPrefix: "NW-2026-",
    invNext: "0148",
  },
  {
    techs: KAPOOR_TECHS,
    staff: KAPOOR_STAFF,
    serviceTypes: KAPOOR_SERVICE_TYPES,
    customers: KAPOOR_CUSTOMERS,
    jobs: KAPOOR_JOBS,
    invoices: KAPOOR_INVOICES,
    companyFields: KAPOOR_COMPANY_FIELDS,
    invPrefix: "KC-2026-",
    invNext: "0004",
  },
  {
    techs: BRIGHTPATH_TECHS,
    staff: BRIGHTPATH_STAFF,
    serviceTypes: BRIGHTPATH_SERVICE_TYPES,
    customers: BRIGHTPATH_CUSTOMERS,
    jobs: BRIGHTPATH_JOBS,
    invoices: BRIGHTPATH_INVOICES,
    companyFields: BRIGHTPATH_COMPANY_FIELDS,
    invPrefix: "BP-2026-",
    invNext: "0005",
  },
];
