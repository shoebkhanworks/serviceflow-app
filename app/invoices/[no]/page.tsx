"use client";

import { use } from "react";
import { InvoiceDetail } from "@/components/screens/InvoiceDetail";

export default function Page(props: PageProps<"/invoices/[no]">) {
  const { no } = use(props.params);
  return <InvoiceDetail no={no} />;
}
