import React, { useState } from "react";
import { Server, Terminal, Layers } from "lucide-react";
import { API_ENDPOINTS } from "../data/apiEndpoints";
import { SQL_SCHEMA } from "../data/sqlSchema";

export default function ApiInspectorView() {
  const [inspectorOutput, setInspectorOutput] = useState(API_ENDPOINTS[4]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          SQL Schema &amp; Java API Inspector
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Developer reference for the 6-table relational model (3NF) and simulated Spring Boot 3 REST contracts.
        </p>
      </div>

      {/* REST API Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">Spring Boot 3 REST Endpoints</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {API_ENDPOINTS.map((ep) => (
              <div
                key={ep.path}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                        ep.method === "GET"
                          ? "bg-sky-50 text-sky-700"
                          : ep.method === "POST"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-indigo-50 text-indigo-700"
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="font-mono text-xs text-slate-800 break-all">{ep.path}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                        ep.status === 503
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {ep.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{ep.summary}</p>
                </div>
                <button
                  onClick={() => setInspectorOutput(ep)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-medium shrink-0"
                >
                  Try Request
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* JSON Response Viewer */}
        <div className="bg-slate-950 rounded-xl border border-slate-800 shadow-sm flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-200 text-xs font-mono">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span>
                {inspectorOutput.method} {inspectorOutput.path}
              </span>
            </div>
            <span
              className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${
                inspectorOutput.status === 503
                  ? "bg-amber-500/20 text-amber-300"
                  : "bg-emerald-500/20 text-emerald-300"
              }`}
            >
              HTTP {inspectorOutput.status}
            </span>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed flex-1">
            {JSON.stringify(inspectorOutput.response, null, 2)}
          </pre>
        </div>
      </div>

      {/* 6-Table Relational Schema */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Relational SQL Schema (6 Tables · 3NF)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SQL_SCHEMA.map((tbl) => (
            <div
              key={tbl.table}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                <div className="font-mono text-sm font-bold text-slate-900">{tbl.table}</div>
                <div className="text-xs text-slate-500 mt-0.5">{tbl.description}</div>
              </div>
              <div className="divide-y divide-slate-100">
                {tbl.columns.map((col) => (
                  <div
                    key={col.name}
                    className="px-4 py-2 text-xs flex items-center justify-between gap-2"
                  >
                    <span className="font-mono text-slate-800 font-medium">{col.name}</span>
                    <span className="font-mono text-indigo-600 text-[11px]">{col.type}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
