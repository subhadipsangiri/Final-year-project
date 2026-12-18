import React from "react";
import { Check } from "lucide-react";

export default function SaveBanner({ message }) {
  if (!message) return null;

  return (
    <div className="px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono flex items-center gap-2">
      <Check className="w-4 h-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
