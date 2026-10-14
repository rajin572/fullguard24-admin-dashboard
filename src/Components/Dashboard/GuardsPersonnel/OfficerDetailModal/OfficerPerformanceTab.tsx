import React from "react";
import { Disc3 } from "lucide-react";
import { IGuardOfficer } from "@/types";

interface OfficerPerformanceTabProps {
  officer: IGuardOfficer;
}

const OfficerPerformanceTab: React.FC<OfficerPerformanceTabProps> = ({ officer }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* NFC Patrol Tour Score */}
      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-3 relative">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-300">
            NFC Patrol Tour Score
          </span>
          <Disc3 className="w-4 h-4 text-cyan-400 stroke-[2.2]" />
        </div>

        <div className="text-4xl font-extrabold text-cyan-400 font-mono tracking-tight">
          {officer.performance.patrolScore}%
        </div>

        <div className="text-xs text-slate-400">
          {officer.performance.patrolNote}
        </div>
      </div>

      {/* Vigilance Challenge Score */}
      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-3 relative">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-300">
            Vigilance Challenge Score
          </span>
          <Disc3 className="w-4 h-4 text-cyan-400 stroke-[2.2]" />
        </div>

        <div className="text-4xl font-extrabold text-emerald-400 font-mono tracking-tight">
          {officer.performance.vigilanceScore}%
        </div>

        <div className="text-xs text-slate-400">
          {officer.performance.vigilanceNote}
        </div>
      </div>
    </div>
  );
};

export default OfficerPerformanceTab;

