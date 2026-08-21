"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AppProvider, useApp } from "@/lib/store";
import { isAdminPath } from "@/lib/routes";
import { Sidebar } from "./Sidebar";
import { PermissionDenied } from "./PermissionDenied";
import { JobDrawer } from "./JobDrawer";
import { InviteModal } from "./InviteModal";
import { Toast } from "./Toast";

function Shell({ children }: { children: React.ReactNode }) {
  const { state, set } = useApp();
  const pathname = usePathname();

  useEffect(() => {
    const t = setTimeout(() => set({ loading: false }), 750);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isTech = state.role === "Technician";
  const denied = isTech && isAdminPath(pathname);

  return (
    <div className="flex h-screen min-h-[760px] overflow-hidden bg-[#f4f3f1] text-[13px]">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col relative">
        {denied ? <PermissionDenied /> : children}
        {state.drawerId && <JobDrawer />}
        {state.inviteOpen && <InviteModal />}
        <Toast />
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <Shell>{children}</Shell>
    </AppProvider>
  );
}
