"use client";

import { useEffect } from "react";
import { AppProvider, useApp } from "@/lib/store";
import { Sidebar } from "./Sidebar";
import { PermissionDenied } from "./PermissionDenied";
import { Dashboard } from "./screens/Dashboard";
import { Schedule } from "./screens/Schedule";
import { Customers } from "./screens/Customers";
import { CustomerDetail } from "./screens/CustomerDetail";
import { Invoices } from "./screens/Invoices";
import { InvoiceDetail } from "./screens/InvoiceDetail";
import { Team } from "./screens/Team";
import { Settings } from "./screens/Settings";
import { MobileApp } from "./screens/mobile/MobileApp";
import { JobDrawer } from "./JobDrawer";
import { InviteModal } from "./InviteModal";
import { Toast } from "./Toast";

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
        ) : state.screen === "customers" ? (
          <Customers />
        ) : state.screen === "customerDetail" ? (
          <CustomerDetail />
        ) : state.screen === "invoices" ? (
          <Invoices />
        ) : state.screen === "invoiceDetail" ? (
          <InvoiceDetail />
        ) : state.screen === "team" ? (
          <Team />
        ) : state.screen === "settings" ? (
          <Settings />
        ) : (
          <MobileApp />
        )}
        {state.drawerId && <JobDrawer />}
        {state.inviteOpen && <InviteModal />}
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
