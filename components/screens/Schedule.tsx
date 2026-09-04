"use client";

import { useMemo } from "react";
import { DAY_END, DAY_START, PX_PER_HOUR, STATUS } from "@/lib/data";
import { dayTabLabel, durLabel, hhmm, weekDates, weekRangeLabel } from "@/lib/format";
import { findPerson, getConflicts, visibleJobs } from "@/lib/selectors";
import { useApp } from "@/lib/store";
import { prioStyle } from "@/lib/styles";
import type { Job } from "@/lib/types";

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

export function Schedule() {
  const { state, set, moveJob, say } = useApp();
  const conflicts = useMemo(() => getConflicts(state.jobs), [state.jobs]);
  const vis = useMemo(
    () => visibleJobs(state.jobs, state.filterTech, state.filterService),
    [state.jobs, state.filterTech, state.filterService]
  );

  const hours: string[] = [];
  for (let h = DAY_START; h < DAY_END; h++) hours.push(hhmm(h * 60));

  const inSeedWeek = state.weekOffset === 0;
  const days = useMemo(() => weekDates(state.weekOffset), [state.weekOffset]);
  const dayLabels = days.map(dayTabLabel);

  const unassigned = state.jobs.filter((j) => !j.tech);

  const dayJobs = inSeedWeek ? vis.filter((j) => j.day === state.day && j.start != null) : [];
  const confBannerJobs = inSeedWeek ? state.jobs.filter((j) => conflicts[j.id] && j.day === state.day) : [];
  const conflictBanner =
    confBannerJobs.length < 2
      ? ""
      : `${confBannerJobs[0].cust} and ${confBannerJobs[1].cust} overlap on ${
          findPerson(confBannerJobs[0].tech, state.techs, state.staff)?.name.split(" ")[0]
        }’s column — ${hhmm(confBannerJobs[1].start ?? 0)} starts before ${hhmm(
          (confBannerJobs[0].start ?? 0) + confBannerJobs[0].dur
        )}.`;

  function autoFix() {
    if (confBannerJobs.length < 2) return;
    const [a, b] = confBannerJobs;
    const later = (b.start ?? 0) >= (a.start ?? 0) ? b : a;
    const earlier = later === b ? a : b;
    moveJob(later.id, { start: (earlier.start ?? 0) + earlier.dur });
    say(`${later.cust} moved to ${hhmm((earlier.start ?? 0) + earlier.dur)}`);
  }

  function slotKey(colId: string, m: number) {
    return `${colId}:${m}`;
  }

  function handleDrop(colId: string, m: number) {
    const id = state.dragId;
    if (!id) return;
    const patch =
      state.view === "day"
        ? { tech: colId, start: m, day: state.day }
        : { day: Number(colId.slice(1)), start: m };
    moveJob(id, patch);
    set({ hoverKey: null, dragId: null });
    const label =
      state.view === "day"
        ? findPerson(colId, state.techs, state.staff)?.name.split(" ")[0]
        : dayLabels[Number(colId.slice(1))];
    say(`Moved to ${label} at ${hhmm(m)}`);
  }

  function addJob() {
    const id = `JOB-${state.jobSeq}`;
    const newJob: Job = {
      id,
      cust: "New customer",
      svc: state.services[0]?.name ?? "General service",
      tech: null,
      day: state.day,
      start: null,
      dur: 60,
      status: "unassigned",
      prio: "Normal",
      addr: "",
      phone: "",
      desc: "No details added yet.",
      want: "Any day",
      signed: false,
    };
    set({ jobs: [...state.jobs, newJob], jobSeq: state.jobSeq + 1 });
    say("New job drafted and added to the unassigned queue");
  }

  type Column = {
    id: string;
    title: string;
    sub: string;
    initials: string;
    avatarBg: string;
    avatarColor: string;
    avatarRadius: string;
    jobs: Job[];
    empty: boolean;
  };

  let columns: Column[];
  if (state.view === "day") {
    columns = state.techs
      .filter((t) => state.filterTech === "all" || t.id === state.filterTech)
      .map((t) => {
        const jobs = dayJobs.filter((j) => j.tech === t.id);
        return {
          id: t.id,
          title: t.name,
          sub: jobs.length ? `${jobs.length} jobs · ${durLabel(jobs.reduce((a, j) => a + j.dur, 0))}` : "Free all day",
          initials: t.initials,
          avatarBg: t.active ? "#e4eaf5" : "#f0efec",
          avatarColor: t.active ? "#17457f" : "#8a8983",
          avatarRadius: "50%",
          jobs,
          empty: jobs.length === 0,
        };
      });
  } else {
    columns = dayLabels.map((d, i) => {
      const jobs = inSeedWeek ? vis.filter((j) => j.day === i && j.start != null) : [];
      return {
        id: "d" + i,
        title: d,
        sub: jobs.length ? `${jobs.length} jobs` : "Nothing booked",
        initials: String(i + 17),
        avatarBg: i === state.day ? "var(--sf-accent)" : "#f0efec",
        avatarColor: i === state.day ? "#fff" : "#8a8983",
        avatarRadius: "7px",
        jobs,
        empty: jobs.length === 0,
      };
    });
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="bg-white border-b border-[#e6e5e1] px-4 pt-[11px]">
        <div className="flex items-center gap-[10px] flex-wrap">
          <div className="text-[15px] font-semibold tracking-[-0.015em]">Schedule</div>
          <div className="flex items-center gap-[2px] ml-[6px]">
            <button
              type="button"
              onClick={() => set({ weekOffset: state.weekOffset - 1 })}
              aria-label="Previous week"
              className="w-[26px] h-[26px] border border-[#e6e5e1] rounded-[6px] flex items-center justify-center cursor-pointer text-[#5c5b57] hover:bg-[#f7f6f4]"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => set({ weekOffset: state.weekOffset + 1 })}
              aria-label="Next week"
              className="w-[26px] h-[26px] border border-[#e6e5e1] rounded-[6px] flex items-center justify-center cursor-pointer text-[#5c5b57] hover:bg-[#f7f6f4] ml-1"
            >
              ›
            </button>
          </div>
          <div className="text-[13px] font-medium">{weekRangeLabel(state.weekOffset)}</div>
          <button
            type="button"
            onClick={() => set({ day: 1, view: "day", weekOffset: 0 })}
            className="border border-[#e6e5e1] rounded-[6px] px-[9px] py-1 text-[12px] cursor-pointer text-[#5c5b57] hover:bg-[#f7f6f4]"
          >
            Today
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-[6px] px-[9px] py-1 border border-[#e6e5e1] rounded-[20px] bg-[#fbfbfa]">
            <div className="w-[6px] h-[6px] rounded-full bg-[#1f8a45] animate-[sfPulse_1.9s_ease-in-out_infinite]" />
            <span className="text-[11px] text-[#5c5b57]">Live · synced just now</span>
          </div>
          <div className="flex bg-[#f4f3f1] rounded-[7px] p-[2px]">
            <button type="button" onClick={() => set({ view: "day" })} style={tabStyle(state.view === "day")}>
              Day
            </button>
            <button type="button" onClick={() => set({ view: "week" })} style={tabStyle(state.view === "week")}>
              Week
            </button>
          </div>
          <select
            value={state.filterTech}
            onChange={(e) => set({ filterTech: e.target.value })}
            className="border border-[#e6e5e1] rounded-[7px] px-2 py-[5px] text-[12px] font-inherit bg-white text-[#33322f]"
          >
            <option value="all">All technicians</option>
            {state.techs.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <select
            value={state.filterService}
            onChange={(e) => set({ filterService: e.target.value })}
            className="border border-[#e6e5e1] rounded-[7px] px-2 py-[5px] text-[12px] font-inherit bg-white text-[#33322f]"
          >
            <option value="all">All services</option>
            {state.services.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addJob}
            className="text-white font-medium px-3 py-[6px] rounded-[7px] cursor-pointer text-[12.5px] hover:opacity-90"
            style={{ background: "var(--sf-accent)" }}
          >
            + New job
          </button>
        </div>
        <div className="flex gap-1 pt-[11px] pb-[9px]">
          {dayLabels.map((d, i) => {
            const count = inSeedWeek ? vis.filter((j) => j.day === i && j.start != null).length : 0;
            const on = i === state.day && state.view === "day";
            return (
              <button
                type="button"
                key={d}
                onClick={() => set({ day: i, view: "day" })}
                aria-pressed={on}
                className="px-[11px] py-[5px] rounded-[7px] text-[12px] cursor-pointer"
                style={{
                  border: `1px solid ${on ? "#d5d4cf" : "transparent"}`,
                  background: on ? "#f4f3f1" : "transparent",
                }}
              >
                <span className="font-medium">{d}</span>
                <span className="text-[#a3a29c] text-[10.5px] ml-[5px]">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {conflictBanner && (
        <div className="bg-[#fdeceb] border-b border-[#f6d5d1] px-4 py-2 flex items-center gap-[9px]">
          <span className="text-[#c8372a] text-[13px]">⚠</span>
          <span className="text-[12.5px] text-[#9e2016]">{conflictBanner}</span>
          <button
            type="button"
            onClick={autoFix}
            className="ml-auto border border-[#f0c3bd] bg-white text-[#9e2016] rounded-[6px] px-[9px] py-1 text-[11.5px] cursor-pointer hover:bg-[#fff6f5]"
          >
            Move later job to next slot
          </button>
        </div>
      )}

      <div className="flex-1 min-h-0 flex">
        {/* unassigned queue */}
        <div className="w-[250px] shrink-0 bg-[#faf9f7] border-r border-[#e6e5e1] flex flex-col">
          <div className="px-[13px] pt-3 pb-[9px] border-b border-[#eeedea]">
            <div className="flex items-baseline gap-[7px]">
              <div className="text-[12.5px] font-semibold">Unassigned</div>
              <div className="text-[11px] text-[#8a8983]">{unassigned.length} waiting</div>
            </div>
            <div className="text-[11px] text-[#8a8983] mt-[3px]">Drag onto a technician column to schedule.</div>
          </div>
          <div className="flex-1 overflow-y-auto p-[10px]">
            {state.loading ? (
              <div className="flex flex-col gap-2">
                <div className="sf-skel h-[66px]" />
                <div className="sf-skel h-[66px]" />
                <div className="sf-skel h-[66px]" />
              </div>
            ) : unassigned.length > 0 ? (
              <div className="flex flex-col gap-2">
                {unassigned.map((u) => (
                  <button
                    type="button"
                    key={u.id}
                    draggable
                    onDragStart={() => set({ dragId: u.id })}
                    onDragEnd={() => set({ dragId: null, hoverKey: null })}
                    onClick={() => set({ drawerId: u.id })}
                    className="w-full text-left bg-white border border-[#e2e1dc] rounded-[7px] px-[11px] py-[10px] cursor-grab hover:border-[#cfcec9]"
                    style={{ borderLeft: `3px solid ${STATUS.unassigned.line}` }}
                  >
                    <div className="flex items-center justify-between gap-[6px]">
                      <div className="font-semibold text-[12px]">{u.cust}</div>
                      <div style={prioStyle(u.prio)}>{u.prio}</div>
                    </div>
                    <div className="text-[11.5px] text-[#5c5b57] mt-[3px]">{u.svc}</div>
                    <div className="text-[11px] text-[#8a8983] mt-[5px] whitespace-nowrap overflow-hidden text-ellipsis">
                      {u.addr}
                    </div>
                    <div className="flex items-center gap-[7px] mt-[7px] text-[10.5px] text-[#8a8983]">
                      <span>{u.id}</span>
                      <span>·</span>
                      <span>{durLabel(u.dur)}</span>
                      <span>·</span>
                      <span>{u.want ?? "Any day"}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-[34px] px-3">
                <div className="w-[38px] h-[38px] mx-auto mb-[11px] rounded-[10px] bg-[#eceae5] text-[#8a8983] flex items-center justify-center text-[16px]">
                  ✓
                </div>
                <div className="text-[12.5px] font-semibold mb-[5px]">Queue is clear</div>
                <div className="text-[11.5px] text-[#8a8983] leading-[1.6] mb-3">
                  Every job this week has a technician.
                </div>
                <button
                  type="button"
                  onClick={addJob}
                  className="inline-block border border-[#e0dfda] bg-white rounded-[6px] px-[10px] py-[5px] text-[11.5px] cursor-pointer hover:bg-[#f7f6f4]"
                >
                  Add a job
                </button>
              </div>
            )}
          </div>
        </div>

        {/* board */}
        <div className="flex-1 min-w-0 bg-white overflow-auto relative">
          {state.loading ? (
            <div className="p-[14px] flex gap-[10px]">
              <div className="sf-skel w-14 h-[620px]" />
              <div className="sf-skel flex-1 h-[620px]" />
              <div className="sf-skel flex-1 h-[620px]" />
              <div className="sf-skel flex-1 h-[620px]" />
              <div className="sf-skel flex-1 h-[620px]" />
            </div>
          ) : (
            <div className="min-w-[820px]">
              <div className="flex sticky top-0 z-20 bg-white border-b border-[#e6e5e1]">
                <div className="w-[58px] shrink-0" />
                {columns.map((col) => (
                  <div key={col.id} className="flex-1 min-w-0 px-[10px] py-[9px] border-l border-[#eeedea]">
                    <div className="flex items-center gap-[7px]">
                      <div
                        className="w-[25px] h-[25px] flex items-center justify-center text-[10px] font-semibold shrink-0"
                        style={{ background: col.avatarBg, color: col.avatarColor, borderRadius: col.avatarRadius }}
                      >
                        {col.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[12px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                          {col.title}
                        </div>
                        <div className="text-[10.5px] text-[#8a8983]">{col.sub}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex">
                <div className="w-[58px] shrink-0 bg-[#fcfcfb] border-r border-[#eeedea]">
                  {hours.map((h) => (
                    <div
                      key={h}
                      className="h-[60px] text-[10.5px] text-[#a3a29c] text-right pt-[2px] pr-[7px] border-b border-[#f3f2ef]"
                    >
                      {h}
                    </div>
                  ))}
                </div>
                {columns.map((col) => (
                  <div key={col.id} className="flex-1 min-w-0 relative border-l border-[#eeedea]">
                    {Array.from({ length: (DAY_END - DAY_START) * 2 }).map((_, i) => {
                      const m = DAY_START * 60 + i * 30;
                      const key = slotKey(col.id, m);
                      return (
                        <div
                          key={key}
                          onDragOver={(e) => {
                            e.preventDefault();
                            if (state.hoverKey !== key) set({ hoverKey: key });
                          }}
                          onDragLeave={() => {
                            if (state.hoverKey === key) set({ hoverKey: null });
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            handleDrop(col.id, m);
                          }}
                          className="h-[30px] border-b border-[#f3f2ef]"
                          style={{ background: state.hoverKey === key ? "rgba(26,86,168,0.07)" : "transparent" }}
                        />
                      );
                    })}
                    {col.jobs.map((j) => {
                      const st = STATUS[j.status];
                      const isConf = !!conflicts[j.id];
                      const showTech = state.view === "week";
                      const techLabel = showTech
                        ? findPerson(j.tech, state.techs, state.staff)
                          ? `${findPerson(j.tech, state.techs, state.staff)!.initials} · ${j.svc}`
                          : j.svc
                        : j.svc;
                      return (
                        <button
                          type="button"
                          key={j.id}
                          draggable
                          onDragStart={() => set({ dragId: j.id })}
                          onDragEnd={() => set({ dragId: null, hoverKey: null })}
                          onClick={() => set({ drawerId: j.id })}
                          className="absolute text-left box-border overflow-hidden cursor-grab flex flex-col hover:brightness-[.985]"
                          style={{
                            left: 4,
                            right: 5,
                            top: (((j.start ?? 0) - DAY_START * 60) / 60) * PX_PER_HOUR,
                            height: (j.dur / 60) * PX_PER_HOUR - 4,
                            background: st.tint,
                            border: isConf ? `1.5px solid ${STATUS.overdue.dot}` : `1px solid ${st.bg}`,
                            borderLeft: `3px solid ${st.line}`,
                            borderRadius: 6,
                            padding: "6px 8px",
                          }}
                        >
                          <div className="flex items-center gap-[5px]">
                            <div
                              className="w-[6px] h-[6px] rounded-full shrink-0"
                              style={{ background: st.dot }}
                            />
                            <div className="font-semibold text-[11.5px] whitespace-nowrap overflow-hidden text-ellipsis">
                              {j.cust}
                            </div>
                          </div>
                          <div className="text-[11px] text-[#5c5b57] mt-[2px] whitespace-nowrap overflow-hidden text-ellipsis">
                            {techLabel}
                          </div>
                          <div className="text-[10.5px] text-[#8a8983] mt-auto">
                            {hhmm(j.start ?? 0)}–{hhmm((j.start ?? 0) + j.dur)}
                          </div>
                          {isConf && (
                            <div className="absolute top-[5px] right-[6px] text-[#c8372a] text-[11px]">⚠</div>
                          )}
                        </button>
                      );
                    })}
                    {col.empty && (
                      <div className="absolute top-[150px] left-3 right-3 text-center text-[#a3a29c] text-[11.5px] leading-[1.6]">
                        No jobs
                        <br />
                        Drop one here
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
