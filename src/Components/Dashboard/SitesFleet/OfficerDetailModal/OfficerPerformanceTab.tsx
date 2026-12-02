import React from "react";
import { ISiteOfficerDetail } from "@/types";
import { SfStatCard } from "../shared/SitesFleetShared";
import { SF_TEXT_CYAN, SF_TEXT_EMERALD } from "../sitesFleetStyles";

interface OfficerPerformanceTabProps {
  officer: ISiteOfficerDetail;
}

const OfficerPerformanceTab: React.FC<OfficerPerformanceTabProps> = ({ officer }) => {
  const perf = officer.performance;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <SfStatCard
        label="NFC Patrol Tour Score"
        value={perf.patrolScore}
        valueClassName={SF_TEXT_CYAN}
        description={perf.patrolScoreDesc}
        className="px-3 pb-4"
      />
      <SfStatCard
        label="Vigilance Challenge Score"
        value={perf.vigilanceScore}
        valueClassName={SF_TEXT_EMERALD}
        description={perf.vigilanceScoreDesc}
        className="px-3 pb-4"
      />
    </div>
  );
};

export default OfficerPerformanceTab;
