import React from "react";
import { CheckCircle2, Clock, AlertTriangle, ShieldAlert } from "lucide-react";
import { IVigilanceKpis } from "@/types";

interface VigilanceStatsCardsProps {
  kpis: IVigilanceKpis;
}

const VigilanceStatsCards: React.FC<VigilanceStatsCardsProps> = ({ kpis }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Prompts */}
      <div className="bg-[#070e1e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-400">
            Total Prompts (Tonight)
          </span>
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
        </div>
        <div className="mt-3">
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {kpis.totalPrompts}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {kpis.totalPromptsSub}
          </p>
        </div>
      </div>

      {/* Acknowledged / Passed */}
      <div className="bg-[#070e1e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-400">
            Acknowledged / Passed
          </span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <div className="mt-3">
          <h3 className="text-2xl font-bold text-emerald-400 tracking-tight">
            {kpis.acknowledgedPassed}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {kpis.acknowledgedPassedSub}
          </p>
        </div>
      </div>

      {/* Failed / Unconfirmed */}
      <div className="bg-[#070e1e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-400">
            Failed / Unconfirmed
          </span>
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
        </div>
        <div className="mt-3">
          <h3 className="text-2xl font-bold text-amber-400 tracking-tight">
            {kpis.failedUnconfirmed}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {kpis.failedUnconfirmedSub}
          </p>
        </div>
      </div>

      {/* Disciplinary HR Cases */}
      <div className="bg-[#070e1e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-400">
            Disciplinary HR Cases
          </span>
          <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
        </div>
        <div className="mt-3">
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {kpis.disciplinaryCases}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {kpis.disciplinaryCasesSub}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VigilanceStatsCards;

