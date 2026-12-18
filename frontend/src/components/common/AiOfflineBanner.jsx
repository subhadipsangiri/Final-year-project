import React from "react";
import { WifiOff, X } from "lucide-react";

export default function AiOfflineBanner({ notice, onClose }) {
  if (!notice) return null;

  return (
    <div className="px-4 py-3 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start justify-between gap-3">
      <div className="flex items-start gap-2">
        <WifiOff className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <div>
          <div className="font-semibold">
            {notice.actionLabel} Request Blocked ({notice.endpoint} → HTTP {notice.status})
          </div>
          <p className="mt-0.5 text-amber-800">{notice.message}</p>
        </div>
      </div>
      <button onClick={onClose} className="text-amber-600 hover:text-amber-800">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
