import React from "react";

export type RosterTabKey = "roster" | "leave" | "overtime";

interface RostersHeaderProps {
  activeTab: RosterTabKey;
  onTabChange: (tab: RosterTabKey) => void;
  leaveCount?: number;
}

const RostersHeader: React.FC<RostersHeaderProps> = ({
  activeTab,
  onTabChange,
  leaveCount = 3,
}) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
      <div>
        <div className="text-[11px] font-bold tracking-wider text-cyan-400 uppercase font-mono mb-1">
          WORKFORCE SCHEDULING
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Guard Rosters & Duty Management
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Shift scheduling, fatigue management, consecutive night tracking, leave approvals, and overtime logging
        </p>
      </div>

      {/* 3 Top View Tabs */}
      <div className="bg-[#0b1329] border border-[#18233c] p-1 rounded-xl flex items-center gap-1 self-start lg:self-auto shrink-0">
        <button
          type="button"
          onClick={() => onTabChange("roster")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "roster"
            ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-sm"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Roster Grid
        </button>

        <button
          type="button"
          onClick={() => onTabChange("leave")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "leave"
            ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-sm"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Leave Board ({leaveCount})
        </button>

        <button
          type="button"
          onClick={() => onTabChange("overtime")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "overtime"
            ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-sm"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Additional Duty / Overtime
        </button>
      </div>
    </div>
  );
};

export default RostersHeader;

