"use client";

import { STATUS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { switchStyle, knobStyle } from "@/lib/styles";

export function Team() {
  const { state, dispatch, say } = useApp();
  const MEMBERS = [...state.techs, ...state.staff];
  const offDuty = MEMBERS.filter(
    (m) => (state.teamActive[m.id] !== undefined ? state.teamActive[m.id] : m.active) === false
  ).length;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[14px] flex items-center gap-[10px]">
        <div className="text-[15px] font-semibold tracking-[-0.015em]">Team</div>
        <div className="text-[11.5px] text-[#8a8983]">
          {state.techs.length} technicians · {state.staff.length} office · {offDuty} off duty
        </div>
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => dispatch({ type: "set", patch: { inviteOpen: true, inviteError: "" } })}
          className="text-white font-medium px-3 py-[6px] rounded-[7px] cursor-pointer text-[12.5px]"
          style={{ background: "var(--sf-accent)" }}
        >
          Invite teammate
        </button>
      </div>

      <div className="px-5 pt-4 pb-[26px] grid grid-cols-3 gap-3">
        {MEMBERS.map((m) => {
          const on = state.teamActive[m.id] !== undefined ? state.teamActive[m.id] : m.active;
          const role = m.role === "Admin" || m.role === "Dispatcher" ? m.role : "Technician";
          const rc = role === "Admin" ? STATUS.invoiced : role === "Dispatcher" ? STATUS.scheduled : STATUS.complete;
          return (
            <div key={m.id} className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
              <div className="flex items-center gap-[11px]">
                <div
                  className="w-[34px] h-[34px] rounded-full text-[12px] font-semibold flex items-center justify-center shrink-0"
                  style={{ background: on ? "#e4eaf5" : "#f0efec", color: on ? "#17457f" : "#8a8983" }}
                >
                  {m.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                    {m.name}
                  </div>
                  <div className="text-[11.5px] text-[#8a8983] mt-[2px]">{m.phone}</div>
                </div>
                <span
                  className="text-[10.5px] font-semibold px-2 py-[2px] rounded-[20px] whitespace-nowrap"
                  style={{ background: rc.bg, color: rc.fg }}
                >
                  {role}
                </span>
              </div>
              <div className="flex flex-wrap gap-[5px] mt-3">
                {m.skills.map((s) => (
                  <div key={s} className="bg-[#f4f3f1] text-[#5c5b57] text-[11px] px-2 py-[3px] rounded-[20px]">
                    {s}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-[10px] mt-[13px] pt-3 border-t border-[#f3f2ef]">
                <div className="flex-1">
                  <div className="text-[11.5px] text-[#8a8983]">This week</div>
                  <div className="text-[12.5px] font-medium mt-[2px]">{m.week}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`${m.name} ${on ? "active" : "off duty"}`}
                  onClick={() => {
                    dispatch({ type: "toggleTeam", id: m.id });
                    say(m.name.split(" ")[0] + (on ? " set to off duty" : " back on duty"));
                  }}
                  style={switchStyle(on)}
                >
                  <div style={knobStyle} />
                </button>
                <div className="text-[11.5px] text-[#6b6a66] w-11">{on ? "Active" : "Off duty"}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
