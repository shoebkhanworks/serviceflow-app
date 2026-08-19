"use client";

import { useEffect } from "react";
import { AppProvider, useApp } from "@/lib/store";
import { Sidebar } from "./Sidebar";
import { PermissionDenied } from "./PermissionDenied";
import { ComingSoon } from "./ComingSoon";
import { Dashboard } from "./screens/Dashboard";
import { Schedule } from "./screens/Schedule";
import { JobDrawer } from "./JobDrawer";
import { Toast } from "./Toast";

const SCREEN_TITLES: Record<string, string> = {
  customers: "Customers",
  customerDetail: "Customer detail",
  invoices: "Invoices",
  invoiceDetail: "Invoice detail",
  team: "Team",
  settings: "Settings",
  mobile: "Technician app",
  profile: "Profile",
};

function Shell() {
  const { state, set } = useApp();

  useEffect(() => {
    const t = setTimeout(() => set({ loading: false }), 750);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isTech = state.role === "Technician";
  const adminScreens = [
    "dashboard",
    "schedule",
    "customers",
    "customerDetail",
    "invoices",
    "invoiceDetail",
    "team",
    "settings",
  ];
  const denied = isTech && adminScreens.includes(state.screen);

  return (
    <div className="flex h-screen min-h-[760px] overflow-hidden bg-[#f4f3f1] text-[13px]">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col relative">
        {denied ? (
          <PermissionDenied />
        ) : state.screen === "dashboard" ? (
          <Dashboard />
        ) : state.screen === "schedule" ? (
          <Schedule />
        ) : (
          <ComingSoon title={SCREEN_TITLES[state.screen] ?? "This screen"} />
        )}
        {state.drawerId && <JobDrawer />}
        <Toast />
      </div>
    </div>
  );
}

export function ServiceFlowApp() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
