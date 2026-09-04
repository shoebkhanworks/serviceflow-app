"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { STATUS, TENANTS } from "@/lib/data";
import { ROUTES } from "@/lib/routes";
import { useApp } from "@/lib/store";

const LINE_DATA = [42, 55, 48, 61, 58, 72, 66, 81];
const LINE_LABELS = ["23 Jun", "30 Jun", "7 Jul", "14 Jul", "21 Jul", "28 Jul", "4 Aug", "11 Aug"];

const DONUT_RAW = [
  { label: "AC Servicing", value: 34, color: "#1a56a8" },
  { label: "Leak Repair", value: 22, color: "#1f8a45" },
  { label: "Quarterly Pest Control", value: 18, color: "#7c3aed" },
  { label: "Deep Cleaning", value: 14, color: "#c2740b" },
  { label: "Boiler Service", value: 12, color: "#8a8983" },
];

const UTIL = [
  { name: "Ravi Kulkarni", pct: 92 },
  { name: "Aditya Sharma", pct: 85 },
  { name: "Sarah Mitchell", pct: 78 },
  { name: "Daniel Reyes", pct: 71 },
  { name: "Grace Okoye", pct: 64 },
];

function deltaStyle(up: boolean) {
  const s = up ? STATUS.complete : STATUS.overdue;
  return {
    background: s.bg,
    color: s.fg,
    fontSize: "10.5px",
    fontWeight: 600,
    padding: "1px 6px",
    borderRadius: "20px",
  };
}

export function Dashboard() {
  const { set } = useApp();
  const router = useRouter();
  const tenant = TENANTS[0];

  const { path, area, points } = useMemo(() => {
    const pts = LINE_DATA.map((v, i) => ({
      x: 14 + i * (572 / 7),
      y: 170 - (v / 90) * 150,
      label: LINE_LABELS[i],
    }));
    const p = pts.map((pt, i) => (i ? "L" : "M") + pt.x.toFixed(1) + " " + pt.y.toFixed(1)).join(" ");
    return { path: p, area: p + " L586 170 L14 170 Z", points: pts };
  }, []);

  const donut = useMemo(() => {
    const C = 2 * Math.PI * 52;
    const total = DONUT_RAW.reduce((a, d) => a + d.value, 0);
    const lengths = DONUT_RAW.map((d) => (d.value / total) * C);
    return DONUT_RAW.map((d, i) => ({
      ...d,
      dash: `${lengths[i].toFixed(1)} ${(C - lengths[i]).toFixed(1)}`,
      offset: (-lengths.slice(0, i).reduce((a, b) => a + b, 0)).toFixed(1),
    }));
  }, []);

  const stats = [
    { label: "Jobs completed this month", value: "218", delta: "+12%", note: "vs. July", up: true },
    { label: "Revenue billed", value: "₹18,42,500", delta: "+8%", note: "vs. July", up: true },
    { label: "Jobs in progress", value: "7", delta: "3 late", note: "running over", up: false },
    { label: "Overdue invoices", value: "₹21,500", delta: "2 invoices", note: "oldest 45 days", up: false },
  ];

  const attention = [
    {
      title: "4 jobs unassigned this week",
      sub: "Sanjay Gupta and Oliver Grant both asked for today",
      cta: "Open board",
      dot: STATUS.unassigned.dot,
      go: () => router.push(ROUTES.schedule),
    },
    {
      title: "2 invoices overdue",
      sub: "Helen Okafor ₹18,400 · 45 days · Laura Bennett ₹3,100",
      cta: "Chase",
      dot: STATUS.overdue.dot,
      go: () => {
        set({ invFilter: "overdue" });
        router.push(ROUTES.invoices);
      },
    },
    {
      title: "Scheduling conflict on Aditya Sharma",
      sub: "Tue 18 Aug, 09:30 — two jobs overlap by 15 min",
      cta: "Fix",
      dot: STATUS.overdue.dot,
      go: () => {
        set({ day: 1, view: "day" });
        router.push(ROUTES.schedule);
      },
    },
    {
      title: "Daniel Reyes marked off duty",
      sub: "8 jobs still on his column this week",
      cta: "Reassign",
      dot: STATUS.progress.dot,
      go: () => router.push(ROUTES.team),
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[14px] flex items-center gap-3">
        <div>
          <div className="text-[15px] font-semibold tracking-[-0.015em]">Dashboard</div>
          <div className="text-[11.5px] text-[#8a8983] mt-[2px]">August 2026 · {tenant.name}</div>
        </div>
        <div className="flex-1" />
        <div className="border border-[#e6e5e1] rounded-[7px] px-[11px] py-[6px] text-[12px] cursor-pointer bg-white hover:bg-[#f7f6f4]">
          Refresh
        </div>
      </div>

      <div className="px-5 pt-[18px] pb-[26px]">
        <div className="grid grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-white border border-[#e6e5e1] rounded-[8px] px-[15px] py-[14px]">
              <div className="text-[11.5px] text-[#6b6a66]">{s.label}</div>
              <div className="text-[24px] font-semibold tracking-[-0.025em] mt-[7px]">{s.value}</div>
              <div className="flex items-center gap-[6px] mt-2">
                <span style={deltaStyle(s.up)}>{s.delta}</span>
                <span className="text-[11px] text-[#a3a29c]">{s.note}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 mt-3" style={{ gridTemplateColumns: "1.55fr 1fr" }}>
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 pt-[15px] pb-2">
            <div className="flex items-baseline gap-[9px]">
              <div className="text-[13px] font-semibold">Jobs completed</div>
              <div className="text-[11.5px] text-[#8a8983]">Last 8 weeks</div>
            </div>
            <svg viewBox="0 0 600 190" className="w-full h-[200px] mt-[6px] overflow-visible">
              <line x1="0" y1="20" x2="600" y2="20" stroke="#f3f2ef" strokeWidth="1" />
              <line x1="0" y1="70" x2="600" y2="70" stroke="#f3f2ef" strokeWidth="1" />
              <line x1="0" y1="120" x2="600" y2="120" stroke="#f3f2ef" strokeWidth="1" />
              <line x1="0" y1="170" x2="600" y2="170" stroke="#e6e5e1" strokeWidth="1" />
              <path d={area} fill="rgba(26,86,168,0.07)" />
              <path d={path} fill="none" stroke="var(--sf-accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              {points.map((p) => (
                <circle key={p.label} cx={p.x} cy={p.y} r="3" fill="#fff" stroke="var(--sf-accent)" strokeWidth="2" />
              ))}
            </svg>
            <div className="flex justify-between py-[2px] pb-[10px]">
              {points.map((p) => (
                <div key={p.label} className="text-[10.5px] text-[#a3a29c]">
                  {p.label}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
            <div className="text-[13px] font-semibold">Jobs by service type</div>
            <div className="flex items-center gap-4 mt-[10px]">
              <svg viewBox="0 0 130 130" className="w-[126px] h-[126px] shrink-0 -rotate-90">
                <circle cx="65" cy="65" r="52" fill="none" stroke="#f3f2ef" strokeWidth="16" />
                {donut.map((d) => (
                  <circle
                    key={d.label}
                    cx="65"
                    cy="65"
                    r="52"
                    fill="none"
                    stroke={d.color}
                    strokeWidth="16"
                    strokeDasharray={d.dash}
                    strokeDashoffset={d.offset}
                  />
                ))}
              </svg>
              <div className="flex-1 flex flex-col gap-[7px]">
                {donut.map((d) => (
                  <div key={d.label} className="flex items-center gap-[7px]">
                    <div className="w-[9px] h-[9px] rounded-[3px] shrink-0" style={{ background: d.color }} />
                    <div className="flex-1 text-[11.5px] text-[#33322f]">{d.label}</div>
                    <div className="text-[11.5px] font-semibold">{d.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
            <div className="flex items-baseline gap-[9px]">
              <div className="text-[13px] font-semibold">Technician utilization</div>
              <div className="text-[11.5px] text-[#8a8983]">Billable hours vs. scheduled</div>
            </div>
            <div className="flex flex-col gap-[11px] mt-[14px]">
              {UTIL.map((u) => (
                <div key={u.name}>
                  <div className="flex justify-between text-[11.5px] mb-[5px]">
                    <span className="text-[#33322f]">{u.name}</span>
                    <span className="font-semibold">{u.pct}%</span>
                  </div>
                  <div className="h-[7px] bg-[#f3f2ef] rounded-[4px] overflow-hidden">
                    <div
                      className="h-full rounded-[4px]"
                      style={{
                        width: `${u.pct}%`,
                        background: u.pct > 88 ? STATUS.progress.dot : "var(--sf-accent)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 pt-[15px] pb-[6px]">
            <div className="text-[13px] font-semibold">Needs attention</div>
            <div className="mt-[10px]">
              {attention.map((a) => (
                <button
                  type="button"
                  key={a.title}
                  onClick={a.go}
                  className="w-full text-left flex items-center gap-[10px] py-[10px] px-[2px] border-b border-[#f3f2ef] cursor-pointer hover:bg-[#fbfbfa]"
                >
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: a.dot }} />
                  <div className="flex-1">
                    <div className="text-[12.5px] font-medium">{a.title}</div>
                    <div className="text-[11px] text-[#8a8983] mt-[2px]">{a.sub}</div>
                  </div>
                  <div className="text-[11.5px]" style={{ color: "var(--sf-accent)" }}>
                    {a.cta}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
