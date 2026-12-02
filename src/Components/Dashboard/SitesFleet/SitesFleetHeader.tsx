import React from "react";

interface SitesFleetHeaderProps {
  totalSites?: number;
}

const SitesFleetHeader: React.FC<SitesFleetHeaderProps> = ({ totalSites = 0 }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start justify-between gap-3 pb-5 border-b border-[#212d42]">
      <div>
        <span className="block leading-none text-[10px] font-semibold tracking-wider text-[#00bbd4] uppercase">
          Tenant Sites Fleet
        </span>
        <h1 className="text-xl font-semibold tracking-tight text-white mt-2 leading-tight">
          Contracted Communities &amp; Sites
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Operator-level oversight of all client properties, SLA performance, and post staffing
        </p>
      </div>

      <span className="shrink-0 text-xs font-semibold text-slate-200 sm:mt-[22px]">
        Total Sites: <span className="text-white">{totalSites}</span>
      </span>
    </div>
  );
};

export default SitesFleetHeader;
