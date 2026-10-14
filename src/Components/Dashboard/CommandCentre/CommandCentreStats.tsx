import React from "react";
import { Target } from "lucide-react";
import { ICommandCentreMetrics } from "@/types";

interface CommandCentreStatsProps {
  metrics: ICommandCentreMetrics;
}

const CommandCentreStats: React.FC<CommandCentreStatsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
      {/* 1. Active Sites */}
      <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Active Sites</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-cyan-400">
            {metrics.activeSites}
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">Contracted</p>
        </div>
      </div>

      {/* 2. Guards On Duty */}
      <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Guards On Duty</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-emerald-400">
            {metrics.guardsOnDuty}
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">Active Shifts</p>
        </div>
      </div>

      {/* 3. Open Incidents */}
      <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Open Incidents</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-amber-400">
            {metrics.openIncidents}
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">Active cases</p>
        </div>
      </div>

      {/* 4. Resident SOS - Alert Highlighted */}
      <div className="bg-[#151124] border border-red-800/80 rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-red-400 text-xs font-medium">
          <span>Resident SOS</span>
          <Target className="w-3.5 h-3.5 text-red-400" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-red-500">
            {metrics.residentSos}
          </span>
          <p className="text-[11px] font-semibold text-red-400/90 tracking-wide mt-0.5">
            ACTIVE DISPATCH
          </p>
        </div>
      </div>

      {/* 5. Guard Panic - Alert Highlighted */}
      <div className="bg-[#151124] border border-red-800/80 rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-red-400 text-xs font-medium">
          <span>Guard Panic</span>
          <Target className="w-3.5 h-3.5 text-red-400" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-red-500">
            {metrics.guardPanic}
          </span>
          <p className="text-[11px] font-semibold text-red-400/90 tracking-wide mt-0.5">
            DURESS ENGAGED
          </p>
        </div>
      </div>

      {/* 6. Vigilance */}
      <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Vigilance</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-amber-400">
            {metrics.vigilancePromptsUnconfirmed}
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">Prompts Unconfirmed</p>
        </div>
      </div>

      {/* 7. Overdue Tours */}
      <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Overdue Tours</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-amber-400">
            {metrics.overdueTours}
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">Checkpoint delay</p>
        </div>
      </div>

      {/* 8. Client SLA */}
      <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Client SLA</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-2">
          <span className="text-2xl font-bold text-cyan-400">
            {metrics.clientSlaPercent}%
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">Contract Compliant</p>
        </div>
      </div>
    </div>
  );
};

export default CommandCentreStats;

