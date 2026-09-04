"use client";

import { useRouter } from "next/navigation";
import { ITEMS, TENANTS } from "@/lib/data";
import { money } from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import { useApp } from "@/lib/store";
import { badgeStyle, statusOfInvoice } from "@/lib/styles";

export function InvoiceDetail({ no }: { no: string }) {
  const { state, say } = useApp();
  const router = useRouter();
  const inv = state.invoices.find((i) => i.no === no) ?? state.invoices[0];
  const cust = state.customers.find((c) => c.name === inv.cust) ?? state.customers[1] ?? state.customers[0];
  const tenant = TENANTS[state.tenantIdx];

  const subtotal = inv.amount;
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-[#e6e5e1] px-5 py-[13px]">
        <button
          type="button"
          onClick={() => router.push(ROUTES.invoices)}
          className="text-[11.5px] text-[#6b6a66] cursor-pointer mb-2 hover:text-[#1c1c1a]"
        >
          ‹ Invoices
        </button>
        <div className="flex items-center gap-[11px]">
          <div className="text-[15px] font-semibold tracking-[-0.015em]">{inv.no}</div>
          <span style={badgeStyle(statusOfInvoice(inv.status))}>
            {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
          </span>
          <div className="flex-1" />
          <button
            type="button"
            onClick={() => say("Invoice emailed to " + inv.cust)}
            className="text-white font-medium px-3 py-[7px] rounded-[7px] cursor-pointer text-[12.5px]"
            style={{ background: "var(--sf-accent)" }}
          >
            Send by email
          </button>
          <button
            type="button"
            onClick={() => say(inv.no + " marked paid")}
            className="border border-[#e0dfda] bg-white px-3 py-[7px] rounded-[7px] cursor-pointer text-[12.5px] hover:bg-[#f7f6f4]"
          >
            Mark paid
          </button>
          <button
            type="button"
            onClick={() => say("PDF downloaded")}
            className="border border-[#e0dfda] bg-white px-3 py-[7px] rounded-[7px] cursor-pointer text-[12.5px] hover:bg-[#f7f6f4]"
          >
            Download PDF
          </button>
        </div>
      </div>

      <div className="p-5 flex justify-center">
        <div className="w-full max-w-[720px] bg-white border border-[#e6e5e1] rounded-[8px] px-[34px] pt-8 pb-[30px]">
          <div className="flex justify-between items-start pb-5 border-b border-[#eeedea]">
            <div>
              <div className="text-[15px] font-semibold">{tenant.name}</div>
              <div className="text-[11.5px] text-[#6b6a66] leading-[1.7] mt-[5px]">
                {tenant.address}
                <br />
                GSTIN 29AABCS1429P1ZV · +91 80 4155 2200
              </div>
            </div>
            <div className="text-right">
              <div className="text-[19px] font-semibold tracking-[-0.02em]">Invoice</div>
              <div className="text-[12px] text-[#6b6a66] mt-[5px] leading-[1.7]">
                {inv.no}
                <br />
                Issued {inv.issued} · Due {inv.due}
              </div>
            </div>
          </div>

          <div className="flex gap-10 py-5 border-b border-[#eeedea]">
            <div className="flex-1">
              <div className="text-[10.5px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[6px]">Billed to</div>
              <div className="text-[12.5px] leading-[1.75] text-[#33322f]">
                {inv.cust}
                <br />
                {cust.addr}
                <br />
                {cust.phone}
              </div>
            </div>
            <div className="flex-1">
              <div className="text-[10.5px] uppercase tracking-[0.06em] text-[#a3a29c] mb-[6px]">
                Work performed
              </div>
              <div className="text-[12.5px] leading-[1.75] text-[#33322f]">
                {inv.job} · {inv.svc}
                <br />
                {inv.jobDate}
                <br />
                Technician {inv.tech}
              </div>
            </div>
          </div>

          <div className="pt-[18px]">
            <div
              className="grid text-[10.5px] uppercase tracking-[0.06em] text-[#a3a29c] pb-[9px] border-b border-[#eeedea]"
              style={{ gridTemplateColumns: "2.4fr .7fr .9fr .9fr" }}
            >
              <div>Description</div>
              <div className="text-right">Qty</div>
              <div className="text-right">Rate</div>
              <div className="text-right">Amount</div>
            </div>
            {ITEMS.map((it) => (
              <div
                key={it.name}
                className="grid py-[11px] border-b border-[#f6f5f3] text-[12.5px]"
                style={{ gridTemplateColumns: "2.4fr .7fr .9fr .9fr" }}
              >
                <div>
                  <div className="text-[#1c1c1a]">{it.name}</div>
                  <div className="text-[11px] text-[#8a8983] mt-[3px]">{it.kind}</div>
                </div>
                <div className="text-right text-[#5c5b57]">{it.qty}</div>
                <div className="text-right text-[#5c5b57]">{it.rate}</div>
                <div className="text-right font-medium">{it.amount}</div>
              </div>
            ))}
            <div className="flex justify-end pt-[14px]">
              <div className="w-[240px]">
                <div className="flex justify-between py-[6px] text-[12.5px] text-[#5c5b57]">
                  <div>Subtotal</div>
                  <div className="font-semibold">{money(subtotal)}</div>
                </div>
                <div className="flex justify-between py-[6px] text-[12.5px] text-[#5c5b57]">
                  <div>GST 18%</div>
                  <div className="font-semibold">{money(gst)}</div>
                </div>
                <div className="flex justify-between pt-[10px] mt-[6px] border-t border-[#e6e5e1] text-[14px] text-[#1c1c1a]">
                  <div>Total due</div>
                  <div className="font-semibold">{money(total)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-[22px] pt-4 border-t border-[#eeedea] text-[11.5px] text-[#8a8983] leading-[1.7]">
            Payment due within 14 days. Bank transfer to HDFC Bank ****4471 or pay from the link in your
            email. Questions? Call the office on +91 80 4155 2200.
          </div>
        </div>
      </div>
    </div>
  );
}
