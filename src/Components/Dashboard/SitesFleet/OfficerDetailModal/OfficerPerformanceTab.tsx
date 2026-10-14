import React from "react";
import { Target, Award } from "lucide-react";
import { ISiteOfficerDetail } from "@/types";

interface OfficerPerformanceTabProps {
  officer: ISiteOfficerDetail;
}

const OfficerPerformanceTab: React.FC<OfficerPerformanceTabProps> = ({
  officer,
}) => {
  const perf = officer.performance;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>NFC Patrol Tour Score</span>
          <Target className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-cyan-400">
            {perf.patrolScore}
          </span>
          <p className="text-xs text-slate-400 mt-1">{perf.patrolScoreDesc}</p>
        </div>
      </div>

      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Vigilance Challenge Score</span>
          <Award className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-emerald-400">
            {perf.vigilanceScore}
          </span>
          <p className="text-xs text-slate-400 mt-1">
            {perf.vigilanceScoreDesc}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OfficerPerformanceTab;
