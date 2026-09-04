"use client";

import { useMemo, useRef } from "react";
import { STATUS } from "@/lib/data";
import { durLabel, hhmm } from "@/lib/format";
import { useApp } from "@/lib/store";
import { badgeStyle } from "@/lib/styles";

const STEP_TABS = [
  { key: "today", label: "List" },
  { key: "detail", label: "Job" },
  { key: "photos", label: "Photos" },
  { key: "sign", label: "Signature" },
  { key: "confirm", label: "Done" },
];

const SHOT_LABELS = ["before · sink", "before · pipe", "after"];

const PROFILE_STATS = [
  { label: "Jobs this week", value: "9" },
  { label: "On-time rate", value: "94%" },
  { label: "Hours logged", value: "31" },
  { label: "Avg. job time", value: "1 h 12" },
];

function tabStyle(on: boolean) {
  return {
    padding: "4px 12px",
    borderRadius: "5px",
    fontSize: "12px",
    cursor: "pointer" as const,
    fontWeight: on ? 600 : 400,
    background: on ? "#fff" : "transparent",
    color: on ? "#1c1c1a" : "#6b6a66",
    boxShadow: on ? "0 1px 2px rgba(28,28,26,.09)" : "none",
  };
}

function bigBtnStyle(bg: string, color: string, border?: string) {
  return {
    flex: 1,
    height: "52px",
    borderRadius: "11px",
    background: bg,
    color,
    border: border ?? "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer" as const,
  };
}

export function MobileApp() {
  const { state, set, moveJob, say } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  const mobileTech = "Sarah Mitchell";

  const mjSource = useMemo(
    () => state.jobs.filter((j) => j.day === 1 && j.tech === "t2" && j.start != null),
    [state.jobs]
  );
  const mobileJobs = mjSource.length ? mjSource : state.jobs.slice(0, 3);
  const mj = state.jobs.find((j) => j.id === state.mJobId) ?? state.jobs[1];

  const mobileSummary = `${mobileJobs.length} jobs · ${durLabel(
    mjSource.reduce((a, j) => a + j.dur, 0) || 120
  )}`;

  function pointerPos(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height };
  }

  function sigDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = canvasRef.current;
    if (!c) return;
    drawing.current = true;
    c.setPointerCapture(e.pointerId);
    const ctx = c.getContext("2d")!;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#1c1c1a";
    const { x, y } = pointerPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    if (!state.sigDrawn) set({ sigDrawn: true });
  }
  function sigMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const { x, y } = pointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  function sigUp() {
    drawing.current = false;
  }
  function clearSig() {
    const c = canvasRef.current;
    if (c) c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    set({ sigDrawn: false });
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#eeedea]">
      <div className="px-5 py-4 flex items-center gap-3 bg-white border-b border-[#e6e5e1]">
        <div>
          <div className="text-[15px] font-semibold tracking-[-0.015em]">Technician app</div>
          <div className="text-[11.5px] text-[#8a8983] mt-[2px]">
            Signed in as {mobileTech} · 390 × 844
          </div>
        </div>
        <div className="flex-1" />
        <div className="flex bg-[#f4f3f1] rounded-[7px] p-[2px]">
          {STEP_TABS.map((s) => (
            <button
              type="button"
              key={s.key}
              onClick={() => set({ mStep: s.key })}
              aria-pressed={state.mStep === s.key}
              style={tabStyle(state.mStep === s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center px-5 pt-[26px] pb-10">
        <div className="w-[390px] h-[790px] bg-white rounded-[38px] border-[9px] border-[#17171a] shadow-[0_18px_44px_rgba(28,28,26,0.22)] overflow-hidden flex flex-col relative">
          <div className="h-10 shrink-0 flex items-center justify-between px-[22px] text-[12px] font-semibold text-[#1c1c1a]">
            <span>9:41</span>
            <span className="tracking-[0.08em] text-[#5c5b57]">▮▮▮ ⌁ 82%</span>
          </div>

          {state.mStep === "today" && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="px-[18px] pt-[6px] pb-3">
                <div className="text-[22px] font-semibold tracking-[-0.02em]">Today</div>
                <div className="text-[13px] text-[#6b6a66] mt-[3px]">Tue 18 Aug · {mobileSummary}</div>
              </div>
              <div className="flex-1 overflow-y-auto px-[14px] pb-4 flex flex-col gap-[11px]">
                {mobileJobs.map((j) => (
                  <button
                    type="button"
                    key={j.id}
                    onClick={() => set({ mJobId: j.id, mStep: "detail" })}
                    className="w-full text-left border border-[#e6e5e1] rounded-[13px] px-[15px] py-[14px] cursor-pointer bg-white"
                    style={{ borderLeft: `4px solid ${STATUS[j.status].line}` }}
                  >
                    <div className="flex items-center gap-[9px]">
                      <div className="text-[15px] font-semibold tracking-[-0.01em]">{hhmm(j.start ?? 0)}</div>
                      <div className="text-[12.5px] text-[#8a8983]">{durLabel(j.dur)}</div>
                      <div className="flex-1" />
                      <span style={badgeStyle(j.status)}>{STATUS[j.status].label}</span>
                    </div>
                    <div className="text-[16px] font-semibold mt-[9px] tracking-[-0.01em]">{j.cust}</div>
                    <div className="text-[14px] text-[#33322f] mt-[3px]">{j.svc}</div>
                    <div className="text-[13px] text-[#6b6a66] mt-2 leading-[1.5]">{j.addr}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {state.mStep === "detail" && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="px-4 pt-1 pb-3 flex items-center gap-[10px] border-b border-[#eeedea]">
                <button
                  type="button"
                  onClick={() => set({ mStep: "today" })}
                  aria-label="Back to today"
                  className="w-[38px] h-[38px] rounded-[10px] border border-[#e6e5e1] flex items-center justify-center text-[16px] cursor-pointer text-[#33322f]"
                >
                  ‹
                </button>
                <div className="flex-1 text-[13px] text-[#8a8983]">{mj.id}</div>
                <span style={badgeStyle(mj.status)}>{STATUS[mj.status].label}</span>
              </div>
              <div className="flex-1 overflow-y-auto px-4 pt-4 pb-5">
                <div className="text-[20px] font-semibold tracking-[-0.015em]">{mj.cust}</div>
                <div className="text-[15px] text-[#33322f] mt-1">{mj.svc}</div>
                <div className="text-[14px] text-[#6b6a66] mt-[10px] leading-[1.55]">
                  Tue 18 Aug · {hhmm(mj.start ?? 570)}–{hhmm((mj.start ?? 570) + mj.dur)}
                  <br />
                  {mj.addr}
                </div>
                <div className="grid grid-cols-2 gap-[10px] mt-4">
                  <button
                    type="button"
                    onClick={() => say("Calling " + mj.cust)}
                    className="h-[52px] rounded-[10px] border border-[#e0dfda] flex items-center justify-center gap-2 text-[15px] font-medium cursor-pointer bg-white"
                  >
                    ☎ Call customer
                  </button>
                  <button
                    type="button"
                    onClick={() => say("Opening directions")}
                    className="h-[52px] rounded-[10px] border border-[#e0dfda] flex items-center justify-center gap-2 text-[15px] font-medium cursor-pointer bg-white"
                  >
                    ➤ Directions
                  </button>
                </div>
                <div className="mt-4 rounded-[10px] overflow-hidden border border-[#e6e5e1]">
                  <div className="h-[104px] flex items-center justify-center [background-image:repeating-linear-gradient(135deg,#eceae5_0_9px,#f4f3f1_9px_18px)]">
                    <div className="font-mono text-[11px] text-[#8a8983] bg-white px-2 py-[3px] rounded">
                      map thumbnail
                    </div>
                  </div>
                </div>
                <div className="mt-[18px]">
                  <div className="text-[12px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[7px]">Problem</div>
                  <div className="text-[14px] leading-[1.6] text-[#33322f]">{mj.desc}</div>
                </div>
                <div className="mt-[18px] flex gap-[10px]">
                  <div className="flex-1 border border-[#e6e5e1] rounded-[10px] px-3 py-[11px]">
                    <div className="text-[12px] text-[#8a8983]">Priority</div>
                    <div className="text-[14px] font-medium mt-[3px]">{mj.prio}</div>
                  </div>
                  <div className="flex-1 border border-[#e6e5e1] rounded-[10px] px-3 py-[11px]">
                    <div className="text-[12px] text-[#8a8983]">Est. duration</div>
                    <div className="text-[14px] font-medium mt-[3px]">{durLabel(mj.dur)}</div>
                  </div>
                </div>
              </div>
              <div className="px-4 pt-3 pb-4 border-t border-[#eeedea] bg-white flex gap-[10px]">
                <button
                  type="button"
                  onClick={() => {
                    moveJob(mj.id, { status: "progress" });
                    say("Started — customer notified you are on site");
                  }}
                  style={bigBtnStyle("#fff", "#33322f", "1px solid #e0dfda")}
                >
                  {mj.status === "progress" ? "Running · pause" : "Start job"}
                </button>
                <button type="button" onClick={() => set({ mStep: "photos" })} style={bigBtnStyle("var(--sf-accent)", "#fff")}>
                  Complete job
                </button>
              </div>
            </div>
          )}

          {state.mStep === "photos" && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="px-4 pt-1 pb-3 flex items-center gap-[10px] border-b border-[#eeedea]">
                <button
                  type="button"
                  onClick={() => set({ mStep: "detail" })}
                  aria-label="Back to job"
                  className="w-[38px] h-[38px] rounded-[10px] border border-[#e6e5e1] flex items-center justify-center text-[16px] cursor-pointer"
                >
                  ‹
                </button>
                <div className="flex-1">
                  <div className="text-[15px] font-semibold">Add photos</div>
                  <div className="text-[12.5px] text-[#8a8983] mt-px">Step 1 of 3</div>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                <button
                  type="button"
                  onClick={() => {
                    set({ shots: Math.min(3, state.shots + 1) });
                    say("Photo added");
                  }}
                  className="w-full h-[190px] rounded-xl bg-[#17171a] flex flex-col items-center justify-center gap-3 cursor-pointer"
                >
                  <div className="w-[58px] h-[58px] rounded-full border-[3px] border-white flex items-center justify-center text-white text-[20px]">
                    ◉
                  </div>
                  <div className="text-[#cfcec9] text-[13px]">Tap to capture</div>
                </button>
                <div className="text-[12px] uppercase tracking-[0.06em] text-[#a3a29c] my-[18px]">
                  Captured · {state.shots} of 3
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SHOT_LABELS.slice(0, state.shots).map((label) => (
                    <div
                      key={label}
                      className="aspect-square rounded-[9px] border border-[#e6e5e1] flex items-end p-[6px] [background-image:repeating-linear-gradient(135deg,#eceae5_0_8px,#f4f3f1_8px_16px)]"
                    >
                      <div className="font-mono text-[10px] bg-white px-[5px] py-px rounded text-[#5c5b57]">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                {state.shots === 0 && (
                  <div className="border border-dashed border-[#dcdbd7] rounded-[10px] px-4 py-[26px] text-center">
                    <div className="text-[13.5px] font-semibold mb-1">No photos yet</div>
                    <div className="text-[13px] text-[#8a8983] leading-[1.55]">
                      Office needs one before and one after shot for warranty claims.
                    </div>
                  </div>
                )}
              </div>
              <div className="px-4 pt-3 pb-4 border-t border-[#eeedea]">
                <button type="button" onClick={() => set({ mStep: "sign" })} style={bigBtnStyle("var(--sf-accent)", "#fff")}>
                  Next: signature
                </button>
              </div>
            </div>
          )}

          {state.mStep === "sign" && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="px-4 pt-1 pb-3 flex items-center gap-[10px] border-b border-[#eeedea]">
                <button
                  type="button"
                  onClick={() => set({ mStep: "photos" })}
                  aria-label="Back to photos"
                  className="w-[38px] h-[38px] rounded-[10px] border border-[#e6e5e1] flex items-center justify-center text-[16px] cursor-pointer"
                >
                  ‹
                </button>
                <div className="flex-1">
                  <div className="text-[15px] font-semibold">Customer signature</div>
                  <div className="text-[12.5px] text-[#8a8983] mt-px">Step 2 of 3</div>
                </div>
                <button type="button" onClick={clearSig} className="text-[13px] text-[#6b6a66] cursor-pointer p-[6px]">
                  Clear
                </button>
              </div>
              <div className="flex-1 p-4 flex flex-col">
                <div className="text-[14px] text-[#33322f] leading-[1.55]">
                  Ask {mj.cust} to sign below to confirm the work is done.
                </div>
                <div className="flex-1 mt-[14px] border border-[#e0dfda] rounded-xl bg-[#fcfcfb] relative overflow-hidden">
                  <canvas
                    ref={canvasRef}
                    width={326}
                    height={380}
                    onPointerDown={sigDown}
                    onPointerMove={sigMove}
                    onPointerUp={sigUp}
                    className="w-full h-full block cursor-crosshair"
                    style={{ touchAction: "none" }}
                  />
                  {!state.sigDrawn && (
                    <div className="absolute left-0 right-0 bottom-5 text-center text-[13px] text-[#c3c2bd] pointer-events-none">
                      Sign here
                    </div>
                  )}
                  <div className="absolute left-6 right-6 bottom-[52px] border-b border-dashed border-[#dcdbd7]" />
                </div>
              </div>
              <div className="px-4 pt-3 pb-4 border-t border-[#eeedea]">
                <button
                  type="button"
                  onClick={() => {
                    moveJob(mj.id, { status: "complete", signed: state.sigDrawn });
                    set({ mStep: "confirm" });
                  }}
                  style={bigBtnStyle(
                    state.sigDrawn ? "var(--sf-accent)" : "#fff",
                    state.sigDrawn ? "#fff" : "#33322f",
                    state.sigDrawn ? "none" : "1px solid #e0dfda"
                  )}
                >
                  {state.sigDrawn ? "Save signature" : "Skip — customer not present"}
                </button>
              </div>
            </div>
          )}

          {state.mStep === "confirm" && (
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex-1 overflow-y-auto px-[18px] py-[26px]">
                <div className="w-[52px] h-[52px] rounded-full bg-[#e8f4ec] text-[#14652f] text-[22px] flex items-center justify-center">
                  ✓
                </div>
                <div className="text-[21px] font-semibold tracking-[-0.02em] mt-4">Job complete</div>
                <div className="text-[14px] text-[#6b6a66] mt-[6px] leading-[1.55]">
                  {mj.cust} · {mj.svc}
                  <br />
                  Finished 11:24, ran 15 min over.
                </div>
                <div className="mt-5 border border-[#e6e5e1] rounded-xl overflow-hidden">
                  {[
                    { label: "Time on site", value: `${hhmm(mj.start ?? 570)}–11:24 · 1 h 54 min` },
                    { label: "Photos", value: `${state.shots} attached` },
                    { label: "Signature", value: state.sigDrawn ? "Captured on site" : "Not captured" },
                    { label: "Parts used", value: "2 × tail connector, 1 × sealant" },
                    {
                      label: "Notes",
                      value: "Replaced worn connector. Advised customer to watch the joint for a week.",
                    },
                  ].map((r) => (
                    <div key={r.label} className="flex gap-3 px-[14px] py-3 border-b border-[#f3f2ef]">
                      <div className="w-24 shrink-0 text-[13px] text-[#8a8983]">{r.label}</div>
                      <div className="flex-1 text-[13.5px] text-[#1c1c1a]">{r.value}</div>
                    </div>
                  ))}
                </div>
                <div className="text-[13px] text-[#8a8983] mt-[14px] leading-[1.6]">
                  The office gets this straight away and can invoice from it.
                </div>
              </div>
              <div className="px-4 pt-3 pb-4 border-t border-[#eeedea] flex flex-col gap-[9px]">
                <button
                  type="button"
                  onClick={() => {
                    set({ mStep: "today" });
                    say("Sent to office · JOB-2430 is next at 14:30");
                  }}
                  style={bigBtnStyle("var(--sf-accent)", "#fff")}
                >
                  Submit and next job
                </button>
                <button
                  type="button"
                  onClick={() => set({ mStep: "detail" })}
                  className="h-[50px] rounded-[11px] border border-[#e0dfda] flex items-center justify-center text-[15px] cursor-pointer"
                >
                  Back to job
                </button>
              </div>
            </div>
          )}

          {state.mStep === "profile" && (
            <div className="flex-1 min-h-0 overflow-y-auto px-[18px] pt-2 pb-5">
              <div className="text-[22px] font-semibold tracking-[-0.02em]">Profile</div>
              <div className="flex items-center gap-[13px] mt-[18px]">
                <div className="w-14 h-14 rounded-full bg-[#e4eaf5] text-[#17457f] text-[17px] font-semibold flex items-center justify-center">
                  SM
                </div>
                <div>
                  <div className="text-[16px] font-semibold">{mobileTech}</div>
                  <div className="text-[13px] text-[#6b6a66] mt-[2px]">HVAC Lead · Nordwind Home Services</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-[10px] mt-[18px]">
                {PROFILE_STATS.map((p) => (
                  <div key={p.label} className="border border-[#e6e5e1] rounded-[11px] px-[14px] py-[13px]">
                    <div className="text-[12.5px] text-[#8a8983]">{p.label}</div>
                    <div className="text-[19px] font-semibold mt-[5px] tracking-[-0.02em]">{p.value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-[18px] border border-[#e6e5e1] rounded-[11px] overflow-hidden">
                {[
                  { label: "Van stock", value: "12 items low", msg: "Van stock list" },
                  { label: "Timesheet", value: "Week to 22 Aug", msg: "Timesheet opened" },
                  { label: "Notifications", value: "On", msg: "Notification settings" },
                  { label: "Sign out", value: "", msg: "Signed out" },
                ].map((r) => (
                  <button
                    type="button"
                    key={r.label}
                    onClick={() => say(r.msg)}
                    className="w-full text-left flex items-center gap-[10px] px-[14px] py-[15px] border-b border-[#f3f2ef] cursor-pointer"
                  >
                    <div className="flex-1 text-[14.5px]">{r.label}</div>
                    <div className="text-[13px] text-[#8a8983]">{r.value}</div>
                    <div className="text-[#c3c2bd]">›</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="h-[68px] shrink-0 border-t border-[#eeedea] flex pt-[6px] pb-[10px] bg-white">
            {[
              { key: "today", label: "Today", icon: "◱" },
              { key: "upcoming", label: "Upcoming", icon: "▤" },
              { key: "profile", label: "Profile", icon: "☺" },
            ].map((t) => {
              const on =
                (t.key === "today" && ["today", "detail", "photos", "sign", "confirm"].includes(state.mStep)) ||
                state.mStep === t.key;
              return (
                <button
                  type="button"
                  key={t.key}
                  onClick={() => set({ mStep: t.key === "upcoming" ? "today" : t.key })}
                  aria-pressed={on}
                  className="flex-1 flex flex-col items-center justify-center gap-[3px] cursor-pointer"
                  style={{ color: on ? "var(--sf-accent)" : "#a3a29c" }}
                >
                  <div className="text-[17px]">{t.icon}</div>
                  <div className="text-[11px] font-medium">{t.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
