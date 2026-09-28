"use client";

import React from "react";
import {
  X,
  ShieldAlert,
  Info,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Scale,
  UserCheck,
} from "lucide-react";
import { RISK_CHANNELS_META, DETECTOR_CHANNELS_COUNT, RISK_SCORE_THRESHOLDS } from "@/lib/constants";

interface RiskScoreExplainerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RiskScoreExplainerModal({
  isOpen,
  onClose,
}: RiskScoreExplainerModalProps) {
  if (!isOpen) return null;

  const channelsList = Object.entries(RISK_CHANNELS_META);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="bg-[#123B6D] text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                How the Risk Scoring Engine Works
              </h2>
              <span className="text-[10px] text-blue-200 font-medium">
                Transparent &amp; Explainable Risk Intelligence ({DETECTOR_CHANNELS_COUNT} Detection Channels)
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close Explainer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-xs">
          {/* Key Principle: Human in the loop */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3">
            <UserCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-xs uppercase tracking-wider text-amber-900">
                Core Human-in-the-Loop Principle
              </span>
              <p className="text-xs text-slate-700 leading-relaxed">
                Risk scores prioritize review attention and highlight evidentiary documentation.
                <strong> The algorithm never halts payments, cancels tenders, or makes administrative decisions autonomously.</strong> Every formal action requires affirmative human review and signature by an authorized District Authority.
              </p>
            </div>
          </div>

          {/* Scale Definitions */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#123B6D]" />
              <span>Risk Score Scale (0 to 100)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-red-900 text-xs">High Priority</span>
                  <span className="font-mono font-bold text-red-700 text-xs">
                    ≥ {RISK_SCORE_THRESHOLDS.HIGH_MIN}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Statutory rule breach or severe progress disparity. Requires administrative review before subsequent fund release.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-900 text-xs">Medium Attention</span>
                  <span className="font-mono font-bold text-amber-700 text-xs">
                    {RISK_SCORE_THRESHOLDS.MEDIUM_MIN}–{RISK_SCORE_THRESHOLDS.HIGH_MIN - 1}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Moderate milestone divergence, stale photographic evidence, or vendor concentration notice.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-900 text-xs">Routine / Baseline</span>
                  <span className="font-mono font-bold text-blue-700 text-xs">
                    0–{RISK_SCORE_THRESHOLDS.LOW_MAX}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Execution and disbursement aligned within expected peer-group and statutory parameters.
                </p>
              </div>
            </div>
          </div>

          {/* 7 Detector Channels Breakdown */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#123B6D]" />
              <span>The 7 Codified Detection Channels</span>
            </h3>

            <div className="space-y-2">
              {channelsList.map(([key, meta]) => (
                <div
                  key={key}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start gap-3"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                    style={{ backgroundColor: meta.color }}
                  />
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-2">
                      <span>{meta.label}</span>
                      <span className="text-[9px] font-mono text-slate-400 uppercase">
                        ({key})
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {meta.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-3 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#123B6D] text-xs font-semibold text-white hover:bg-[#0B2340] transition-colors shadow-2xs"
          >
            Close Explainer
          </button>
        </div>
      </div>
    </div>
  );
}
