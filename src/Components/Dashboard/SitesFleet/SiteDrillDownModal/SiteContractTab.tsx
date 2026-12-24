import React from "react";
import { ICommunityDetail } from "@/types";
import { formatDate, parseApiDate } from "@/utils/dateFormet";
import { antiSleepLabel } from "../sitesFleetOptions";
import { SF_PANEL } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteContractTabProps {
  community: ICommunityDetail;
}

const contractDate = (value: string | null) => (value ? formatDate(parseApiDate(value)) : "—");

const SiteContractTab: React.FC<SiteContractTabProps> = ({ community }) => {
  const rows = [
    { label: "Subscription Tier", value: community.subscription_tier },
    { label: "Maximum Lots", value: community.total_lots },
    { label: "Contract Start", value: contractDate(community.contract_start) },
    { label: "Contract Expiry", value: contractDate(community.contract_end) },
    { label: "Minimum Guard Post Arming", value: community.minimum_guard_arming },
    { label: "Anti-Sleep Challenge", value: antiSleepLabel(community.anti_sleep_time) },
  ];

  return (
    <div className={cn(SF_PANEL, "border-[#29384f] px-5 py-5")}>
      <h4 className="text-[15px] font-semibold text-white">
        Security Services Agreement{community.legal_entity_name ? `: ${community.legal_entity_name}` : ""}
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3.5 mt-4">
        {rows.map((row) => (
          <p key={row.label} className="text-[13px] text-slate-300">
            {row.label}: <span className="font-bold text-white">{row.value || "—"}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default SiteContractTab;
