import React from "react";
import { Menu, X } from "lucide-react";

export default function MobileHeader({ mobileMenuOpen, onToggle }) {
  return (
    <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
          IF
        </div>
        <span className="font-bold text-slate-900 tracking-tight">InterviewForge</span>
      </div>
      <button
        onClick={onToggle}
        className="p-2 rounded-lg border border-slate-200 text-slate-600"
        aria-label="Toggle navigation menu"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
    </div>
  );
}
