import React from "react";
import { ISiteMarginItem } from "@/types";

interface SiteMarginBreakdownProps {
  items: ISiteMarginItem[];
}

const SiteMarginBreakdown: React.FC<SiteMarginBreakdownProps> = ({ items }) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
        SITE MARGIN BREAKDOWN (GEMINI SECURE CONTRACT MARGIN)
      </h3>

      <div className="space-y-3 pt-1">
        {items.map((site) => (
          <div
            key={site._id}
            className="flex items-center justify-between p-3.5 rounded-lg border border-slate-800/80 bg-slate-900/50 hover:bg-slate-900/80 transition-colors"
          >
            <div>
              <div className="text-sm font-semibold text-white">{site.siteName}</div>
              <div className="text-xs text-slate-400 mt-0.5 font-mono">
                Rev: {site.revenue} | Cost: {site.cost}
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm font-bold font-mono text-emerald-400">
                {site.grossMargin}%
              </div>
              <div className="text-[11px] text-slate-400">Gross Margin</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SiteMarginBreakdown;

