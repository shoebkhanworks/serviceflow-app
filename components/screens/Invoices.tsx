"use client";

import { useMemo } from "react";
import { INVOICES } from "@/lib/data";
import { money } from "@/lib/format";
import { useApp } from "@/lib/store";
import { badgeStyle, statusOfInvoice } from "@/lib/styles";

const TABS = ["all", "draft", "sent", "paid", "overdue"];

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

export function Invoices() {
  const { state, set, say } = useApp();

  const rows = useMemo(
    () => INVOICES.filter((i) => state.invFilter === "all" || i.status === state.invFilter),
    [state.invFilter]
  );
  const empty = rows.length === 0;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[14px] flex items-center gap-[10px]">
        <div className="text-[15px] font-semibold tracking-[-0.015em]">Invoices</div>
        <div className="text-[11.5px] text-[#8a8983]">₹21,500 overdue · ₹7,320 awaiting payment</div>
        <div className="flex-1" />
        <div className="flex bg-[#f4f3f1] rounded-[7px] p-[2px]">
          {TABS.map((t) => (
            <div key={t} onClick={() => set({ invFilter: t })} style={tabStyle(state.invFilter === t)}>
              {t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
            </div>
          ))}
        </div>
        <div
          onClick={() => say("Saved")}
          className="text-white font-medium px-3 py-[6px] rounded-[7px] cursor-pointer text-[12.5px]"
          style={{ background: "var(--sf-accent)" }}
        >
          + New invoice
        </div>
      </div>

      <div className="px-5 pt-4 pb-[26px]">
        <div className="bg-white border border-[#e6e5e1] rounded-[8px] overflow-hidden">
          <div
            className="grid px-[14px] py-[9px] bg-[#fbfbfa] border-b border-[#eeedea] text-[11px] uppercase tracking-[0.05em] text-[#8a8983]"
            style={{ gridTemplateColumns: "1fr 1.4fr 1.1fr .9fr .9fr .8fr" }}
          >
            <div>Invoice</div>
            <div>Customer</div>
            <div>Job</div>
            <div>Amount</div>
            <div>Issued</div>
            <div>Status</div>
          </div>
          {rows.map((i) => (
            <div
              key={i.no}
              onClick={() => set({ screen: "invoiceDetail", invoiceId: i.no })}
              className="grid items-center px-[14px] border-b border-[#f3f2ef] text-[12.5px] cursor-pointer leading-[1.6] hover:bg-[#fbfbfa]"
              style={{ gridTemplateColumns: "1fr 1.4fr 1.1fr .9fr .9fr .8fr", padding: "11px 14px" }}
            >
              <div className="font-medium">{i.no}</div>
              <div className="text-[#33322f]">{i.cust}</div>
              <div className="text-[#5c5b57]">{i.job}</div>
              <div className="font-semibold">{money(i.amount)}</div>
              <div className="text-[#5c5b57]">{i.issued}</div>
              <div>
                <span style={badgeStyle(statusOfInvoice(i.status))}>
                  {i.status.charAt(0).toUpperCase() + i.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
          {empty && (
            <div className="text-center py-14 px-5">
              <div className="w-10 h-10 mx-auto mb-3 rounded-[10px] bg-[#f3f2ef] text-[#a3a29c] flex items-center justify-center text-[16px]">
                ₹
              </div>
              <div className="text-[13px] font-semibold mb-[5px]">Nothing here</div>
              <div className="text-[12px] text-[#8a8983] mb-[14px]">
                No {state.invFilter === "all" ? "" : state.invFilter} invoices right now.
              </div>
              <div
                onClick={() => set({ invFilter: "all" })}
                className="inline-block border border-[#e0dfda] rounded-[6px] px-[11px] py-[6px] text-[12px] cursor-pointer hover:bg-[#f7f6f4]"
              >
                Show all invoices
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
