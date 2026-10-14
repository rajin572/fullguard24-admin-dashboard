import React from "react";
import { Target } from "lucide-react";
import { ICommandCentreMetrics } from "@/types";

interface VigilancePatrolReadinessProps {
  metrics: ICommandCentreMetrics;
}

const VigilancePatrolReadiness: React.FC<VigilancePatrolReadinessProps> = ({
  metrics,
}) => {
  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5">
      <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-3.5">
        Fleet Guard Vigilance & Patrol Readiness (Last 24 Hours)
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1 */}
        <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Vigilance Challenge Pass Rate</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-bold text-emerald-400">
              {metrics.vigilancePassRatePercent}%
            </span>
            <p className="text-xs text-slate-400 mt-1">
              Anti-sleep micro-touch algorithm active
            </p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>NFC Patrol Checkpoints Scanned</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-bold text-cyan-400">
              {metrics.nfcCheckpointsScanned} / {metrics.nfcCheckpointsTotal}
            </span>
            <p className="text-xs text-slate-400 mt-1">
              98.6% on-time tour compliance
            </p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Emergency Response Avg. Time</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-bold text-cyan-400">
              {metrics.emergencyResponseAvgTime}
            </span>
            <p className="text-xs text-slate-400 mt-1">
              Well under 3m SLA target
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VigilancePatrolReadiness;

