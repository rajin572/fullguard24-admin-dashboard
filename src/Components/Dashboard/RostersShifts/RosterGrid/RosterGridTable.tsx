import React from "react";
import { Eye, Plus, TriangleAlert } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Checkbox } from "@/Components/ui/checkbox";
import { Button } from "@/Components/ui/button";
import { IRosterShift } from "@/types";
import {
  RS_BTN_DARK,
  RS_BTN_RED,
  RS_CARD,
  RS_CHECKBOX,
  RS_MUTED,
  RS_TABLE,
  RS_TABLE_HEADER_ROW,
  RS_TABLE_ROW,
  RS_TEXT,
  RS_TITLE,
} from "../rosterStyles";
import { isFocusShift, isUnfilled, NIGHT_LIMIT, officerName, postName, RosterFocus, shiftHours, shiftTypeLabel } from "../rosterUtils";
import ShiftStatusBadge from "../shared/ShiftStatusBadge";
import { cn } from "@/lib/utils";

interface RosterGridTableProps {
  shifts: IRosterShift[];
  nightStreaks: Map<number, number>;
  focus: RosterFocus | null;
  /** Null when not selecting. */
  selectedIds: number[] | null;
  onToggleShift: (id: number) => void;
  onOpenShift: (shift: IRosterShift) => void;
  onAssignShift: (shift: IRosterShift) => void;
}

const RosterGridTable: React.FC<RosterGridTableProps> = ({
  shifts,
  nightStreaks,
  focus,
  selectedIds,
  onToggleShift,
  onOpenShift,
  onAssignShift,
}) => {
  const columns: Column<IRosterShift>[] = [
    ...(selectedIds
      ? [
          {
            header: "",
            accessorKey: "id",
            width: 36,
            render: (_, shift) => (
              <Checkbox
                checked={selectedIds.includes(shift.id)}
                onCheckedChange={() => onToggleShift(shift.id)}
                aria-label={`Select ${postName(shift)}, ${shiftHours(shift)}`}
                className={RS_CHECKBOX}
              />
            ),
          } satisfies Column<IRosterShift>,
        ]
      : []),
    {
      header: "Post",
      accessorKey: "assigned_tactical_post",
      width: 226,
      render: (_, shift) => (
        <>
          <p className={RS_TITLE}>{postName(shift)}</p>
          <p className={cn(RS_MUTED, "mt-1 capitalize")}>
            {[shift.designation, shift.post_role].filter(Boolean).join(" · ")}
          </p>
        </>
      ),
    },
    {
      header: "Officer Assigned",
      accessorKey: "user",
      width: 190,
      render: (_, shift) =>
        isUnfilled(shift) ? (
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#ff5267]">
            <TriangleAlert className="size-3.5" />
            UNFILLED POST
          </span>
        ) : (
          <>
            <span className={RS_TEXT}>{shift.user_id ? officerName(shift) : "-"}</span>
            {isFocusShift(shift, focus) && (
              <p className="mt-1 text-[11px] font-semibold text-[#ffb52b]">
                {focus?.kind === "leave" ? "On leave · unassign" : "Overtime approved · update"}
              </p>
            )}
          </>
        ),
    },
    {
      header: "Shift Type",
      accessorKey: "shift_type",
      width: 100,
      render: (_, shift) => <span className={RS_TEXT}>{shiftTypeLabel(shift)}</span>,
    },
    {
      header: "Shift Hours",
      accessorKey: "shift_starts_at",
      width: 110,
      render: (_, shift) => <span className={RS_TEXT}>{shiftHours(shift)}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 100,
      render: (_, shift) => <ShiftStatusBadge shift={shift} />,
    },
    {
      header: "Fatigue",
      accessorKey: "is_checked_in",
      width: 170,
      render: (_, shift) => {
        const nights = nightStreaks.get(shift.id) ?? 0;
        return nights >= NIGHT_LIMIT ? (
          <span className="inline-flex items-center gap-1 bg-[#4b3600] px-1.5 py-0.5 text-[10px] font-semibold text-[#ffc01b]">
            <TriangleAlert className="size-3" />
            Fatigue Warning ({nights} nights)
          </span>
        ) : (
          <span className={RS_TEXT}>Normal</span>
        );
      },
    },
    {
      header: "Actions",
      accessorKey: "id",
      width: 150,
      render: (_, shift) => (
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            onClick={() => onAssignShift(shift)}
            className={shift.user_id ? RS_BTN_DARK : RS_BTN_RED}
          >
            {!shift.user_id && <Plus className="size-3.5" />}
            {shift.user_id ? "Reassign" : "Fill Shift"}
          </Button>
          <Button
            type="button"
            onClick={() => onOpenShift(shift)}
            aria-label={`Details: ${postName(shift)}, ${shiftHours(shift)}`}
            className={cn(RS_BTN_DARK, "px-2")}
          >
            <Eye className="size-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={RS_CARD}>
      {shifts.length === 0 ? (
        <p className="py-14 text-center text-sm text-slate-400">No shifts on this day. Use Add Shift to create one.</p>
      ) : (
        <ReusableTable<IRosterShift>
          data={shifts}
          columns={columns}
          headerRowClassName={RS_TABLE_HEADER_ROW}
          rowClassName={RS_TABLE_ROW}
          containerClassName={RS_TABLE}
        />
      )}
    </div>
  );
};

export default RosterGridTable;
