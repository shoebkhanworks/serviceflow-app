export const ROUTES = {
  dashboard: "/dashboard",
  schedule: "/schedule",
  customers: "/customers",
  customerDetail: (id: string) => `/customers/${id}`,
  invoices: "/invoices",
  invoiceDetail: (no: string) => `/invoices/${no}`,
  team: "/team",
  settings: "/settings",
  mobile: "/mobile",
  profile: "/profile",
} as const;

export const ADMIN_ROUTES = [
  ROUTES.dashboard,
  ROUTES.schedule,
  ROUTES.customers,
  ROUTES.invoices,
  ROUTES.team,
  ROUTES.settings,
];

export function isAdminPath(pathname: string): boolean {
  return ADMIN_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"));
}
