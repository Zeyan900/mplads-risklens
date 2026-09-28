"use client";

import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { resetDemoData } from "@/lib/storage";

export function SkeletonMetricCard() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-3 w-24 bg-slate-200 rounded" />
        <div className="w-8 h-8 rounded-xl bg-slate-100" />
      </div>
      <div className="h-8 w-16 bg-slate-200 rounded mb-2" />
      <div className="h-3 w-32 bg-slate-100 rounded" />
    </div>
  );
}

export function SkeletonWorkTable() {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden animate-pulse">
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/40">
        <div className="h-5 w-48 bg-slate-200 rounded mb-2" />
        <div className="h-3 w-72 bg-slate-100 rounded" />
      </div>
      <div className="divide-y divide-slate-100">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="p-4 flex items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="h-4 w-3/4 bg-slate-200 rounded" />
              <div className="h-3 w-1/2 bg-slate-100 rounded" />
            </div>
            <div className="h-6 w-20 bg-slate-100 rounded-md" />
            <div className="h-6 w-16 bg-slate-200 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface EmptyStateFallbackProps {
  title?: string;
  message?: string;
  onReset?: () => void;
}

export function EmptyStateFallback({
  title = "No Data Available",
  message = "No records were found for the selected view. You can reload the official demo snapshot.",
  onReset,
}: EmptyStateFallbackProps) {
  const handleReload = () => {
    if (onReset) {
      onReset();
    } else {
      resetDemoData();
      window.location.reload();
    }
  };

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-3">
      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-500">
        <AlertCircle className="w-5 h-5" />
      </div>
      <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      <p className="text-xs text-slate-500 max-w-md mx-auto">{message}</p>
      <button
        type="button"
        onClick={handleReload}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123B6D] text-white text-xs font-semibold hover:bg-[#0B2340] transition-colors shadow-xs"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reload Demo Snapshot</span>
      </button>
    </div>
  );
}
