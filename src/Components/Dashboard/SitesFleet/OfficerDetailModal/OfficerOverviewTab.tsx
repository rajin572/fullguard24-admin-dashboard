import React from "react";
import { Check } from "lucide-react";
import { ISiteOfficerDetail } from "@/types";
import { SF_CHIP, SF_PANEL, SF_TEXT_CYAN, SF_TEXT_EMERALD } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface OfficerOverviewTabProps {
  officer: ISiteOfficerDetail;
}

const OfficerOverviewTab: React.FC<OfficerOverviewTabProps> = ({ officer }) => {
  const fields = [
    { label: "PSRA Registration Number", value: officer.psraNumber, sub: officer.psraActiveUntil },
    { label: "Police Record Clearance", value: officer.policeRecordClearance, sub: officer.policeRecordValidUntil },
    { label: "Current Shift Assignment", value: officer.shiftAssignment },
    { label: "Assigned Tactical Post", value: officer.tacticalPost, highlight: true },
  ];

  return (
    <div className="space-y-4">
      <div className={cn(SF_PANEL, "border-[#29384f] px-4 py-4")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
          {fields.map((f) => (
            <div key={f.label}>
              <span className="block text-[11px] text-slate-300">{f.label}</span>
              <span className={cn("block text-sm font-bold mt-1.5", f.highlight ? SF_TEXT_CYAN : "text-white")}>
                {f.value}
              </span>
              {f.sub && <span className={cn("block text-[11px] mt-1.5", SF_TEXT_EMERALD)}>{f.sub}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className={cn(SF_PANEL, "border-[#29384f] px-4 py-3.5")}>
        <h4 className="text-sm font-medium text-white uppercase tracking-wide mb-2.5">Verified Competencies</h4>
        <div className="flex flex-wrap gap-1.5">
          {officer.verifiedCompetencies.map((comp) => (
            <span key={comp} className={cn(SF_CHIP, "px-2 py-1 text-[11px]")}>
              <Check className="w-3 h-3" />
              {comp}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfficerOverviewTab;
