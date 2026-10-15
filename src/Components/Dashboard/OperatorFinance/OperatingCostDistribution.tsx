import React from "react";
import { IOperatingCostItem } from "@/types";

interface OperatingCostDistributionProps {
  items: IOperatingCostItem[];
}

const OperatingCostDistribution: React.FC<OperatingCostDistributionProps> = ({
  items,
}) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-5">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
        OPERATING COST DISTRIBUTION (SEPTEMBER 2026)
      </h3>

      <div className="space-y-5 pt-2">
        {items.map((item) => (
          <div key={item._id} className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">{item.label}</span>
              <span className="font-mono text-slate-400 font-medium">
                {item.formattedAmount}
              </span>
            </div>
            {/* Progress track */}
            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${item.barColor}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OperatingCostDistribution;

