import React from "react";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import { cn } from "@/lib/utils";
import { RS_TAB_ACTIVE, RS_TAB_INACTIVE, RS_TAB_ITEM, RS_TABS } from "./rosterStyles";

export type RosterTabKey = "roster" | "leave" | "overtime";

interface RostersHeaderProps {
  activeTab: RosterTabKey;
  onTabChange: (tab: RosterTabKey) => void;
  pendingLeaves: number;
  pendingOvertime: number;
}

const withCount = (label: string, pending: number) => (pending ? `${label} (${pending})` : label);

const RostersHeader: React.FC<RostersHeaderProps> = ({ activeTab, onTabChange, pendingLeaves, pendingOvertime }) => (
  <div className="flex flex-col lg:flex-row items-start justify-between gap-4 pb-4 border-b border-[#212d42]">
    <div>
      <span className="block leading-none text-[10px] font-semibold tracking-wider text-[#00bbd4] uppercase">
        Workforce Scheduling
      </span>
      <h1 className="text-lg font-semibold tracking-tight text-white mt-2.5 leading-tight">
        Guard Rosters &amp; Duty Management
      </h1>
      <p className="text-[13px] text-slate-400 mt-1">
        Shift scheduling, consecutive night tracking, leave approvals, and overtime approvals
      </p>
    </div>

    <ReuseTabs
      options={[
        { value: "roster", label: "Roster Grid" },
        { value: "leave", label: withCount("Leave Board", pendingLeaves) },
        { value: "overtime", label: withCount("Additional Duty / Overtime", pendingOvertime) },
      ]}
      value={activeTab}
      onChange={(value) => onTabChange(value as RosterTabKey)}
      className={cn(RS_TABS, "max-w-full overflow-x-auto shrink-0")}
      itemClassName={RS_TAB_ITEM}
      activeItemClassName={RS_TAB_ACTIVE}
      inactiveItemClassName={RS_TAB_INACTIVE}
    />
  </div>
);

export default RostersHeader;
