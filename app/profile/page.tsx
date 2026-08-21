"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/store";
import { MobileApp } from "@/components/screens/mobile/MobileApp";

export default function Page() {
  const { set } = useApp();

  useEffect(() => {
    set({ mStep: "profile" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <MobileApp />;
}
