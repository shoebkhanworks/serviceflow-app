"use client";

import { useRouter } from "next/navigation";
import { CUSTOMER_HISTORY, CUSTOMER_NOTES } from "@/lib/data";
import { initialsOf, money } from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import { useApp } from "@/lib/store";
import { badgeStyle, statusOfCustomer, statusOfInvoice } from "@/lib/styles";

export function CustomerDetail({ id }: { id: string }) {
  const { state } = useApp();
  const router = useRouter();
  const cust = state.customers.find((c) => c.id === id) ?? state.customers[1] ?? state.customers[0];
  const custInvoices = state.invoices.filter((i) => i.cust === cust.name);
  const invoices = custInvoices.length ? custInvoices : state.invoices.slice(3, 5);

  const contact = [
    { label: "Phone", value: cust.phone },
    { label: "Email", value: cust.name.split(" ")[0].toLowerCase() + "@example.com" },
    { label: "Address", value: cust.addr },
    { label: "Preferred", value: "Weekday mornings, call before arriving" },
  ];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[13px]">
        <button
          type="button"
          onClick={() => router.push(ROUTES.customers)}
          className="text-[11.5px] text-[#6b6a66] cursor-pointer mb-2 hover:text-[#1c1c1a]"
        >
          ‹ Customers
        </button>
        <div className="flex items-center gap-3">
          <div className="w-[38px] h-[38px] rounded-full bg-[#eceae5] text-[#5c5b57] text-[13px] font-semibold flex items-center justify-center">
            {initialsOf(cust.name)}
          </div>
          <div>
            <div className="text-[15px] font-semibold tracking-[-0.015em]">{cust.name}</div>
            <div className="text-[11.5px] text-[#8a8983] mt-[2px]">
              Customer since {cust.since} · {cust.jobs} jobs
            </div>
          </div>
          <span style={badgeStyle(statusOfCustomer(cust.status))}>{cust.status}</span>
          <div className="flex-1" />
          <div
            className="text-white font-medium px-3 py-[7px] rounded-[7px] cursor-pointer text-[12.5px]"
            style={{ background: "var(--sf-accent)" }}
          >
            Book a job
          </div>
        </div>
      </div>

      <div className="px-5 pt-4 pb-[26px] grid gap-3 items-start" style={{ gridTemplateColumns: "1.35fr 1fr" }}>
        <div className="flex flex-col gap-3">
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
            <div className="text-[13px] font-semibold mb-3">Job history</div>
            {CUSTOMER_HISTORY.map((h, i) => (
              <div key={h.meta} className="flex gap-3">
                <div className="flex flex-col items-center flex-none w-3 pt-1">
                  <div className="w-[9px] h-[9px] rounded-full bg-white border-2 border-[#cfcec9] box-border shrink-0" />
                  {i !== CUSTOMER_HISTORY.length - 1 && (
                    <div className="w-px flex-1 bg-[#eeedea]" style={{ minHeight: 26 }} />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="text-[12.5px] font-medium">{h.service}</div>
                    <span style={badgeStyle(h.status)}>
                      {h.status === "progress" ? "In progress" : h.status === "complete" ? "Complete" : "Invoiced"}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[#8a8983] mt-[3px] leading-[1.6]">{h.meta}</div>
                  <div className="text-[11.5px] text-[#5c5b57] mt-1 leading-[1.6]">{h.note}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
            <div className="text-[13px] font-semibold mb-[9px]">Notes</div>
            {CUSTOMER_NOTES.map((n) => (
              <div key={n.by} className="border-l-2 border-[#eceae5] pl-[11px] py-[2px] mb-[11px]">
                <div className="text-[12.5px] leading-[1.65] text-[#33322f]">{n.text}</div>
                <div className="text-[11px] text-[#a3a29c] mt-1">{n.by}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
            <div className="text-[13px] font-semibold mb-[11px]">Contact</div>
            {contact.map((c) => (
              <div key={c.label} className="flex gap-[10px] py-[6px]">
                <div className="w-[70px] shrink-0 text-[11.5px] text-[#8a8983]">{c.label}</div>
                <div className="flex-1 text-[12.5px] leading-[1.55]">{c.value}</div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#e6e5e1] rounded-[8px] px-4 py-[15px]">
            <div className="flex items-baseline gap-2 mb-[11px]">
              <div className="text-[13px] font-semibold">Outstanding invoices</div>
              <div className="text-[11.5px] text-[#9e2016] font-medium">
                {cust.due ? money(cust.due) + " outstanding" : "Nothing outstanding"}
              </div>
            </div>
            {invoices.map((i) => (
              <button
                type="button"
                key={i.no}
                onClick={() => router.push(ROUTES.invoiceDetail(i.no))}
                className="w-full text-left flex items-center gap-[9px] py-2 border-t border-[#f3f2ef] cursor-pointer hover:opacity-75"
              >
                <div className="flex-1">
                  <div className="text-[12.5px] font-medium">{i.no}</div>
                  <div className="text-[11px] text-[#8a8983] mt-[2px]">{i.job} · issued {i.issued}</div>
                </div>
                <div className="text-[12.5px] font-semibold">{money(i.amount)}</div>
                <span style={badgeStyle(statusOfInvoice(i.status))}>
                  {i.status.charAt(0).toUpperCase() + i.status.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
