import React from "react";
import { format, isSameDay, isWithinInterval } from "date-fns";
import { Check, Plus, TriangleAlert } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IRosterShift } from "@/types";
import {
  coversDay,
  isCancelled,
  isFocusShift,
  isLongShift,
  isSameSlot,
  isUnfilled,
  NIGHT_LIMIT,
  NO_POST,
  officerName,
  postName,
  RosterFocus,
  RosterSelection,
  RosterSlot,
  shiftDaysText,
  shiftHours,
  shiftTypeLabel,
} from "../rosterUtils";
import { RS_BADGE_CYAN, RS_CARD, RS_TABLE, RS_TABLE_HEADER_ROW, RS_TABLE_ROW, RS_TITLE } from "../rosterStyles";
import { cn } from "@/lib/utils";

interface RosterWeekTableProps {
  posts: string[];
  days: Date[];
  shifts: IRosterShift[];
  nightStreaks: Map<number, number>;
  focus: RosterFocus | null;
  /** Null when not selecting. */
  selection: RosterSelection | null;
  onToggleShift: (id: number) => void;
  onToggleSlot: (slot: RosterSlot) => void;
  onOpenShift: (shift: IRosterShift) => void;
  onAddShift: (slot: RosterSlot) => void;
}

const CELL_STYLES = {
  assigned: "border-[#26354d] bg-[#111a2d]",
  fatigue: "border-[#80551f] bg-[#251810]",
  unfilled: "border-[#9c2230] bg-[#2a0b14]",
  focus: "border-2 border-dashed border-[#ffb52b] bg-[#33230a]",
};

const LEGEND: { kind: keyof typeof CELL_STYLES; label: string }[] = [
  { kind: "assigned", label: "Assigned" },
  { kind: "fatigue", label: "Fatigue risk" },
  { kind: "unfilled", label: "Unfilled" },
];

const CELL =
  "relative flex min-h-[50px] w-full flex-col justify-center rounded-md border px-2 py-1 text-left transition-[filter] hover:brightness-125";

interface ShiftCellProps {
  shift: IRosterShift;
  day: Date;
  nights: number;
  focus: RosterFocus | null;
  isSelected: boolean;
  onClick: () => void;
}

const ShiftCell: React.FC<ShiftCellProps> = ({ shift, day, nights, focus, isSelected, onClick }) => {
  const isFocused = isFocusShift(shift, focus);
  const kind = isFocused ? "focus" : isUnfilled(shift) ? "unfilled" : nights >= NIGHT_LIMIT ? "fatigue" : "assigned";
  const title = isCancelled(shift) ? "Cancelled" : shift.user_id ? officerName(shift) : "Unfilled";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      aria-label={`${title}: ${postName(shift)}, ${format(day, "EEE, MMM d")}, ${shiftHours(shift)}`}
      className={cn(CELL, CELL_STYLES[kind], isCancelled(shift) && "opacity-60", isSelected && "ring-2 ring-[#00cde8]")}
    >
      <span className={cn("max-w-full truncate text-xs font-medium text-slate-100", kind === "unfilled" && "text-[#ff5267]")}>
        {title}
      </span>
      <span className="mt-0.5 text-[10px] text-slate-400">
        {isLongShift(shift) ? `One shift, ${shiftDaysText(shift)}` : `${shiftTypeLabel(shift)} ${shiftHours(shift)}`}
      </span>
      {isFocused && (
        <span className="mt-0.5 text-[10px] font-semibold text-[#ffb52b]">
          {focus?.kind === "leave" ? "On leave · unassign" : "Overtime · update"}
        </span>
      )}
      {kind === "fatigue" && (
        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#ffb52b]">
          <TriangleAlert className="size-2.5" />
          {nights} nights in a row
        </span>
      )}
      {isSelected && <Check className="absolute right-1 top-1 size-3 text-[#00cde8]" strokeWidth={3} />}
    </button>
  );
};

const RosterWeekTable: React.FC<RosterWeekTableProps> = ({
  posts,
  days,
  shifts,
  nightStreaks,
  focus,
  selection,
  onToggleShift,
  onToggleSlot,
  onOpenShift,
  onAddShift,
}) => {
  const rows = posts.map((name) => ({ name }));

  const columns: Column<{ name: string }>[] = [
    {
      header: "Post",
      accessorKey: "name",
      width: 180,
      cellClassName: "whitespace-normal!",
      render: (_, post) => <p className={RS_TITLE}>{post.name}</p>,
    },
    ...days.map((day): Column<{ name: string }> => {
      const isToday = isSameDay(day, new Date());
      const isLeaveDay = focus?.kind === "leave" && isWithinInterval(day, focus);
      return {
        header: (
          <span
            className={cn(
              "inline-flex items-center gap-1.5",
              isToday && "text-[#00cde8]",
              isLeaveDay && "text-[#ffb52b]"
            )}
          >
            {format(day, "EEE d")}
            {isToday && <span className={cn(RS_BADGE_CYAN, "px-1 py-px text-[9px]")}>Today</span>}
            {isLeaveDay && <span className="rounded-xs border border-[#80551f] px-1 py-px text-[9px]">Leave</span>}
          </span>
        ),
        accessorKey: "name",
        width: 130,
        cellClassName: "px-1! py-1.5! align-top",
        render: (_, post) => {
          const dayShifts = shifts.filter((shift) => postName(shift) === post.name && coversDay(shift, day));
          if (dayShifts.length === 0) {
            const slot = { post: post.name, day };
            const isSelected = !!selection?.slots.some((item) => isSameSlot(item, slot));
            return (
              <button
                type="button"
                disabled={!!selection && post.name === NO_POST}
                onClick={() => (selection ? onToggleSlot(slot) : onAddShift(slot))}
                aria-pressed={selection ? isSelected : undefined}
                aria-label={`${selection ? "Select empty slot" : "Add shift"}: ${post.name}, ${format(day, "EEE, MMM d")}`}
                className={cn(
                  "flex h-[50px] w-full items-center justify-center gap-1 rounded-md border border-dashed border-[#26354d] text-[11px] text-slate-500 transition-colors enabled:hover:border-[#007991] enabled:hover:text-[#37d4ef] disabled:opacity-40",
                  isSelected && "border-solid border-[#007991] text-[#37d4ef] ring-2 ring-[#00cde8]"
                )}
              >
                {isSelected ? <Check className="size-3" strokeWidth={3} /> : <Plus className="size-3" />}
                {isSelected ? "Selected" : selection ? "Select" : "Add"}
              </button>
            );
          }
          return (
            <div className="space-y-1">
              {dayShifts.map((shift) => (
                <ShiftCell
                  key={shift.id}
                  shift={shift}
                  day={day}
                  nights={nightStreaks.get(shift.id) ?? 0}
                  focus={focus}
                  isSelected={!!selection?.ids.includes(shift.id)}
                  onClick={() => (selection ? onToggleShift(shift.id) : onOpenShift(shift))}
                />
              ))}
            </div>
          );
        },
      };
    }),
  ];

  if (rows.length === 0) {
    return (
      <p className={cn(RS_CARD, "py-14 text-center text-sm text-slate-400")}>
        No shifts this week. Use Add Shift to create one.
      </p>
    );
  }

  return (
    <div className={RS_CARD}>
      <ReusableTable<{ name: string }>
        data={rows}
        columns={columns}
        headerRowClassName={RS_TABLE_HEADER_ROW}
        rowClassName={cn(RS_TABLE_ROW, "last:border-b hover:bg-transparent")}
        containerClassName={RS_TABLE}
      />
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-3 py-2 text-[11px]">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-300">
          {LEGEND.map(({ kind, label }) => (
            <li key={kind} className="inline-flex items-center gap-1.5">
              <span className={cn("size-3 rounded-[3px] border", CELL_STYLES[kind])} />
              {label}
            </li>
          ))}
        </ul>
        <p className="text-slate-500">
          {selection ? "Click shifts or empty slots to select them" : "Click a shift to see, reassign or edit it · click an empty slot to add one"}
        </p>
      </div>
    </div>
  );
};

export default RosterWeekTable;
