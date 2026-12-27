import React from "react";
import { format, isSameDay, isSameMonth, isWithinInterval } from "date-fns";
import { IRosterShift } from "@/types";
import { coversDay, isCancelled, isFocusShift, isUnfilled, RosterFocus } from "../rosterUtils";
import { RS_BADGE_CYAN, RS_CARD } from "../rosterStyles";
import { cn } from "@/lib/utils";

interface RosterMonthGridProps {
  /** Whole weeks covering the month. */
  days: Date[];
  month: Date;
  shifts: IRosterShift[];
  focus: RosterFocus | null;
  onSelectDay: (day: Date) => void;
}

const RosterMonthGrid: React.FC<RosterMonthGridProps> = ({ days, month, shifts, focus, onSelectDay }) => (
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
          const dayShifts = shifts.filter((shift) => coversDay(shift, day) && !isCancelled(shift));
          const unfilled = dayShifts.filter(isUnfilled).length;
          const focused = dayShifts.filter((shift) => isFocusShift(shift, focus)).length;
          const isLeaveDay = focus?.kind === "leave" && isWithinInterval(day, focus);
          const isToday = isSameDay(day, new Date());
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelectDay(day)}
              aria-label={`Open week of ${format(day, "EEEE, MMMM d")}`}
              className={cn(
                "flex min-h-[84px] flex-col items-start gap-1 rounded-md border border-[#26354d] bg-[#111a2d] p-2 text-left text-[10px] transition-[filter] hover:brightness-125",
                isToday && "border-[#007991]",
                isLeaveDay && "border-[#80551f] bg-[#1d1713]",
                focused > 0 && "border-2 border-dashed border-[#ffb52b] bg-[#33230a]",
                !isSameMonth(day, month) && !focused && "opacity-40"
              )}
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                {format(day, "d")}
                {isToday && <span className={cn(RS_BADGE_CYAN, "px-1 py-px text-[9px]")}>Today</span>}
              </span>
              <span className="text-slate-400">
                {dayShifts.length ? `${dayShifts.length - unfilled} of ${dayShifts.length} filled` : "No shifts"}
              </span>
              {unfilled > 0 && <span className="font-medium text-[#ff5267]">{unfilled} unfilled</span>}
              {focused > 0 && (
                <span className="font-semibold text-[#ffb52b]">
                  {focused} to {focus?.kind === "leave" ? "unassign" : "update"}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

export default RosterMonthGrid;
