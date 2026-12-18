import React from "react";
import { WifiOff } from "lucide-react";

export default function Sidebar({ navItems, activeView, onNavigate, mobileMenuOpen }) {
  return (
    <aside
      className={`${
        mobileMenuOpen ? "block" : "hidden"
      } lg:flex lg:flex-col w-full lg:w-64 bg-white border-r border-slate-200 shrink-0 lg:sticky lg:top-0 lg:h-screen z-20`}
    >
      <div className="hidden lg:flex items-center gap-2.5 px-5 py-5 border-b border-slate-100">
        <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
          IF
        </div>
        <div>
          <div className="font-bold text-slate-900 tracking-tight leading-none">InterviewForge</div>
          <div className="text-[11px] text-slate-500 mt-1">Smart AI Interview Platform</div>
        </div>
      </div>

      <nav className="p-3 space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="w-4 h-4" />
                {item.label}
              </span>
              {item.badge && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
        <div className="flex items-center gap-1.5 text-amber-700 font-medium">
          <WifiOff className="w-3.5 h-3.5" />
          <span>AI Service: Offline (503)</span>
        </div>
        <div className="text-[11px] text-slate-400">
          Phase 1 · React 18 + Tailwind + Lucide
        </div>
      </div>
    </aside>
  );
}
