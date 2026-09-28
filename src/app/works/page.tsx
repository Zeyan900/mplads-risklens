"use client";

import React, { useState, useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { WorkTable } from "@/components/WorkTable";
import { EvidenceDrawer } from "@/components/EvidenceDrawer";
import { getStoredWorks } from "@/lib/storage";
import { ALL_SEED_WORKS } from "@/lib/seed-data";
import { RecommendedWork } from "@/types/mplad";
import { EmptyStateFallback } from "@/components/SkeletonLoader";
import { Briefcase, Layers, RefreshCw } from "lucide-react";
import { DEMO_SNAPSHOT_NOTE } from "@/lib/constants";

export default function WorksRegistryPage() {
  const [works, setWorks] = useState<RecommendedWork[]>(ALL_SEED_WORKS);
  const [activeEvidenceWork, setActiveEvidenceWork] = useState<RecommendedWork | null>(null);
  const [isEvidenceDrawerOpen, setIsEvidenceDrawerOpen] = useState(false);

  useEffect(() => {
    setWorks(getStoredWorks());

    const handleUpdate = () => {
      setWorks(getStoredWorks());
    };

    window.addEventListener("nigrani_data_update", handleUpdate);
    return () => window.removeEventListener("nigrani_data_update", handleUpdate);
  }, []);


  const handleOpenEvidence = (work: RecommendedWork) => {
    setActiveEvidenceWork(work);
    setIsEvidenceDrawerOpen(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#123B6D] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                Master Work Repository
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs text-slate-500 font-medium">18th Lok Sabha Work Sanctions</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
              All Works Registry
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Full inventory of sanctioned and recommended works across all constituencies and implementing agencies.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs self-start sm:self-auto">
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs text-slate-600 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
              <span>{DEMO_SNAPSHOT_NOTE}</span>
            </div>
          </div>
        </div>

        <WorkTable
          works={works}
          onOpenEvidence={handleOpenEvidence}
          title="All Indexed Works (100+ Works)"
          subTitle="Standardized against LGD district codes with live expenditure and milestone tracking"
        />
      </div>

      <EvidenceDrawer
        isOpen={isEvidenceDrawerOpen}
        onClose={() => setIsEvidenceDrawerOpen(false)}
        work={activeEvidenceWork || undefined}
      />
    </AppShell>
  );
}
