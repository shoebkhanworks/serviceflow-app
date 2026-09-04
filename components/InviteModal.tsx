"use client";

import { TENANTS } from "@/lib/data";
import { useApp } from "@/lib/store";
import type { Role } from "@/lib/types";

const ROLE_OPTIONS: { key: Role; label: string; sub: string }[] = [
  { key: "Admin", label: "Admin", sub: "Everything, including billing and settings" },
  { key: "Dispatcher", label: "Dispatcher", sub: "Schedule, customers and invoices" },
  { key: "Technician", label: "Technician", sub: "Their own jobs on mobile only" },
];

export function InviteModal() {
  const { state, set, say } = useApp();
  const tenant = TENANTS[state.tenantIdx];

  function close() {
    set({ inviteOpen: false });
  }

  function sendInvite() {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.inviteEmail)) {
      set({ inviteError: "Enter a valid work email address." });
      return;
    }
    set({ inviteOpen: false, inviteEmail: "" });
    say("Invite sent to " + state.inviteEmail);
  }

  return (
    <div className="absolute inset-0 z-[90] flex items-center justify-center">
      <div onClick={close} className="absolute inset-0 bg-[rgba(28,28,26,0.25)]" />
      <div className="relative w-[420px] bg-white rounded-[10px] shadow-[0_22px_54px_rgba(28,28,26,0.22)] p-5">
        <div className="text-[15px] font-semibold tracking-[-0.01em]">Invite a teammate</div>
        <div className="text-[12px] text-[#8a8983] mt-1">
          They&apos;ll get an email to set a password. Access is limited to {tenant.name}.
        </div>
        <div className="mt-4">
          <div className="text-[11.5px] text-[#6b6a66] mb-[5px]">Work email</div>
          <input
            value={state.inviteEmail}
            onChange={(e) => set({ inviteEmail: e.target.value, inviteError: "" })}
            placeholder="name@company.com"
            className="w-full border border-[#e6e5e1] rounded-[7px] px-[10px] py-2 text-[12.5px] font-inherit outline-none"
          />
          {state.inviteError && (
            <div className="text-[11.5px] text-[#9e2016] mt-[6px]">{state.inviteError}</div>
          )}
        </div>
        <div className="mt-[14px]">
          <div className="text-[11.5px] text-[#6b6a66] mb-[6px]">Role</div>
          <div className="flex flex-col gap-[7px]">
            {ROLE_OPTIONS.map((r) => {
              const on = state.inviteRole === r.key;
              return (
                <button
                  type="button"
                  key={r.key}
                  onClick={() => set({ inviteRole: r.key })}
                  role="radio"
                  aria-checked={on}
                  className="w-full text-left flex gap-[10px] items-start rounded-[8px] px-[11px] py-[9px] cursor-pointer"
                  style={{
                    border: `1px solid ${on ? "var(--sf-accent)" : "#e6e5e1"}`,
                    background: on ? "#f6f9fd" : "#fff",
                  }}
                >
                  <div
                    className="w-[14px] h-[14px] rounded-full bg-white box-border mt-[2px] shrink-0"
                    style={{ border: `4px solid ${on ? "var(--sf-accent)" : "#dcdbd7"}` }}
                  />
                  <div className="flex-1">
                    <div className="text-[12.5px] font-medium">{r.label}</div>
                    <div className="text-[11.5px] text-[#8a8983] mt-[2px]">{r.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-[18px]">
          <button
            type="button"
            onClick={close}
            className="border border-[#e0dfda] bg-white px-[13px] py-2 rounded-[7px] cursor-pointer text-[12.5px] hover:bg-[#f7f6f4]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={sendInvite}
            className="text-white font-medium px-[13px] py-2 rounded-[7px] cursor-pointer text-[12.5px]"
            style={{ background: "var(--sf-accent)" }}
          >
            Send invite
          </button>
        </div>
      </div>
    </div>
  );
}
