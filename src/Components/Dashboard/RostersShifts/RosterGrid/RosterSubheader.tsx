import React from "react";
import { Calendar, Check } from "lucide-react";
import { Button } from "@/Components/ui/button";

export type RosterViewMode = "day" | "week" | "month";

interface RosterSubheaderProps {
  currentDateText?: string;
  viewMode: RosterViewMode;
  onViewModeChange: (mode: RosterViewMode) => void;
  onPublishRoster: () => void;
}

const RosterSubheader: React.FC<RosterSubheaderProps> = ({
  currentDateText = "Today: Saturday, October 3, 2026",
  viewMode,
  onViewModeChange,
  onPublishRoster,
}) => {
  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {/* Date Indicator */}
      <div className="flex items-center gap-2 text-xs font-semibold text-white">
        <Calendar className="w-4 h-4 text-cyan-400 stroke-[2.2]" />
        <span>{currentDateText}</span>
      </div>

      {/* View Switcher & Publish Button */}
      <div className="flex items-center gap-3 self-end sm:self-auto">
        <div className="bg-[#070e1e] border border-[#18233c] p-1 rounded-lg flex items-center gap-1">
          <button
            type="button"
            onClick={() => onViewModeChange("day")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${viewMode === "day"
              ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200"
              }`}
          >
            Day View
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("week")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${viewMode === "week"
              ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200"
              }`}
          >
            Week View
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("month")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${viewMode === "month"
              ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200"
              }`}
          >
            Month View
          </button>
        </div>

        <Button
          onClick={onPublishRoster}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs h-8 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
        >
          <Check className="w-3.5 h-3.5 stroke-[2.8]" />
          Publish Roster
        </Button>
      </div>
    </div>
  );
};

export default RosterSubheader;

