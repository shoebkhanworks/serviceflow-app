"use client";

import { useState } from "react";
import { NOTIF_PREFS_SEED, TENANT_DATA, TENANTS, WORKING_HOURS_SEED } from "@/lib/data";
import { nextSeq } from "@/lib/selectors";
import type { ServiceType } from "@/lib/types";
import { useApp } from "@/lib/store";
import { knobStyle, switchStyle } from "@/lib/styles";

const PALETTE = ["#1a56a8", "#1f8a45", "#7c3aed", "#c2740b", "#c8372a", "#8a8983"];

export function Settings() {
  const { state, dispatch, set, say } = useApp();
  const tenant = TENANTS[state.tenantIdx];
  const [colorIdx, setColorIdx] = useState(5);

  function addService() {
    const n = state.newService.trim();
    if (!n) return;
    const service: ServiceType = {
      name: n,
      meta: "60 min default · set a base price",
      color: PALETTE[colorIdx % PALETTE.length],
    };
    dispatch({ type: "addService", service });
    setColorIdx((i) => i + 1);
    say(n + " added to service types");
  }

  function resetDemoData() {
    if (!window.confirm("Reset all data for " + tenant.name + " back to the demo defaults? This discards any changes made this session.")) {
      return;
    }
    const data = TENANT_DATA[state.tenantIdx];
    set({
      jobs: data.jobs,
      customers: data.customers,
      invoices: data.invoices,
      techs: data.techs,
      staff: data.staff,
      services: data.serviceTypes,
      company: data.companyFields,
      invPrefix: data.invPrefix,
      invNext: data.invNext,
      hours: WORKING_HOURS_SEED,
      notifs: NOTIF_PREFS_SEED,
      teamActive: {},
      jobSeq: nextSeq(data.jobs.map((j) => j.id)),
      custSeq: nextSeq(data.customers.map((c) => c.id)),
    });
    say("Reset to demo data");
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[14px] flex items-center gap-[10px]">
        <div>
          <div className="text-[15px] font-semibold tracking-[-0.015em]">Settings</div>
          <div className="text-[11.5px] text-[#8a8983] mt-[2px]">Applies to {tenant.name} only</div>
        </div>
        <div className="flex-1" />
        <button
          type="button"
          onClick={resetDemoData}
          className="border border-[#e0dfda] bg-white px-[13px] py-[7px] rounded-[7px] cursor-pointer text-[12.5px] text-[#6b6a66] hover:bg-[#f7f6f4]"
        >
          Reset to demo data
        </button>
        <button
          type="button"
          onClick={() => say("Settings saved")}
          className="text-white font-medium px-[13px] py-[7px] rounded-[7px] cursor-pointer text-[12.5px]"
          style={{ background: "var(--sf-accent)" }}
        >
          Save changes
        </button>
      </div>

      <div className="px-5 pt-4 pb-[30px] grid grid-cols-2 gap-3 items-start">
        <div className="bg-white border border-[#e6e5e1] rounded-[8px] p-4">
          <div className="text-[13px] font-semibold mb-[3px]">Company profile</div>
          <div className="text-[11.5px] text-[#8a8983] mb-[14px]">
            Shown on invoices and customer notifications.
          </div>
          {state.company.map((f, i) => (
            <div key={f.label} className="mb-[11px]">
              <div className="text-[11.5px] text-[#6b6a66] mb-[5px]">{f.label}</div>
              <input
                value={f.value}
                onChange={(e) => dispatch({ type: "updateCompanyField", index: i, value: e.target.value })}
                className="w-full border border-[#e6e5e1] rounded-[7px] px-[10px] py-[7px] text-[12.5px] font-inherit outline-none"
              />
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#e6e5e1] rounded-[8px] p-4">
          <div className="text-[13px] font-semibold mb-[3px]">Service types</div>
          <div className="text-[11.5px] text-[#8a8983] mb-[13px]">
            Your own list — these drive job forms, filters and reports.
          </div>
          {state.services.map((s, i) => (
            <div key={s.name} className="flex items-center gap-[10px] py-2 border-b border-[#f3f2ef]">
              <div className="w-[9px] h-[9px] rounded-[3px] shrink-0" style={{ background: s.color }} />
              <div className="flex-1">
                <div className="text-[12.5px] font-medium">{s.name}</div>
                <div className="text-[11px] text-[#8a8983] mt-[2px]">{s.meta}</div>
              </div>
              <button
                type="button"
                onClick={() => say("Editing " + s.name)}
                className="text-[11.5px] text-[#6b6a66] cursor-pointer px-[6px] py-[3px] hover:text-[#1c1c1a]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: "removeService", index: i });
                  say(s.name + " removed");
                }}
                className="text-[11.5px] text-[#9e2016] cursor-pointer px-[6px] py-[3px] hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex gap-2 mt-3">
            <input
              value={state.newService}
              onChange={(e) => set({ newService: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === "Enter") addService();
              }}
              placeholder="e.g. Chimney Cleaning"
              className="flex-1 border border-[#e6e5e1] rounded-[7px] px-[10px] py-[7px] text-[12.5px] font-inherit outline-none"
            />
            <button
              type="button"
              onClick={addService}
              className="border border-[#e0dfda] bg-white px-3 py-[7px] rounded-[7px] cursor-pointer text-[12.5px] whitespace-nowrap hover:bg-[#f7f6f4]"
            >
              Add type
            </button>
          </div>
          {state.services.length === 0 && (
            <div className="text-center pt-6 pb-[6px] px-[10px]">
              <div className="text-[12.5px] font-semibold mb-1">No service types yet</div>
              <div className="text-[11.5px] text-[#8a8983]">
                Add your first one above — jobs need a type before you can schedule them.
              </div>
            </div>
          )}
        </div>

        <div className="bg-white border border-[#e6e5e1] rounded-[8px] p-4">
          <div className="text-[13px] font-semibold mb-[13px]">Working hours</div>
          {state.hours.map((w, i) => (
            <div key={w.day} className="flex items-center gap-[10px] py-[7px] border-b border-[#f6f5f3]">
              <div className="w-11 text-[12px] text-[#33322f]">{w.day}</div>
              <button
                type="button"
                role="switch"
                aria-checked={w.on}
                aria-label={`${w.day} working hours ${w.on ? "on" : "off"}`}
                onClick={() => dispatch({ type: "toggleHour", index: i })}
                style={switchStyle(w.on)}
              >
                <div style={knobStyle} />
              </button>
              <div className="flex-1 text-[12px] text-[#6b6a66]">{w.hours}</div>
              <div className="text-[11.5px] text-[#a3a29c]">{w.note}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] p-4">
            <div className="text-[13px] font-semibold mb-[13px]">Notifications</div>
            {state.notifs.map((n, i) => (
              <div key={n.label} className="flex items-start gap-[11px] py-2">
                <button
                  type="button"
                  role="switch"
                  aria-checked={n.on}
                  aria-label={n.label}
                  onClick={() => dispatch({ type: "toggleNotif", index: i })}
                  style={switchStyle(n.on)}
                >
                  <div style={knobStyle} />
                </button>
                <div className="flex-1">
                  <div className="text-[12.5px] font-medium">{n.label}</div>
                  <div className="text-[11.5px] text-[#8a8983] mt-[2px] leading-[1.55]">{n.sub}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] p-4">
            <div className="text-[13px] font-semibold mb-[3px]">Invoice numbering</div>
            <div className="text-[11.5px] text-[#8a8983] mb-[13px]">
              Next invoice will be <strong className="text-[#33322f]">{state.invPrefix}{state.invNext}</strong>
            </div>
            <div className="flex gap-[10px]">
              <div className="flex-1">
                <div className="text-[11.5px] text-[#6b6a66] mb-[5px]">Prefix</div>
                <input
                  value={state.invPrefix}
                  onChange={(e) => set({ invPrefix: e.target.value })}
                  className="w-full border border-[#e6e5e1] rounded-[7px] px-[10px] py-[7px] text-[12.5px] font-inherit outline-none"
                />
              </div>
              <div className="flex-1">
                <div className="text-[11.5px] text-[#6b6a66] mb-[5px]">Next number</div>
                <input
                  value={state.invNext}
                  onChange={(e) => set({ invNext: e.target.value })}
                  className="w-full border border-[#e6e5e1] rounded-[7px] px-[10px] py-[7px] text-[12.5px] font-inherit outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
