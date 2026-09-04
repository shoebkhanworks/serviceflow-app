"use client";

import { usePathname, useRouter } from "next/navigation";
import { TENANTS, TENANT_DATA } from "@/lib/data";
import { ROUTES } from "@/lib/routes";
import { nextSeq } from "@/lib/selectors";
import { useApp } from "@/lib/store";
import type { Role, Screen } from "@/lib/types";

const ROUTE_FOR: Record<Screen, string> = {
  dashboard: ROUTES.dashboard,
  schedule: ROUTES.schedule,
  customers: ROUTES.customers,
  invoices: ROUTES.invoices,
  team: ROUTES.team,
  settings: ROUTES.settings,
  mobile: ROUTES.mobile,
  profile: ROUTES.profile,
};

interface NavItem {
  key: Screen;
  label: string;
  icon: string;
  badge?: string;
}

const ADMIN_NAV: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: "◧" },
  { key: "schedule", label: "Schedule", icon: "▦" },
  { key: "customers", label: "Customers", icon: "☰" },
  { key: "invoices", label: "Invoices", icon: "₹", badge: "2" },
  { key: "team", label: "Team", icon: "⚇" },
  { key: "settings", label: "Settings", icon: "⚙" },
  { key: "mobile", label: "Technician app", icon: "◱" },
];

const TECH_NAV: NavItem[] = [
  { key: "mobile", label: "Today", icon: "◱" },
  { key: "profile", label: "Profile", icon: "☺" },
];

const ROLES: Role[] = ["Admin", "Dispatcher", "Technician"];

export function Sidebar() {
  const { state, set } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const isTech = state.role === "Technician";
  const navDef = isTech ? TECH_NAV : ADMIN_NAV;
  const tenant = TENANTS[state.tenantIdx];

  const userName = isTech ? "Sarah Mitchell" : state.role === "Dispatcher" ? "Tom Whitaker" : "Meera Iyer";
  const userInitials = isTech ? "SM" : state.role === "Dispatcher" ? "TW" : "MI";

  function isActive(key: Screen) {
    const route = ROUTE_FOR[key];
    if (key === "customers" || key === "invoices") {
      return pathname === route || pathname.startsWith(route + "/");
    }
    return pathname === route;
  }

  function goTo(key: Screen) {
    set({ drawerId: null });
    router.push(ROUTE_FOR[key]);
  }

  function pickRole(r: Role) {
    set({ role: r, mStep: "today", drawerId: null });
    router.push(r === "Technician" ? ROUTES.mobile : ROUTES.schedule);
  }

  function switchTenant(i: number) {
    const data = TENANT_DATA[i];
    set({
      tenantIdx: i,
      tenantOpen: false,
      loading: true,
      jobs: data.jobs,
      customers: data.customers,
      invoices: data.invoices,
      techs: data.techs,
      staff: data.staff,
      services: data.serviceTypes,
      company: data.companyFields,
      invPrefix: data.invPrefix,
      invNext: data.invNext,
      drawerId: null,
      filterTech: "all",
      filterService: "all",
      day: 1,
      view: "day",
      weekOffset: 0,
      mJobId: data.jobs[1]?.id ?? data.jobs[0]?.id ?? "",
      teamActive: {},
      jobSeq: nextSeq(data.jobs.map((j) => j.id)),
      custSeq: nextSeq(data.customers.map((c) => c.id)),
    });
    if (pathname.startsWith("/customers/")) router.push(ROUTES.customers);
    else if (pathname.startsWith("/invoices/")) router.push(ROUTES.invoices);
    setTimeout(() => set({ loading: false }), 600);
  }

  return (
    <div className="w-[216px] shrink-0 bg-white border-r border-[#e6e5e1] flex flex-col">
      <div className="px-[14px] pt-4 pb-3 border-b border-[#eeedea]">
        <div className="flex items-center gap-[9px] mb-3">
          <div
            className="w-[26px] h-[26px] rounded-[7px] flex items-center justify-center text-white font-bold text-[13px] tracking-[-0.02em]"
            style={{ background: "var(--sf-accent)" }}
          >
            S
          </div>
          <div className="font-semibold text-[14px] tracking-[-0.01em]">ServiceFlow</div>
        </div>

        <button
          type="button"
          onClick={() => set({ tenantOpen: !state.tenantOpen })}
          aria-haspopup="listbox"
          aria-expanded={state.tenantOpen}
          className="w-full text-left border border-[#e6e5e1] rounded-[7px] px-[9px] py-[7px] flex items-center gap-2 cursor-pointer bg-[#fbfbfa] hover:border-[#d6d5d0] hover:bg-[#f7f6f4]"
        >
          <div className="w-[22px] h-[22px] rounded-[5px] bg-[#eceae5] text-[#5c5b57] font-semibold text-[10px] flex items-center justify-center">
            {tenant.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11.5px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
              {tenant.name}
            </div>
            <div className="text-[10px] text-[#8a8983]">{tenant.plan}</div>
          </div>
          <div className="text-[#a3a29c] text-[10px]">⌄</div>
        </button>

        {state.tenantOpen && (
          <div className="relative">
            <div
              role="listbox"
              className="absolute z-[60] top-[6px] left-0 right-0 bg-white border border-[#e2e1dc] rounded-lg shadow-[0_12px_28px_rgba(28,28,26,0.13)] p-[5px]"
            >
              <div className="text-[10px] uppercase tracking-[0.06em] text-[#a3a29c] px-2 pt-[6px] pb-1">
                Switch company
              </div>
              {TENANTS.map((t, i) => (
                <button
                  type="button"
                  key={t.name}
                  onClick={() => switchTenant(i)}
                  role="option"
                  aria-selected={i === state.tenantIdx}
                  className="w-full text-left flex items-center gap-[9px] px-2 py-[7px] rounded-md cursor-pointer hover:bg-[#f4f3f1]"
                >
                  <div className="w-5 h-5 rounded-[5px] bg-[#eceae5] text-[#5c5b57] font-semibold text-[9px] flex items-center justify-center">
                    {t.initials}
                  </div>
                  <div className={`flex-1 text-[12px] ${i === state.tenantIdx ? "font-semibold" : ""}`}>
                    {t.name}
                  </div>
                  <div className="text-[11px]" style={{ color: "var(--sf-accent)" }}>
                    {i === state.tenantIdx ? "✓" : ""}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 px-2 py-[10px] overflow-y-auto">
        <div className="text-[10px] uppercase tracking-[0.07em] text-[#a3a29c] px-2 pb-[6px] pt-[6px]">
          {isTech ? "My work" : "Operations"}
        </div>
        {navDef.map((n) => {
          const active = isActive(n.key);
          return (
            <button
              type="button"
              key={n.key}
              onClick={() => goTo(n.key)}
              aria-current={active ? "page" : undefined}
              className="w-full text-left flex items-center gap-[9px] px-[9px] py-[7px] rounded-[7px] cursor-pointer text-[12.5px] mb-px hover:bg-[#f4f3f1]"
              style={{
                fontWeight: active ? 600 : 400,
                color: active ? "#1c1c1a" : "#5c5b57",
                background: active ? "#f4f3f1" : "transparent",
              }}
            >
              <span className="w-[15px] text-center opacity-85">{n.icon}</span>
              <span className="flex-1">{n.label}</span>
              {n.badge && (
                <span className="bg-[#fdeceb] text-[#9e2016] text-[10px] font-semibold px-[6px] py-px rounded-[20px]">
                  {n.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="border-t border-[#eeedea] px-3 pt-[10px] pb-3">
        <div className="text-[10px] uppercase tracking-[0.07em] text-[#a3a29c] mb-[6px]">Viewing as</div>
        <div className="flex gap-1 bg-[#f4f3f1] rounded-[7px] p-[3px]">
          {ROLES.map((r) => {
            const on = state.role === r;
            return (
              <button
                type="button"
                key={r}
                onClick={() => pickRole(r)}
                aria-pressed={on}
                className="flex-1 text-center py-1 rounded-[5px] text-[11.5px] cursor-pointer"
                style={{
                  fontWeight: on ? 600 : 400,
                  background: on ? "#fff" : "transparent",
                  color: on ? "#1c1c1a" : "#6b6a66",
                  boxShadow: on ? "0 1px 2px rgba(28,28,26,.09)" : "none",
                }}
              >
                {r === "Dispatcher" ? "Dispatch" : r}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="w-[26px] h-[26px] rounded-full bg-[#e4eaf5] text-[#17457f] text-[10px] font-semibold flex items-center justify-center">
            {userInitials}
          </div>
          <div className="min-w-0">
            <div className="text-[11.5px] font-medium whitespace-nowrap overflow-hidden text-ellipsis">
              {userName}
            </div>
            <div className="text-[10px] text-[#8a8983]">{state.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
