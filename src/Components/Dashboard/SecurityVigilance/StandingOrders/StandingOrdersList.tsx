import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { IStandingOrderItem } from "@/types";

interface StandingOrdersListProps {
  orders: IStandingOrderItem[];
  onDraftSop: () => void;
}

const StandingOrdersList: React.FC<StandingOrdersListProps> = ({
  orders,
  onDraftSop,
}) => {
  return (
    <div className="rounded-xl border border-[#18233c] bg-[#070e1e] p-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#18233c]">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Post Standing Orders & Standard Operating Procedures
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Digital version-controlled instructions acknowledged by on-duty guards
          </p>
        </div>

        <Button
          type="button"
          onClick={onDraftSop}
          className="h-9 px-4 text-xs font-semibold rounded-lg border border-cyan-700/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 flex items-center gap-1.5 shadow-none self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Draft / Amend SOP
        </Button>
      </div>

      {/* Cards list */}
      <div className="mt-5 space-y-4">
        {orders.map((sop) => (
          <div
            key={sop._id}
            className="rounded-xl border border-[#18233c] bg-[#0b1329] p-4 sm:p-5 hover:border-cyan-800/40 transition-colors"
          >
            {/* Header with code and title */}
            <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold font-mono text-cyan-400 bg-cyan-950/50 border border-cyan-800/80">
                {sop.code}
              </span>
              <h3 className="text-sm font-bold text-white tracking-tight">
                {sop.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              {sop.description}
            </p>

            {/* Footer row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#18233c]/60 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-slate-300 text-xs">
                  {sop.signedCount} of {sop.totalGuards} on-duty guards signed acknowledgement
                </span>
              </div>

              <div className="text-[11px] text-slate-400">
                Category: <span className="text-slate-300">{sop.category}</span> • Reviewer: <span className="text-slate-300">{sop.reviewer}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StandingOrdersList;

