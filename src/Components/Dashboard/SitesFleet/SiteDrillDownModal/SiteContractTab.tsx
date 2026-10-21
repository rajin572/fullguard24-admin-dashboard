import React from "react";
import { ISiteContractInfo } from "@/types";

interface SiteContractTabProps {
  contract: ISiteContractInfo;
}

const SiteContractTab: React.FC<SiteContractTabProps> = ({ contract }) => {
  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 space-y-4">
      <h4 className="text-sm font-bold text-white tracking-wide">
        Gemini Secure Protection Limited Master Service Agreement
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 pt-2 text-xs">
        <div className="flex items-center justify-between border-b border-[#18233c] pb-3">
          <span className="text-slate-400">Contract Start:</span>
          <span className="text-white font-mono font-medium">{contract.contractStart}</span>
        </div>

        <div className="flex items-center justify-between border-b border-[#18233c] pb-3">
          <span className="text-slate-400">Contract Expiry:</span>
          <span className="text-white font-mono font-medium">{contract.contractExpiry}</span>
        </div>

        <div className="flex items-center justify-between border-b border-[#18233c] pb-3">
          <span className="text-slate-400">Regular Hourly Rate:</span>
          <span className="text-white font-semibold">{contract.regularHourlyRate}</span>
        </div>

        <div className="flex items-center justify-between border-b border-[#18233c] pb-3">
          <span className="text-slate-400">Armed Response Rate:</span>
          <span className="text-white font-semibold">{contract.armedResponseRate}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-400">Holiday Premium Multiplier:</span>
          <span className="text-cyan-400 font-bold">{contract.holidayMultiplier}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-400">Site Supervisor Premium:</span>
          <span className="text-emerald-400 font-bold">{contract.supervisorPremium}</span>
        </div>
      </div>
    </div>
  );
};

export default SiteContractTab;

