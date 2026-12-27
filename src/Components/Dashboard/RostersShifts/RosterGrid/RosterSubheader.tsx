import React from "react";
import { CalendarDays, ChevronLeft, ChevronRight, ListChecks, Plus } from "lucide-react";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
import { ICommunityListItem } from "@/types";
import {
  RS_BTN_DARK,
  RS_BTN_GREEN,
  RS_CARD,
  RS_TAB_ACTIVE,
  RS_TAB_INACTIVE,
  RS_TAB_ITEM,
  RS_TABS,
} from "../rosterStyles";

export type RosterViewMode = "day" | "week" | "month";

interface RosterSubheaderProps {
  communities: ICommunityListItem[];
  communityId: number;
  onCommunityChange: (id: number) => void;
  periodText: string;
  viewMode: RosterViewMode;
  onViewModeChange: (mode: RosterViewMode) => void;
  onStep: (direction: 1 | -1) => void;
  onToday: () => void;
  isSelecting: boolean;
  /** Omit to hide the button. */
  onToggleSelecting?: () => void;
  onAddShift: () => void;
}

const STEP_BUTTON = "inline-flex items-center gap-0.5 text-slate-200 hover:text-[#00cde8] transition-colors";

const RosterSubheader: React.FC<RosterSubheaderProps> = ({
  communities,
  communityId,
  onCommunityChange,
  periodText,
  viewMode,
  onViewModeChange,
  onStep,
  onToday,
  isSelecting,
  onToggleSelecting,
  onAddShift,
}) => (
  <div className={cn(RS_CARD, "flex flex-col xl:flex-row xl:items-center justify-between gap-3 px-3 py-[7px]")}>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold text-white">
      <ReuseFilterSelect
        options={communities.map((community) => ({ value: String(community.id), label: community.name }))}
        value={String(communityId)}
        onChange={(value) => onCommunityChange(Number(value))}
        placeholder="Select site"
        triggerClassName="h-[34px]! rounded-md border-[#2b3b54] bg-[#05091b] px-2.5 text-[13px]! text-slate-200 max-w-[260px]"
      />
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="size-3.5" />
        {periodText}
      </span>
      <span className="inline-flex items-center gap-2">
        <button type="button" onClick={() => onStep(-1)} className={STEP_BUTTON}>
          <ChevronLeft className="size-3" />
          Prev
        </button>
        <span aria-hidden>·</span>
        <button type="button" onClick={onToday} className={STEP_BUTTON}>
          Today
        </button>
        <span aria-hidden>·</span>
        <button type="button" onClick={() => onStep(1)} className={STEP_BUTTON}>
          Next
          <ChevronRight className="size-3" />
        </button>
      </span>
    </div>

    <div className="flex flex-wrap items-center gap-3">
      <ReuseTabs
        options={[
          { value: "day", label: "Day View" },
          { value: "week", label: "Week View" },
          { value: "month", label: "Month View" },
        ]}
        value={viewMode}
        onChange={(value) => onViewModeChange(value as RosterViewMode)}
        className={RS_TABS}
        itemClassName={RS_TAB_ITEM}
        activeItemClassName={RS_TAB_ACTIVE}
        inactiveItemClassName={RS_TAB_INACTIVE}
      />
      {onToggleSelecting && (
        <Button
          type="button"
          onClick={onToggleSelecting}
          aria-pressed={isSelecting}
          className={cn(RS_BTN_DARK, "gap-1 rounded-lg text-[13px]", isSelecting && "border-[#007991] text-[#37d4ef]")}
        >
          <ListChecks className="size-3.5" />
          {isSelecting ? "Cancel Selection" : "Select Shifts"}
        </Button>
      )}
      <Button type="button" onClick={onAddShift} className={cn(RS_BTN_GREEN, "rounded-lg text-[13px]")}>
        <Plus className="size-3.5" strokeWidth={2.5} />
        Add Shift
      </Button>
    </div>
  </div>
);

export default RosterSubheader;
