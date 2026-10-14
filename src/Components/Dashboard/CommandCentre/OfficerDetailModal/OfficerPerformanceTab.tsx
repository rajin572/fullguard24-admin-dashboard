import React from "react";
import { Target } from "lucide-react";
import { IOfficerDetail } from "@/types";

interface OfficerPerformanceTabProps {
  performance: IOfficerDetail["performance"];
}

const OfficerPerformanceTab: React.FC<OfficerPerformanceTabProps> = ({
  performance,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>NFC Patrol Tour Score</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-bold text-cyan-400">
            {performance.nfcPatrolTourScore}%
          </span>
          <p className="text-xs text-slate-400 mt-1">
            {performance.nfcPatrolTourNote}
          </p>
        </div>
      </div>

      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <span>Vigilance Challenge Score</span>
          <Target className="w-3.5 h-3.5 text-cyan-500/70" />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-bold text-emerald-400">
            {performance.vigilanceChallengeScore}%
          </span>
          <p className="text-xs text-slate-400 mt-1">
            {performance.vigilanceChallengeNote}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OfficerPerformanceTab;

