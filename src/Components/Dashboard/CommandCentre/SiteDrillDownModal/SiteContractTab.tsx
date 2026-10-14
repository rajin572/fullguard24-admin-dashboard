import React from "react";
import { ISiteContract } from "@/types";

interface SiteContractTabProps {
  contract: ISiteContract;
}

const SiteContractTab: React.FC<SiteContractTabProps> = ({ contract }) => {
  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 space-y-5">
      <h4 className="text-sm font-bold text-white tracking-tight">
        {contract.title}
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Contract Start:</span>
          <span className="text-white font-semibold">{contract.contractStart}</span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Contract Expiry:</span>
          <span className="text-white font-semibold">{contract.contractExpiry}</span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Regular Hourly Rate:</span>
          <span className="text-cyan-400 font-bold">
            {contract.regularHourlyRate}
          </span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Armed Response Rate:</span>
          <span className="text-cyan-400 font-bold">
            {contract.armedResponseRate}
          </span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Holiday Premium Multiplier:</span>
          <span className="text-white font-semibold">
            {contract.holidayMultiplier}
          </span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Site Supervisor Premium:</span>
          <span className="text-white font-semibold">
            {contract.supervisorPremium}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SiteContractTab;

