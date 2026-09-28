"use client";

import React from "react";
import { AppShell } from "@/components/AppShell";
import { DATA_PROVENANCE_INFO, DEMO_SNAPSHOT_NOTE } from "@/lib/constants";
import { Database, ShieldAlert, FileText, CheckCircle2, ExternalLink, Scale, Clock } from "lucide-react";

export default function DataSourcesPage() {
  const realSources = [
    {
      title: "18th Lok Sabha MPLADS: Recommended Works",
      catalogId: "Dataful / MoSPI #22567",
      records: "175,298 rows · 18 columns",
      coverage: "2024–2026 Work-Level Sanctions",
      provenance: "Real Public Dataset",
      statusBadge: "Real Open Data",
      description: "Official published open dataset containing state, Lok Sabha constituency, MP name, unique work code, description, and image availability status.",
    },
    {
      title: "18th Lok Sabha MPLADS: Vendor-Level Expenditure",
      catalogId: "Dataful / MoSPI #22565",
      records: "143,257 rows · 15 columns",
      coverage: "2024–2026 Vendor Disbursements",
      provenance: "Real Public Dataset",
      statusBadge: "Real Open Data",
      description: "Entity-level expenditure records with vendor names, PFMS payment success status, voucher dates, and implementing agency references.",
    },
    {
      title: "Official MPLADS Scheme Guidelines (April 2023)",
      catalogId: "MoSPI Policy Notification",
      records: "Statutory Directive",
      coverage: "Codified Thresholds & Regulations",
      provenance: "Statutory Regulation",
      statusBadge: "Official Guidelines",
      description: "Codified business rules including ₹5 Cr entitlement, ₹75L Trust limit, 75-day turnaround, and 15% SC / 7.5% ST mandates.",
    },
    {
      title: "Local Government Directory (LGD) Standards",
      catalogId: "Ministry of Panchayati Raj",
      records: "700+ District Codes",
      coverage: "National Spatial Reference",
      provenance: "Official Standard",
      statusBadge: "Standard Nomenclature",
      description: "Canonical machine-readable identifiers (e.g. South Andamans: 602, Indore: 402) used for multi-dataset entity resolution.",
    },
  ];

  const syntheticSources = [
    {
      title: "Synthetic Baseline & Calibration Portfolio",
      catalogId: "Nigrani Generator (Seed Data)",
      records: "93 Baseline Works · 8 Districts",
      coverage: "Gaussian Distribution Controls",
      provenance: "Synthetic Control",
      statusBadge: "Synthetic Baseline",
      description: "Procedurally calibrated works simulating normal peer-group expenditure and milestone completion to establish reliable statistical baselines.",
    },
    {
      title: "Real Anchor Case Studies (High Severity)",
      catalogId: "MoSPI Cases #183102 & #110940",
      records: "6 Priority Case Flags",
      coverage: "Indore, Delhi & South Andamans",
      provenance: "Real Anchor Case",
      statusBadge: "Real Cases",
      description: "Direct rows reflecting actual documented patterns: Trust/Society ceiling breaches, severe payment-progress divergence, and single-vendor concentrations.",
    },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="border-b border-slate-200/80 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#123B6D] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                Data Lineage &amp; Provenance
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs text-slate-500 font-medium">Traceability &amp; Honesty</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{DEMO_SNAPSHOT_NOTE}</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Data Sources &amp; Governance Transparency
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Every number and risk signal presented on this website traces directly to official public catalogs or labeled synthetic controls.
          </p>
        </div>


        {/* Ethical / Synthetic Transparency Callout */}
        <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/50 space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-[#123B6D] text-sm">
            <Scale className="w-5 h-5" />
            <span>Honesty in Demonstration Standards (NFR-7 Compliance)</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            Nigrani MPLAD combines <strong>real, present-day open datasets</strong> from MoSPI (such as the actual 18th Lok Sabha Trust-and-Society case row #183102 and Haneefa Construction vendor disbursement rows) with <strong>labeled synthetic control works</strong> to simulate full-scale stress testing. Synthetic records are visibly badged in the UI and are never falsely presented as official determinations of wrongdoing.
          </p>
        </div>

        {/* Real Public Datasets */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              1. Official &amp; Verified Public Sources
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {realSources.map((src) => (
              <div
                key={src.title}
                className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {src.statusBadge}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{src.catalogId}</span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{src.title}</h3>
                  <span className="text-xs font-mono text-[#123B6D] font-medium block mt-0.5">
                    {src.records}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                  {src.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Labeled Synthetic Controls */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              2. Synthetic Controls &amp; Calibrated Anchor Scenarios
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {syntheticSources.map((src) => (
              <div
                key={src.title}
                className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
                    {src.statusBadge}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{src.catalogId}</span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{src.title}</h3>
                  <span className="text-xs font-mono text-[#123B6D] font-medium block mt-0.5">
                    {src.records}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                  {src.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>

  );
}
