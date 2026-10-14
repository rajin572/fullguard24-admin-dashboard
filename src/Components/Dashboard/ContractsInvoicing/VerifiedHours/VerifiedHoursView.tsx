import React from "react";
import { Crosshair, ShieldCheck } from "lucide-react";
import { IVerifiedHoursMetrics } from "@/types";
import { DUMMY_VERIFIED_HOURS } from "../mockData";
// import { useGetVerifiedHoursMetricsQuery } from "@/redux/features/contractsInvoicing/contractsInvoicingApi";

interface VerifiedHoursViewProps {
  metrics?: IVerifiedHoursMetrics;
}

const VerifiedHoursView: React.FC<VerifiedHoursViewProps> = ({
  metrics: propMetrics,
}) => {
  // Verified query hook prepared for real API
  // TODO: wire to useGetVerifiedHoursMetricsQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetVerifiedHoursMetricsQuery();
  const metrics = apiData?.data ?? propMetrics ?? DUMMY_VERIFIED_HOURS;
  */
  const metrics = propMetrics ?? DUMMY_VERIFIED_HOURS;

  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-6 space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#18233c] pb-4">
        <h2 className="text-sm font-semibold text-white tracking-tight">
          Automated GPS Check-in vs Handheld Roster Reconciliation
        </h2>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md self-start sm:self-auto font-mono">
          <ShieldCheck className="w-3.5 h-3.5" />
          {metrics.accuracyPercentage}
        </div>
      </div>

      {/* 3 Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Total Billed Hours */}
        <div className="bg-[#070e1e]/60 border border-[#18233c] rounded-xl p-5 flex flex-col justify-between hover:border-cyan-800/60 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">
              Total Billed Hours (Fleet)
            </span>
            <div className="w-6 h-6 rounded-md bg-cyan-950/60 border border-cyan-800/80 flex items-center justify-center text-cyan-400">
              <Crosshair className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white font-mono tracking-tight">
              {metrics.totalBilledHours}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {metrics.totalBilledHoursSub}
            </p>
          </div>
        </div>

        {/* Card 2: Armed Response Premium Hours */}
        <div className="bg-[#070e1e]/60 border border-[#18233c] rounded-xl p-5 flex flex-col justify-between hover:border-cyan-800/60 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">
              Armed Response Premium Hours
            </span>
            <div className="w-6 h-6 rounded-md bg-cyan-950/60 border border-cyan-800/80 flex items-center justify-center text-cyan-400">
              <Crosshair className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-[#f59e0b] font-mono tracking-tight">
              {metrics.armedPremiumHours}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {metrics.armedPremiumHoursSub}
            </p>
          </div>
        </div>

        {/* Card 3: Public Holiday Rate */}
        <div className="bg-[#070e1e]/60 border border-[#18233c] rounded-xl p-5 flex flex-col justify-between hover:border-cyan-800/60 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">
              Public Holiday Rate
            </span>
            <div className="w-6 h-6 rounded-md bg-cyan-950/60 border border-cyan-800/80 flex items-center justify-center text-cyan-400">
              <Crosshair className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-[#22d3ee] font-mono tracking-tight">
              {metrics.publicHolidayHours}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {metrics.publicHolidayHoursSub}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifiedHoursView;

