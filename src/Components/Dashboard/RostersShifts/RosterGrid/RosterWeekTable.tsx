import React from "react";
import { format, isSameDay } from "date-fns";
import { TriangleAlert } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IRosterPost, IRosterShiftItem } from "@/types";
import { shortName } from "../rosterChecks";
import {
  RS_BADGE_CYAN,
  RS_CARD,
  RS_MUTED,
  RS_TABLE,
  RS_TABLE_HEADER_ROW,
  RS_TABLE_ROW,
  RS_TITLE,
} from "../rosterStyles";
import { cn } from "@/lib/utils";

interface RosterWeekTableProps {
  posts: IRosterPost[];
  days: Date[];
  today: Date;
  shifts: IRosterShiftItem[];
  onSelectShift: (shift: IRosterShiftItem) => void;
}

const CELL_STYLES = {
  published: "border-[#26354d] bg-[#111a2d]",
  unpublished: "border-[#1b557a] bg-[#0a2236]",
  fatigue: "border-[#80551f] bg-[#251810]",
  unfilled: "border-[#9c2230] bg-[#2a0b14]",
};

const LEGEND: { kind: keyof typeof CELL_STYLES; label: string }[] = [
  { kind: "published", label: "Published" },
  { kind: "unpublished", label: "Assigned · not yet published" },
  { kind: "fatigue", label: "Fatigue risk" },
  { kind: "unfilled", label: "Unfilled" },
];

const CELL = "flex h-[50px] w-full flex-col justify-center rounded-md border px-2 transition-[filter] hover:brightness-125";

const ShiftCell: React.FC<{ shift: IRosterShiftItem; onClick: () => void }> = ({ shift, onClick }) => {
  const day = format(new Date(`${shift.date}T00:00:00`), "EEE, MMM d");

  if (!shift.guard) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Fill shift: ${shift.post.name}, ${day}`}
        className={cn(CELL, CELL_STYLES.unfilled, "items-center text-[#ff5267]")}
      >
        <span className="text-xs font-semibold">+ Fill Shift</span>
        <span className="text-[10px]">Unfilled</span>
      </button>
    );
  }

  const kind = shift.consecutiveNights ? "fatigue" : shift.isPublished ? "published" : "unpublished";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Reassign ${shift.guard.name}: ${shift.post.name}, ${day}`}
      className={cn(CELL, CELL_STYLES[kind], "items-start")}
    >
      <span className="text-xs font-medium text-slate-100">{shortName(shift.guard)}</span>
      {kind === "fatigue" && (
        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#ffb52b]">
          <TriangleAlert className="size-2.5" />
          {shift.consecutiveNights}th consecutive night
        </span>
      )}
      {kind === "unpublished" && (
        <span className="mt-0.5 text-[10px] text-[#58a6e8]">Unpublished · {shift.shiftType.split(" ")[0]}</span>
      )}
      {kind === "published" && (
        <span className="mt-0.5 text-[10px] text-slate-500">
          {shift.shiftType.split(" ")[0]} {shift.shiftHours.replace("-", "–")}
        </span>
      )}
    </button>
  );
};

const RosterWeekTable: React.FC<RosterWeekTableProps> = ({ posts, days, today, shifts, onSelectShift }) => {
  const columns: Column<IRosterPost>[] = [
    {
      header: "Site & Post Assignment",
      accessorKey: "name",
      width: 210,
      render: (_, post) => (
        <>
          <p className={RS_TITLE}>{post.name}</p>
          <p className={cn(RS_MUTED, "mt-1")}>{post.site}</p>
        </>
      ),
    },
    ...days.map((day): Column<IRosterPost> => {
      const isToday = isSameDay(day, today);
      const date = format(day, "yyyy-MM-dd");
      return {
        header: (
          <span className={cn("inline-flex items-center gap-1.5", isToday && "text-[#00cde8]")}>
            {format(day, "EEE d")}
            {isToday && <span className={cn(RS_BADGE_CYAN, "px-1 py-px text-[9px]")}>Today</span>}
          </span>
        ),
        accessorKey: "_id",
        width: 126,
        cellClassName: "px-1! py-1.5!",
        render: (_, post) => {
          const shift = shifts.find((item) => item.post._id === post._id && item.date === date);
          return shift && <ShiftCell shift={shift} onClick={() => onSelectShift(shift)} />;
        },
      };
    }),
  ];

  return (
    <div className={RS_CARD}>
      <ReusableTable<IRosterPost>
        data={posts}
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
        <p className="text-slate-500">Click any shift to Reassign · click an empty slot to Fill Shift</p>
      </div>
    </div>
  );
};

export default RosterWeekTable;
