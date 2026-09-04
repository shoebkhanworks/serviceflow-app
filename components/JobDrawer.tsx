"use client";

import { useRouter } from "next/navigation";
import { DAYS, ITEMS, STATUS } from "@/lib/data";
import { dateLabel, dateLabelPlusDays, durLabel, hhmm } from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import { getConflicts, findPerson } from "@/lib/selectors";
import { useApp } from "@/lib/store";
import { badgeStyle, prioStyle } from "@/lib/styles";
import type { Invoice } from "@/lib/types";

export function JobDrawer() {
  const { state, set, moveJob, say } = useApp();
  const router = useRouter();
  const job = state.jobs.find((j) => j.id === state.drawerId);
  if (!job) return null;

  const conflicts = getConflicts(state.jobs);
  const tech = findPerson(job.tech, state.techs, state.staff);
  const other = conflicts[job.id] ? state.jobs.find((j) => j.id === conflicts[job.id]) : null;
  const done = job.status === "complete" || job.status === "invoiced";
  const started = done || job.status === "progress";
  const st = STATUS[job.status];

  const timeline = [
    { label: "Assigned", time: "17 Aug, 16:42", by: "Tom Whitaker (dispatcher)", on: true },
    {
      label: "Started on site",
      time: started ? dateLabel() + ", " + hhmm(job.start ?? 570) : "Not yet",
      by: started ? tech?.name ?? "—" : "Waiting on technician",
      on: started,
    },
    {
      label: "Completed",
      time: done ? dateLabel() + ", " + hhmm((job.start ?? 570) + job.dur + 15) : "Not yet",
      by: done ? (tech?.name ?? "—") + " · ran 15 min over" : "Pending",
      on: done,
    },
  ];

  function close() {
    set({ drawerId: null });
  }

  return (
    <div className="absolute inset-0 z-[80] flex justify-end">
      <div onClick={close} className="absolute inset-0 bg-[rgba(28,28,26,0.22)]" />
      <div className="relative w-[480px] h-full bg-white border-l border-[#e2e1dc] shadow-[-14px_0_40px_rgba(28,28,26,0.13)] flex flex-col animate-[sfSlideIn_.18s_ease-out]">
        <div className="px-[18px] pt-[15px] pb-[13px] border-b border-[#eeedea]">
          <div className="flex items-start gap-[10px]">
            <div className="flex-1">
              <div className="flex items-center gap-[9px]">
                <div className="text-[16px] font-semibold tracking-[-0.015em]">{job.cust}</div>
                <span style={badgeStyle(job.status)}>{st.label}</span>
              </div>
              <div className="text-[11.5px] text-[#8a8983] mt-1">
                {job.id} · {job.svc} · created 17 Aug 2026
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="w-7 h-7 rounded-[7px] border border-[#e6e5e1] flex items-center justify-center cursor-pointer text-[#6b6a66] hover:bg-[#f7f6f4]"
            >
              ✕
            </button>
          </div>
          {other && (
            <div className="mt-[11px] bg-[#fdeceb] border border-[#f6d5d1] rounded-[7px] px-[10px] py-2 text-[11.5px] text-[#9e2016] leading-[1.55]">
              Overlaps {other.cust} ({other.id}) on the same technician. Move one job or split it
              across the team.
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-[18px] pt-4 pb-5">
          <div className="flex gap-3">
            <div className="flex-1 border border-[#e6e5e1] rounded-[8px] px-3 py-[11px]">
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c]">Technician</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-7 h-7 rounded-full bg-[#e4eaf5] text-[#17457f] text-[10.5px] font-semibold flex items-center justify-center">
                  {tech?.initials ?? "—"}
                </div>
                <div>
                  <div className="text-[12.5px] font-medium">{tech?.name ?? "Not assigned"}</div>
                  <div className="text-[11px] text-[#8a8983] mt-px">
                    {tech?.role ?? "Drag onto the board to assign"}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 border border-[#e6e5e1] rounded-[8px] px-3 py-[11px]">
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c]">Scheduled window</div>
              <div className="text-[12.5px] font-medium mt-2">
                {job.start != null
                  ? `${DAYS[job.day]} Aug · ${hhmm(job.start)}–${hhmm(job.start + job.dur)}`
                  : "Unscheduled"}
              </div>
              <div className="text-[11px] text-[#8a8983] mt-[3px]">{durLabel(job.dur)} estimated</div>
            </div>
          </div>

          <div className="flex gap-3 mt-3 items-stretch">
            <div className="flex-1 border border-[#e6e5e1] rounded-[8px] px-3 py-[11px]">
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c]">Address</div>
              <div className="text-[12.5px] leading-[1.6] mt-[7px]">{job.addr}</div>
              <div className="text-[11.5px] mt-[7px] cursor-pointer" style={{ color: "var(--sf-accent)" }}>
                Open directions
              </div>
            </div>
            <div className="w-[132px] shrink-0 border border-[#e6e5e1] rounded-[8px] overflow-hidden flex items-center justify-center [background-image:repeating-linear-gradient(135deg,#eceae5_0_8px,#f4f3f1_8px_16px)]">
              <div className="font-mono text-[10px] text-[#8a8983] bg-white px-[6px] py-px rounded">map</div>
            </div>
          </div>

          <div className="mt-[18px] flex gap-[22px]">
            <div className="flex-1">
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[6px]">Problem</div>
              <div className="text-[12.5px] leading-[1.65] text-[#33322f]">{job.desc}</div>
            </div>
            <div className="w-[110px] shrink-0">
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[6px]">Priority</div>
              <span style={prioStyle(job.prio)}>{job.prio}</span>
            </div>
          </div>

          <div className="mt-5">
            <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[11px]">Status timeline</div>
            {timeline.map((t, i) => (
              <div key={t.label} className="flex gap-[11px]">
                <div className="flex flex-col items-center flex-none w-3 pt-[3px]">
                  <div
                    className="w-[10px] h-[10px] rounded-full box-border"
                    style={{
                      background: t.on ? st.dot : "#fff",
                      border: `2px solid ${t.on ? st.dot : "#dcdbd7"}`,
                    }}
                  />
                  {i !== 2 && <div className="w-px flex-1 bg-[#eeedea]" style={{ minHeight: 22 }} />}
                </div>
                <div className="flex-1 pb-[14px]">
                  <div className="flex items-baseline gap-2">
                    <div
                      className="text-[12.5px] font-medium"
                      style={{ color: t.on ? "#1c1c1a" : "#a3a29c" }}
                    >
                      {t.label}
                    </div>
                    <div className="text-[11px] text-[#a3a29c]">{t.time}</div>
                  </div>
                  <div className="text-[11.5px] text-[#8a8983] mt-[2px]">{t.by}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2">
            <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[9px]">Photos</div>
            <div className="grid grid-cols-3 gap-2">
              {["before", "before 2", done ? "after" : "awaiting"].map((label) => (
                <div
                  key={label}
                  className="aspect-[4/3] border border-[#e6e5e1] rounded-[7px] flex items-end p-[6px] [background-image:repeating-linear-gradient(135deg,#eceae5_0_8px,#f4f3f1_8px_16px)]"
                >
                  <div className="font-mono text-[9.5px] bg-white px-[5px] py-px rounded text-[#5c5b57]">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {job.signed && (
            <div className="mt-4">
              <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[9px]">
                Customer signature
              </div>
              <div className="border border-[#e6e5e1] rounded-[7px] px-3 py-[10px] flex items-center gap-[14px]">
                <div
                  className="text-[24px] text-[#33322f] -rotate-3"
                  style={{ fontFamily: "'Segoe Script','Bradley Hand',cursive" }}
                >
                  {job.cust}
                </div>
                <div className="ml-auto text-[11px] text-[#8a8983] text-right leading-[1.5]">
                  Signed on site
                  <br />
                  {dateLabel()}, {hhmm((job.start ?? 570) + job.dur + 15)}
                </div>
              </div>
            </div>
          )}

          <div className="mt-5">
            <div className="text-[11px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[9px]">
              Labour and parts
            </div>
            <div className="border border-[#e6e5e1] rounded-[8px] overflow-hidden">
              {ITEMS.map((it) => (
                <div
                  key={it.name}
                  className="grid gap-0 px-3 py-[9px] border-b border-[#f3f2ef] text-[12px] items-center"
                  style={{ gridTemplateColumns: "2.2fr .5fr .8fr .9fr" }}
                >
                  <div>
                    <div>{it.name}</div>
                    <div className="text-[10.5px] text-[#a3a29c] mt-[2px]">{it.kind}</div>
                  </div>
                  <div className="text-right text-[#5c5b57]">{it.qty}</div>
                  <div className="text-right text-[#5c5b57]">{it.rate}</div>
                  <div className="text-right font-medium">{it.amount}</div>
                </div>
              ))}
              <div className="flex justify-between px-3 py-[10px] bg-[#fbfbfa] text-[12.5px]">
                <div className="font-medium">Total</div>
                <div className="font-semibold">₹2,740</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#eeedea] px-[18px] py-3 flex gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              moveJob(job.id, { status: "complete" });
              say("Job marked complete");
            }}
            className="text-white font-medium px-[13px] py-2 rounded-[7px] cursor-pointer text-[12.5px]"
            style={{ background: "var(--sf-accent)" }}
          >
            Mark complete
          </button>
          <button
            type="button"
            onClick={() => {
              const existing = state.invoices.find((i) => i.job === job.id);
              if (existing) {
                set({ drawerId: null });
                router.push(ROUTES.invoiceDetail(existing.no));
                say("Opened existing invoice for this job");
                return;
              }
              const no = state.invPrefix + state.invNext;
              const newInvoice: Invoice = {
                no,
                cust: job.cust,
                job: job.id,
                amount: 0,
                issued: dateLabel(),
                due: dateLabelPlusDays(14),
                status: "draft",
                svc: job.svc,
                tech: tech?.name ?? "Unassigned",
                jobDate: job.start != null ? `${dateLabel()}, ${hhmm(job.start)}` : dateLabel(),
              };
              set({
                drawerId: null,
                invoices: [newInvoice, ...state.invoices],
                invNext: String(Number(state.invNext) + 1).padStart(state.invNext.length, "0"),
              });
              router.push(ROUTES.invoiceDetail(no));
              say("Draft invoice created");
            }}
            className="border border-[#e0dfda] bg-white px-[13px] py-2 rounded-[7px] cursor-pointer text-[12.5px] hover:bg-[#f7f6f4]"
          >
            Generate invoice
          </button>
          <button
            type="button"
            onClick={() => say("Pick a technician column, or drag the card")}
            className="border border-[#e0dfda] bg-white px-[13px] py-2 rounded-[7px] cursor-pointer text-[12.5px] hover:bg-[#f7f6f4]"
          >
            Reassign
          </button>
          <button
            type="button"
            onClick={() => say("Drag the card to a new time slot")}
            className="border border-[#e0dfda] bg-white px-[13px] py-2 rounded-[7px] cursor-pointer text-[12.5px] hover:bg-[#f7f6f4]"
          >
            Reschedule
          </button>
        </div>
      </div>
    </div>
  );
}
