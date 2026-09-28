"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  ArrowRight,
  ArrowLeft,
  ShieldAlert,
  AlertTriangle,
  FileText,
  Scale,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles,
} from "lucide-react";

interface GuidedTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOUR_STEPS = [
  {
    step: 1,
    badge: "1. Automated Risk Signal",
    title: "Continuous Telemetry Flagging",
    description:
      "Nigrani monitors ongoing works against official eSAKSHI progress reports and PFMS disbursement vouchers. For featured case DL-0142, the system automatically detects an acute divergence between fund release and physical execution.",
    metricTitle: "Disbursement vs. Physical Progress",
    metricValue: "78.0% disbursed vs. 30.0% physical progress",
    subtext: "Work ID: MPLAD-2026-DL-0142 • South Delhi (LGD: 142)",
    icon: AlertTriangle,
    accent: "text-red-700 bg-red-50 border-red-200",
  },
  {
    step: 2,
    badge: "2. Why Flagged",
    title: "Multi-Channel Anomaly Breakdown",
    description:
      "A composite score of 78/100 (High Priority) is assigned across three distinct detection channels. Payment leads certified progress by 48.0 percentage points, photo documentation is 52 days old, and the project is 68 days overdue against schedule.",
    metricTitle: "Composite Score: 78/100 (High Priority)",
    metricValue: "+35 pts (Payment Mismatch) • +25 pts (Photo Gap) • +18 pts (Delay)",
    subtext: "Sanctioned: ₹12,00,000 • Expended: ₹9,36,000",
    icon: ShieldAlert,
    accent: "text-amber-800 bg-amber-50 border-amber-200",
  },
  {
    step: 3,
    badge: "3. Underlying Evidence",
    title: "Auditable Financial & Field Records",
    description:
      "Every flag links directly to auditable records. Cumulative disbursements of ₹9,36,000 were cleared across 3 PFMS vouchers (PAY-DL-8120, PAY-DL-8750, PAY-DL-9412) to vendor AquaTech Infra Pvt Ltd, while field Measurement Book MB #442 confirms only 30% physical completion.",
    metricTitle: "Verified Evidence Trail",
    metricValue: "3 PFMS vouchers totaling ₹9,36,000 vs. MB #442 (30%)",
    subtext: "Latest Voucher: PAY-DL-9412 cleared ₹2,76,000 on 24-09-2025",
    icon: FileText,
    accent: "text-blue-800 bg-blue-50 border-blue-200",
  },
  {
    step: 4,
    badge: "4. Guideline Benchmark",
    title: "Codified Statutory Rule Citation",
    description:
      "Nigrani compares the factual evidence against codified provisions of the official April 2023 MPLADS Guidelines. The release of a 3rd installment without matching certified physical completion directly breaches statutory parity requirements.",
    metricTitle: "Statutory Rule Citation",
    metricValue: "MPLADS Guidelines (April 2023) §7.4",
    subtext: "Mandate: Subsequent installment releases require stage-wise physical progress matching or exceeding cumulative payments.",
    icon: Scale,
    accent: "text-purple-800 bg-purple-50 border-purple-200",
  },
  {
    step: 5,
    badge: "5. Human Decision",
    title: "Authorized Officer Action",
    description:
      "Algorithms never execute administrative freezes autonomously. The District Authority reviews the complete evidence packet and issues a formal binding determination: halt the 4th installment tranche and dispatch a field engineer for site measurement verification.",
    metricTitle: "Officer Determination",
    metricValue: "Inspection Assigned & Tranche Freeze",
    subtext: "Authorized Actor: District Authority (Operational Reviewer)",
    icon: CheckCircle2,
    accent: "text-emerald-800 bg-emerald-50 border-emerald-200",
  },
  {
    step: 6,
    badge: "6. Chronological Audit Trail",
    title: "Permanent Accountability Log",
    description:
      "The officer's determination, rationale, and timestamp are immediately appended to the chronological audit ledger. This creates an accountable, transparent administrative trail for CAG auditors and Ministry review.",
    metricTitle: "Ledger Transition",
    metricValue: "Pending Review → Inspection Assigned",
    subtext: "Logged to chronological audit ledger with timestamp & actor ID",
    icon: Clock,
    accent: "text-slate-800 bg-slate-100 border-slate-200",
  },
];

export function GuidedTourModal({ isOpen, onClose }: GuidedTourModalProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isOpen) return null;

  const current = TOUR_STEPS[currentStepIndex];
  const StepIcon = current.icon;
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === TOUR_STEPS.length - 1;

  const handleNext = () => {
    if (!isLast) setCurrentStepIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (!isFirst) setCurrentStepIndex((prev) => prev - 1);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col">
        {/* Header Bar */}
        <div className="bg-[#123B6D] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight">
                60-Second Guided Tour: Risk Flag to Audit Log
              </h2>
              <span className="text-[10px] text-blue-200 font-medium">
                Step {current.step} of 6 • Featured Demo Case: MPLAD-2026-DL-0142
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close Tour"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Dots Bar */}
        <div className="bg-slate-50 border-b border-slate-200/80 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {TOUR_STEPS.map((s, idx) => (
              <button
                type="button"
                key={s.step}
                onClick={() => setCurrentStepIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentStepIndex
                    ? "w-8 bg-[#123B6D]"
                    : idx < currentStepIndex
                    ? "w-2 bg-emerald-500"
                    : "w-2 bg-slate-200"
                }`}
                aria-label={`Go to step ${s.step}`}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            {Math.round(((currentStepIndex + 1) / TOUR_STEPS.length) * 100)}% Completed
          </span>
        </div>

        {/* Step Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${current.accent}`}
            >
              {current.badge}
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <StepIcon className="w-5 h-5 text-[#123B6D]" />
              <span>{current.title}</span>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Key Metric / Data Callout */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              {current.metricTitle}
            </span>
            <div className="text-sm sm:text-base font-bold text-slate-900 font-mono">
              {current.metricValue}
            </div>
            <p className="text-[11px] text-slate-500 pt-0.5">
              {current.subtext}
            </p>
          </div>

          {/* Last Step Case Dossier Shortcut */}
          {isLast && (
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
              <span>Ready to inspect the complete interactive work dossier?</span>
              <Link
                href="/works/MPLAD-2026-DL-0142"
                onClick={onClose}
                className="inline-flex items-center gap-1 font-semibold text-[#123B6D] hover:underline whitespace-nowrap ml-2"
              >
                <span>Open DL-0142</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-2">
            {!isLast ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#123B6D] text-xs font-semibold text-white hover:bg-[#0B2340] transition-colors shadow-xs"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-700 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Finish Tour</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
