import React from "react";

interface SitesFleetHeaderProps {
  totalSites?: number;
}

const SitesFleetHeader: React.FC<SitesFleetHeaderProps> = ({ totalSites = 4 }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2">
      <div>
        <span className="text-[11px] font-semibold tracking-wider text-cyan-400 uppercase">
          TENANT SITES FLEET
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-white mt-0.5">
          Contracted Communities & Sites
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Operator-level oversight of all client properties, SLA performance, and post staffing
        </p>
      </div>

      <div className="shrink-0 self-start sm:self-auto">
        <span className="text-sm font-medium text-slate-400">
          Total Sites: <span className="text-white font-semibold">{totalSites}</span>
        </span>
      </div>
    </div>
  );
};

export default SitesFleetHeader;

