"use client";

import { use } from "react";
import { CustomerDetail } from "@/components/screens/CustomerDetail";

export default function Page(props: PageProps<"/customers/[id]">) {
  const { id } = use(props.params);
  return <CustomerDetail id={id} />;
}
