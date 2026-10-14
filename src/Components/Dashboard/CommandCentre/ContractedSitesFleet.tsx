import React from "react";
import { Lock, ArrowRight } from "lucide-react";
import { IEstateSite } from "@/types";

interface ContractedSitesFleetProps {
  sites: IEstateSite[];
  onDrillDown: (site: IEstateSite) => void;
  onViewAllSites?: () => void;
}

const ContractedSitesFleet: React.FC<ContractedSitesFleetProps> = ({
  sites,
  onDrillDown,
  onViewAllSites,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-cyan-400" />
          <h2 className="text-base font-bold text-white">
            Contracted Sites Fleet Status
          </h2>
        </div>
        <button
          onClick={onViewAllSites}
          type="button"
          className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
        >
          View All Sites <ArrowRight className="w-3 h-3 inline" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {sites.map((site) => (
          <div
            key={site._id}
            className="bg-[#10192e] border border-[#18233c] hover:border-[#223558] rounded-xl p-4 flex flex-col justify-between transition-all"
          >
            <div>
              {/* Badges */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-semibold tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/80 px-2 py-0.5 rounded">
                  {site.tier}
                </span>

                {site.alertVariant === "alert" ? (
                  <span className="text-[10px] font-semibold text-red-400 bg-red-950/60 border border-red-800/80 px-2 py-0.5 rounded">
                    {site.alertStatus}
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded">
                    {site.alertStatus}
                  </span>
                )}
              </div>

              {/* Title & Address */}
              <h3 className="text-base font-bold text-white tracking-tight">
                {site.name}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">{site.address}</p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-2 py-3 my-3 border-y border-[#18233c]">
                <div>
                  <span className="text-[11px] text-slate-400 block">Guards</span>
                  <span className="text-sm font-bold text-white">
                    {site.guardsActive} / {site.guardsTotal}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">Gates</span>
                  <span className="text-sm font-bold text-white">
                    {site.gatesCount} Gates
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">SLA</span>
                  <span className="text-sm font-bold text-emerald-400">
                    {site.slaPercent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-400 truncate max-w-[220px]">
                {site.headOfSecurity}
              </span>
              <button
                onClick={() => onDrillDown(site)}
                type="button"
                className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
              >
                Drill Down <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContractedSitesFleet;

