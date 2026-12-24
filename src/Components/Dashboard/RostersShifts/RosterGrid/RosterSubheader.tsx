import React from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight } from "lucide-react";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
import { RS_BTN_GREEN, RS_CARD, RS_TAB_ACTIVE, RS_TAB_INACTIVE, RS_TAB_ITEM, RS_TABS } from "../rosterStyles";

export type RosterViewMode = "day" | "week" | "month";

interface RosterSubheaderProps {
  periodText: string;
  viewMode: RosterViewMode;
  onViewModeChange: (mode: RosterViewMode) => void;
  /** Omit to hide Prev / Next. */
  onStep?: (direction: 1 | -1) => void;
  onPublishRoster: () => void;
}

const STEP_BUTTON = "inline-flex items-center gap-0.5 text-slate-200 hover:text-[#00cde8] transition-colors";

const RosterSubheader: React.FC<RosterSubheaderProps> = ({
  periodText,
  viewMode,
  onViewModeChange,
  onStep,
  onPublishRoster,
}) => (
  <div className={cn(RS_CARD, "flex flex-col md:flex-row md:items-center justify-between gap-3 px-3 py-[7px]")}>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-white">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="size-3.5" />
        {periodText}
      </span>
      {onStep && (
        <span className="inline-flex items-center gap-2">
          <button type="button" onClick={() => onStep(-1)} className={STEP_BUTTON}>
            <ChevronLeft className="size-3" />
            Prev
          </button>
          <span aria-hidden>·</span>
          <button type="button" onClick={() => onStep(1)} className={STEP_BUTTON}>
            Next
            <ChevronRight className="size-3" />
          </button>
        </span>
      )}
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
      <Button type="button" onClick={onPublishRoster} className={cn(RS_BTN_GREEN, "rounded-lg text-[13px]")}>
        <Check className="size-3.5" strokeWidth={2.5} />
        Publish Roster
      </Button>
    </div>
  </div>
);

export default RosterSubheader;
