"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="no-print pointer-events-none fixed bottom-20 left-1/2 z-50 -translate-x-1/2 md:bottom-6">
      <div className="flex items-center gap-2 rounded-full border-2 border-[#F59AB3]/50 bg-[#3A2B26] px-5 py-2.5 text-xs font-bold text-white shadow-xl">
        <Heart className="h-3.5 w-3.5 text-[#F59AB3]" fill="currentColor" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
