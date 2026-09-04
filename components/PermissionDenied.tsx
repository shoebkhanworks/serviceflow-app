"use client";

import { useRouter } from "next/navigation";
import { TENANTS } from "@/lib/data";
import { ROUTES } from "@/lib/routes";
import { useApp } from "@/lib/store";

export function PermissionDenied() {
  const { state, set } = useApp();
  const router = useRouter();
  const tenant = TENANTS[state.tenantIdx];

  return (
    <div className="flex-1 flex items-center justify-center p-10">
      <div className="max-w-[400px] text-center">
        <div className="w-[52px] h-[52px] rounded-2xl bg-[#fdeceb] text-[#9e2016] text-[22px] flex items-center justify-center mx-auto mb-4">
          ⚑
        </div>
        <div className="text-[17px] font-semibold tracking-[-0.01em] mb-[7px]">
          You don&apos;t have access to this page
        </div>
        <div className="text-[13px] leading-[1.65] text-[#6b6a66] mb-[18px]">
          Technician accounts can see today&apos;s jobs and their own profile. Ask a dispatcher at{" "}
          {tenant.name} if you need scheduling access.
        </div>
        <div className="flex gap-2 justify-center">
          <button
            type="button"
            onClick={() => {
              set({ mStep: "today" });
              router.push(ROUTES.mobile);
            }}
            className="text-white font-medium px-[14px] py-2 rounded-[7px] cursor-pointer text-[12.5px]"
            style={{ background: "var(--sf-accent)" }}
          >
            Go to Today
          </button>
          <button
            type="button"
            onClick={() => {
              set({ role: "Admin" });
              router.push(ROUTES.schedule);
            }}
            className="border border-[#e0dfda] px-[14px] py-2 rounded-[7px] cursor-pointer text-[12.5px] bg-white hover:bg-[#f7f6f4]"
          >
            Switch to admin
          </button>
        </div>
      </div>
    </div>
  );
}
