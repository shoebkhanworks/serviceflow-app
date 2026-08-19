"use client";

import { useApp } from "@/lib/store";

export function Toast() {
  const { state } = useApp();
  if (!state.toast) return null;
  return (
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[120] bg-[#1f1f1d] text-white px-[15px] py-[10px] rounded-lg shadow-[0_14px_32px_rgba(28,28,26,0.3)] flex items-center gap-[10px] animate-[sfToast_.18s_ease-out]">
      <span className="text-[#7fd39c] text-[12px]">✓</span>
      <span className="text-[12.5px]">{state.toast}</span>
    </div>
  );
}
