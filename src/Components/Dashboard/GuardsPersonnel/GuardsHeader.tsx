import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { cn } from "@/lib/utils";

interface GuardsHeaderProps {
  /** Undefined while the list is loading. */
  total?: number;
  onEnrolOfficer: () => void;
}

const GuardsHeader: React.FC<GuardsHeaderProps> = ({ total, onEnrolOfficer }) => (
  <div className="flex flex-col sm:flex-row items-start justify-between gap-3 pb-5 border-b border-[#212d42]">
    <div>
      <span className="block leading-none text-[10px] font-semibold tracking-wider text-[#00bbd4] uppercase">
        Security Personnel Directory
      </span>
      <h1 className="text-xl font-semibold tracking-tight text-white mt-2 leading-tight">
        Guards &amp; Security Officers
      </h1>
      <p className="text-[13px] text-slate-400 mt-1">
        Workforce roster, PSRA licensing compliance, issued telemetry hardware, and field deployments.
      </p>
    </div>

    <div className="flex items-center gap-2 shrink-0 sm:mt-3.5">
      <span className="text-[11px] font-medium text-slate-300">
        Total Officers: <span className="font-semibold text-[#00d199]">{total ?? "—"}</span>
      </span>
      <Button type="button" onClick={onEnrolOfficer} className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}>
        <Plus className="size-3.5" />
        Enrol Officer
      </Button>
    </div>
  </div>
);

export default GuardsHeader;
