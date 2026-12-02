import React from "react";
import { ISiteGuardItem } from "@/types";
import { OfficerAvatar } from "../shared/SitesFleetShared";
import { SF_TEXT_CYAN, SF_TEXT_EMERALD } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteGuardsTabProps {
  guards: ISiteGuardItem[];
  siteName: string;
  onSelectGuard: (guard: ISiteGuardItem) => void;
}

const SiteGuardsTab: React.FC<SiteGuardsTabProps> = ({ guards, siteName, onSelectGuard }) => {
  return (
    <div>
      <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-2">
        Guards Currently Deployed at {siteName} ({guards.length})
      </h4>

      <div className="divide-y divide-[#253249] border-b border-[#253249]">
        {guards.map((guard, idx) => (
          <button
            key={guard._id}
            type="button"
            onClick={() => onSelectGuard(guard)}
            className="w-full py-2 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <OfficerAvatar initials={guard.initials} avatarUrl={guard.avatarUrl} size="md" toneIndex={idx} />
              <div className="min-w-0">
                <h5 className="text-sm font-semibold text-white group-hover:text-[#00cde8] transition-colors truncate">
                  {guard.name}
                </h5>
                <p className="text-xs text-slate-400 mt-0.5">
                  {guard.badgeNumber} • {guard.designation}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0 max-w-[150px]">
              <span className={cn("block font-mono text-xs leading-[17px]", SF_TEXT_CYAN)}>
                {guard.assignedPost}
              </span>
              {guard.onDuty ? (
                <span className={cn("text-[10px] font-bold uppercase tracking-wide", SF_TEXT_EMERALD)}>
                  On Duty
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Off Duty
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SiteGuardsTab;
