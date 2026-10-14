import React from "react";
import { ISiteGuardItem } from "@/types";

interface SiteGuardsTabProps {
  guards: ISiteGuardItem[];
  siteName: string;
  onSelectGuard: (guard: ISiteGuardItem) => void;
}

const SiteGuardsTab: React.FC<SiteGuardsTabProps> = ({
  guards,
  siteName,
  onSelectGuard,
}) => {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase">
        Guards Currently Deployed at {siteName} ({guards.length})
      </h4>

      <div className="divide-y divide-[#18233c] border border-[#18233c] rounded-xl bg-[#0b1426] overflow-hidden">
        {guards.map((guard) => (
          <div
            key={guard._id}
            onClick={() => onSelectGuard(guard)}
            className="p-3.5 sm:p-4 flex items-center justify-between hover:bg-[#101b33] cursor-pointer transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#182747] border border-[#233863] flex items-center justify-center text-cyan-400 font-bold text-sm shrink-0 group-hover:border-cyan-500 transition-colors">
                {guard.initials}
              </div>

              <div>
                <h5 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {guard.name}
                </h5>
                <p className="text-xs text-slate-400">
                  {guard.officerId.toUpperCase()} • {guard.designation}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-medium text-cyan-400 block">
                {guard.assignedPost}
              </span>
              <span className="text-[11px] font-bold text-emerald-400 tracking-wider uppercase">
                ON DUTY
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SiteGuardsTab;

