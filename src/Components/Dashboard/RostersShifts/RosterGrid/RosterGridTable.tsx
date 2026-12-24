import React from "react";
import { Plus, TriangleAlert } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { IRosterShiftItem, RosterShiftStatus } from "@/types";
import {
  RS_BADGE_BLUE,
  RS_BADGE_GREEN,
  RS_BADGE_RED,
  RS_BTN_DARK,
  RS_BTN_RED,
  RS_CARD,
  RS_MUTED,
  RS_TABLE,
  RS_TABLE_HEADER_ROW,
  RS_TABLE_ROW,
  RS_TEXT,
  RS_TITLE,
} from "../rosterStyles";
import { cn } from "@/lib/utils";

interface RosterGridTableProps {
  shifts: IRosterShiftItem[];
  onSelectShift: (shift: IRosterShiftItem) => void;
}

const STATUS_BADGE: Record<RosterShiftStatus, { label: string; className: string }> = {
  CHECKED_IN: { label: "Checked In", className: RS_BADGE_GREEN },
  SCHEDULED: { label: "Scheduled", className: RS_BADGE_BLUE },
  UNFILLED: { label: "Unfilled", className: RS_BADGE_RED },
};

const RosterGridTable: React.FC<RosterGridTableProps> = ({ shifts, onSelectShift }) => {
  const columns: Column<IRosterShiftItem>[] = [
    {
      header: "Site & Post Assignment",
      accessorKey: "post",
      width: 226,
      render: (_, { post }) => (
        <>
          <p className={RS_TITLE}>{post.name}</p>
          <p className={cn(RS_MUTED, "mt-1")}>{post.site}</p>
        </>
      ),
    },
    {
      header: "Officer Assigned",
      accessorKey: "guard",
      width: 190,
      render: (_, { guard }) =>
        guard ? (
          <span className={RS_TEXT}>Officer {guard.name}</span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#ff5267]">
            <TriangleAlert className="size-3.5" />
            UNFILLED POST
          </span>
        ),
    },
    {
      header: "Shift Type",
      accessorKey: "shiftType",
      width: 160,
      render: (_, row) => <span className={RS_TEXT}>{row.shiftType}</span>,
    },
    {
      header: "Shift Hours",
      accessorKey: "shiftHours",
      width: 110,
      render: (_, row) => <span className={RS_TEXT}>{row.shiftHours}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 100,
      render: (_, row) => (
        <span className={STATUS_BADGE[row.status].className}>{STATUS_BADGE[row.status].label}</span>
      ),
    },
    {
      header: "Fatigue / Smart Indicators",
      accessorKey: "consecutiveNights",
      width: 184,
      render: (_, row) =>
        row.consecutiveNights ? (
          <>
            <span className="inline-flex items-center gap-1 bg-[#4b3600] px-1.5 py-0.5 text-[10px] font-semibold text-[#ffc01b]">
              <TriangleAlert className="size-3" />
              Fatigue Warning ({row.consecutiveNights} nights)
            </span>
            <p className={cn(RS_MUTED, "mt-1")}>Overtime Risk</p>
          </>
        ) : (
          <span className={RS_TEXT}>Normal</span>
        ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 100,
      render: (_, row) =>
        row.guard ? (
          <Button type="button" onClick={() => onSelectShift(row)} className={RS_BTN_DARK}>
            Reassign
          </Button>
        ) : (
          <Button type="button" onClick={() => onSelectShift(row)} className={RS_BTN_RED}>
            <Plus className="size-3.5" />
            Fill Shift
          </Button>
        ),
    },
  ];

  return (
    <div className={RS_CARD}>
      <ReusableTable<IRosterShiftItem>
        data={shifts}
        columns={columns}
        headerRowClassName={RS_TABLE_HEADER_ROW}
        rowClassName={RS_TABLE_ROW}
        containerClassName={RS_TABLE}
      />
    </div>
  );
};

export default RosterGridTable;
