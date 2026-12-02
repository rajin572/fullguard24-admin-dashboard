import React from "react";
import { ISiteContractInfo } from "@/types";
import { SF_PANEL } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteContractTabProps {
  contract: ISiteContractInfo;
}

const SiteContractTab: React.FC<SiteContractTabProps> = ({ contract }) => {
  const rows = [
    { label: "Contract Start", value: contract.contractStart },
    { label: "Contract Expiry", value: contract.contractExpiry },
    { label: "Regular Hourly Rate", value: contract.regularHourlyRate },
    { label: "Armed Response Rate", value: contract.armedResponseRate },
    { label: "Holiday Premium Multiplier", value: contract.holidayMultiplier },
    { label: "Site Supervisor Premium", value: contract.supervisorPremium },
  ];

  return (
    <div className={cn(SF_PANEL, "border-[#29384f] px-5 py-5")}>
      <h4 className="text-[15px] font-semibold text-white">{contract.agreementTitle}</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3.5 mt-4">
        {rows.map((row) => (
          <p key={row.label} className="text-[13px] text-slate-300">
            {row.label}: <span className="font-bold text-white">{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default SiteContractTab;
