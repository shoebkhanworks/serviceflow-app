"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { initialsOf } from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import { useApp } from "@/lib/store";
import { badgeStyle, statusOfCustomer } from "@/lib/styles";
import type { Customer } from "@/lib/types";

export function Customers() {
  const { state, set, say } = useApp();
  const router = useRouter();

  const rows = useMemo(() => {
    const q = state.search.trim().toLowerCase();
    return state.customers.filter((c) => {
      const okQ = !q || (c.name + c.phone + c.addr).toLowerCase().includes(q);
      const okF =
        state.custFilter === "all" ||
        (state.custFilter === "Overdue" ? c.due > 0 : c.status === state.custFilter);
      return okQ && okF;
    });
  }, [state.customers, state.search, state.custFilter]);

  function addCustomer() {
    const id = `c${state.custSeq}`;
    const newCustomer: Customer = {
      id,
      name: "New customer",
      phone: "",
      addr: "",
      jobs: 0,
      last: "—",
      status: "Active",
      since: "Aug 2026",
      due: 0,
    };
    set({ customers: [...state.customers, newCustomer], custSeq: state.custSeq + 1 });
    router.push(ROUTES.customerDetail(id));
    say("Customer added");
  }

  const empty = !state.loading && rows.length === 0;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[14px] flex items-center gap-[10px]">
        <div className="text-[15px] font-semibold tracking-[-0.015em]">Customers</div>
        <div className="text-[11.5px] text-[#8a8983]">{state.customers.length} total</div>
        <div className="flex-1" />
        <input
          value={state.search}
          onChange={(e) => set({ search: e.target.value })}
          placeholder="Search name, phone or address"
          className="border border-[#e6e5e1] rounded-[7px] px-[10px] py-[6px] text-[12px] font-inherit w-[250px] outline-none"
        />
        <select
          value={state.custFilter}
          onChange={(e) => set({ custFilter: e.target.value })}
          className="border border-[#e6e5e1] rounded-[7px] px-2 py-[6px] text-[12px] font-inherit bg-white"
        >
          <option value="all">All customers</option>
          <option value="Active">Active</option>
          <option value="On hold">On hold</option>
          <option value="Overdue">Has overdue invoice</option>
        </select>
        <button
          type="button"
          onClick={addCustomer}
          className="text-white font-medium px-3 py-[6px] rounded-[7px] cursor-pointer text-[12.5px]"
          style={{ background: "var(--sf-accent)" }}
        >
          + New customer
        </button>
      </div>

      <div className="px-5 pt-4 pb-[26px]">
        <div className="bg-white border border-[#e6e5e1] rounded-[8px] overflow-hidden">
          <div
            className="grid px-[14px] py-[9px] bg-[#fbfbfa] border-b border-[#eeedea] text-[11px] uppercase tracking-[0.05em] text-[#8a8983]"
            style={{ gridTemplateColumns: "1.5fr 1fr 2fr .7fr 1fr .9fr" }}
          >
            <div>Customer</div>
            <div>Phone</div>
            <div>Address</div>
            <div>Jobs</div>
            <div>Last service</div>
            <div>Status</div>
          </div>

          {state.loading ? (
            <div className="px-[14px] py-3 flex flex-col gap-[11px]">
              <div className="sf-skel h-[15px] w-[70%]" />
              <div className="sf-skel h-[15px] w-[88%]" />
              <div className="sf-skel h-[15px] w-[62%]" />
              <div className="sf-skel h-[15px] w-[80%]" />
              <div className="sf-skel h-[15px] w-[74%]" />
            </div>
          ) : (
            rows.map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => router.push(ROUTES.customerDetail(c.id))}
                className="w-full text-left grid items-center px-[14px] border-b border-[#f3f2ef] text-[12.5px] cursor-pointer leading-[1.6] hover:bg-[#fbfbfa]"
                style={{ gridTemplateColumns: "1.5fr 1fr 2fr .7fr 1fr .9fr", padding: "11px 14px" }}
              >
                <div className="flex items-center gap-[9px] min-w-0">
                  <div className="w-[26px] h-[26px] rounded-full bg-[#eceae5] text-[#5c5b57] text-[10px] font-semibold flex items-center justify-center shrink-0">
                    {initialsOf(c.name)}
                  </div>
                  <div className="font-medium whitespace-nowrap overflow-hidden text-ellipsis">{c.name}</div>
                </div>
                <div className="text-[#5c5b57]">{c.phone}</div>
                <div className="text-[#5c5b57] whitespace-nowrap overflow-hidden text-ellipsis pr-[14px]">
                  {c.addr}
                </div>
                <div className="text-[#5c5b57]">{c.jobs}</div>
                <div className="text-[#5c5b57]">{c.last}</div>
                <div>
                  <span style={badgeStyle(statusOfCustomer(c.status))}>{c.status}</span>
                </div>
              </button>
            ))
          )}

          {empty && (
            <div className="text-center py-14 px-5">
              <div className="w-10 h-10 mx-auto mb-3 rounded-[10px] bg-[#f3f2ef] text-[#a3a29c] flex items-center justify-center text-[16px]">
                ⌕
              </div>
              <div className="text-[13px] font-semibold mb-[5px]">No customers match “{state.search}”</div>
              <div className="text-[12px] text-[#8a8983] mb-[14px]">
                Try a shorter search, or clear the status filter.
              </div>
              <button
                type="button"
                onClick={() => set({ search: "", custFilter: "all" })}
                className="inline-block border border-[#e0dfda] rounded-[6px] px-[11px] py-[6px] text-[12px] cursor-pointer hover:bg-[#f7f6f4]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
