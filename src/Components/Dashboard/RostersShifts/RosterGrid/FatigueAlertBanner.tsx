import React from "react";
import { AlertTriangle } from "lucide-react";

interface FatigueAlertBannerProps {
  unfilledCount?: number;
  unfilledSite?: string;
  fatiguedOfficer?: string;
  consecutiveNights?: number;
}

const FatigueAlertBanner: React.FC<FatigueAlertBannerProps> = ({
  unfilledCount = 1,
  unfilledSite = "Ocean Ridge Heights (Marine Gate)",
  fatiguedOfficer = "Officer Jerome Sterling",
  consecutiveNights = 4,
}) => {
  return (
    <div className="bg-[#241407]/90 border border-amber-600/70 rounded-xl p-3.5 flex items-start gap-3 shadow-sm">
      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
      <div className="text-xs">
        <div className="font-bold text-amber-400 flex items-center gap-1.5">
          <span>Smart Roster Fatigue & Staffing Alert</span>
        </div>
        <p className="text-amber-200/90 mt-0.5 leading-relaxed">
          {unfilledCount} post at {unfilledSite} is unfilled due to missing check-in. {fatiguedOfficer} is on his {consecutiveNights}th consecutive night shift (Fatigue Rule triggered).
        </p>
      </div>
    </div>
  );
};

export default FatigueAlertBanner;

