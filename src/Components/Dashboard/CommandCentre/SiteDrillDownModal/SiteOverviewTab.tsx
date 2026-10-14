import React from "react";
import { Target, Check } from "lucide-react";
import { ISiteDetails } from "@/types";

interface SiteOverviewTabProps {
  site: ISiteDetails;
}

const SiteOverviewTab: React.FC<SiteOverviewTabProps> = ({ site }) => {
  return (
    <div className="space-y-4">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>On-Duty Guards</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-emerald-400">
              {site.onDutyGuards}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">{site.shiftRotation}</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Contract SLA Score</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-cyan-400">
              {site.contractSlaScore}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">{site.targetSlaScore}</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Open Incidents (24h)</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-amber-400">
              {site.openIncidentsCount}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">1 under investigation</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Contract Term</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-white tracking-tight">
              {site.contractTerm}
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5">{site.paymentType}</p>
          </div>
        </div>
      </div>

      {/* 2 Bottom Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Officers Card */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4">
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-3">
            Assigned Site Command Officers
          </h4>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Head of Security:</span>
              <span className="text-white font-medium">
                {site.assignedOfficers.headOfSecurity}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">Operations Supervisor:</span>
              <span className="text-white font-medium">
                {site.assignedOfficers.operationsSupervisor}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">Geofence Radius:</span>
              <span className="text-cyan-400 font-semibold">
                {site.assignedOfficers.geofenceRadius}
              </span>
            </div>
          </div>
        </div>

        {/* Deployments Card */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4">
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-3">
            Contract Scope & Special Deployments
          </h4>

          <div className="flex flex-wrap gap-2">
            {site.contractScope.map((scope, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101b33] border border-[#1d2d4f] text-xs font-medium text-slate-200"
              >
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                {scope}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteOverviewTab;

