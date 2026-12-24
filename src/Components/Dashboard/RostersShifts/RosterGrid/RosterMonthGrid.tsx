import React from "react";
import { format, isSameDay, isSameMonth } from "date-fns";
import { IRosterShiftItem } from "@/types";
import { RS_BADGE_CYAN, RS_CARD } from "../rosterStyles";
import { cn } from "@/lib/utils";

interface RosterMonthGridProps {
  /** Whole weeks covering the month. */
  days: Date[];
  month: Date;
  today: Date;
  shifts: IRosterShiftItem[];
  onSelectDay: (day: Date) => void;
}

const RosterMonthGrid: React.FC<RosterMonthGridProps> = ({ days, month, today, shifts, onSelectDay }) => (
  <div className={cn(RS_CARD, "overflow-x-auto")}>
    <div className="min-w-[760px]">
      <div className="grid grid-cols-7 border-b border-[#1f2d46] bg-[#070d20]">
        {days.slice(0, 7).map((day) => (
          <span
            key={day.getDay()}
            className="flex h-[34px] items-center px-3 text-[10px] font-medium uppercase tracking-wider text-slate-400"
          >
            {format(day, "EEE")}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5 p-1.5">
        {days.map((day) => {
          const date = format(day, "yyyy-MM-dd");
          const dayShifts = shifts.filter((shift) => shift.date === date);
          const unfilled = dayShifts.filter((shift) => !shift.guard).length;
          const unpublished = dayShifts.filter((shift) => shift.guard && !shift.isPublished).length;
          const isToday = isSameDay(day, today);
          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDay(day)}
              aria-label={`Open week of ${format(day, "EEEE, MMMM d")}`}
              className={cn(
                "flex min-h-[84px] flex-col items-start gap-1 rounded-md border border-[#26354d] bg-[#111a2d] p-2 text-left text-[10px] transition-[filter] hover:brightness-125",
                isToday && "border-[#007991]",
                !isSameMonth(day, month) && "opacity-40"
              )}
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                {format(day, "d")}
                {isToday && <span className={cn(RS_BADGE_CYAN, "px-1 py-px text-[9px]")}>Today</span>}
              </span>
              <span className="text-slate-400">
                {dayShifts.length - unfilled} of {dayShifts.length} filled
              </span>
              {unfilled > 0 && <span className="font-medium text-[#ff5267]">{unfilled} unfilled</span>}
              {unpublished > 0 && <span className="text-[#58a6e8]">{unpublished} unpublished</span>}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

export default RosterMonthGrid;
