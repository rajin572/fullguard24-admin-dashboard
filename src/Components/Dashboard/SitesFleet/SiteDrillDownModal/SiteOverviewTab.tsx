import React from "react";
import { Check } from "lucide-react";
import { ISiteDetail } from "@/types";
import { SfStatCard } from "../shared/SitesFleetShared";
import { SF_PANEL, SF_CHIP, SF_TEXT_CYAN, SF_TEXT_EMERALD, SF_TEXT_AMBER } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteOverviewTabProps {
  site: ISiteDetail;
}

const SiteOverviewTab: React.FC<SiteOverviewTabProps> = ({ site }) => {
  const officers = [
    { label: "Community Admin:", value: site.communityAdmin },
    { label: "Head of Security:", value: site.headOfSecurity },
    { label: "Operations Supervisor:", value: site.operationsSupervisor },
    { label: "Geofence Radius:", value: site.geofenceRadius, highlight: true },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <SfStatCard
          label="On-Duty Guards"
          value={site.onDutyGuards}
          valueClassName={SF_TEXT_EMERALD}
          description={site.guardShiftRotation}
        />
        <SfStatCard
          label="Contract SLA Score"
          value={site.contractSlaScore}
          valueClassName={SF_TEXT_EMERALD}
          description={site.slaTarget}
        />
        <SfStatCard
          label="Open Incidents (24h)"
          value={site.openIncidents24h}
          valueClassName={SF_TEXT_AMBER}
          description={site.incidentsInvestigation}
        />
        <SfStatCard
          label="Contract Term"
          value={site.contractTerm}
          valueClassName="text-white"
          description={site.contractBilling}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className={cn(SF_PANEL, "border-[#1d2b43] px-4 py-3.5")}>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">
            Assigned Site Command Officers
          </h4>
          <div className="space-y-1">
            {officers.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3 text-[13px]">
                <span className="text-slate-300">{row.label}</span>
                <span className={cn("font-semibold text-right", row.highlight ? SF_TEXT_CYAN : "text-white")}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={cn(SF_PANEL, "border-[#1d2b43] px-4 py-3.5")}>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">
            Contract Scope &amp; Special Deployments
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {site.contractScopeDeployments.map((deployment) => (
              <span key={deployment} className={cn(SF_CHIP, "px-2 py-1.5 text-xs")}>
                <Check className="w-3 h-3 text-slate-200" />
                {deployment}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteOverviewTab;
