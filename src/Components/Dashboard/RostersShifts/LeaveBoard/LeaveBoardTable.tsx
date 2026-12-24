import React from "react";
import { Plus } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { ILeaveRecord } from "@/types";
import {
  RS_CARD,
  RS_TABLE,
  RS_TABLE_HEADER_ROW,
  RS_TABLE_ROW,
  RS_TEXT,
  RS_TITLE,
} from "../rosterStyles";
import { ApprovalBadge } from "../shared/ApprovalBadge";
import { cn } from "@/lib/utils";

interface LeaveBoardTableProps {
  leaves: ILeaveRecord[];
  onBookLeave: () => void;
}

const LeaveBoardTable: React.FC<LeaveBoardTableProps> = ({ leaves, onBookLeave }) => {
  const columns: Column<ILeaveRecord>[] = [
    {
      header: "Guard",
      accessorKey: "guardName",
      width: 158,
      render: (_, row) => <span className={RS_TITLE}>{row.guardName}</span>,
    },
    {
      header: "Site",
      accessorKey: "site",
      width: 180,
      render: (_, row) => <span className={RS_TEXT}>{row.site}</span>,
    },
    {
      header: "Leave Type",
      accessorKey: "leaveType",
      width: 85,
      render: (_, row) => <span className={RS_TEXT}>{row.leaveType}</span>,
    },
    {
      header: "Period",
      accessorKey: "startDate",
      width: 184,
      render: (_, row) => (
        <span className={RS_TEXT}>
          {row.startDate} to {row.endDate}
        </span>
      ),
    },
    {
      header: "Days",
      accessorKey: "days",
      width: 68,
      render: (_, row) => <span className={RS_TEXT}>{row.days} days</span>,
    },
    {
      header: "Roster Impact",
      accessorKey: "rosterImpact",
      width: 138,
      render: (_, row) => (
        <span className="rounded-xs bg-[#1a263a] px-1.5 py-0.5 text-[13px] text-slate-300">{row.rosterImpact}</span>
      ),
    },
    {
      header: "Approver",
      accessorKey: "approver",
      width: 200,
      render: (_, row) => <span className={RS_TEXT}>{row.approver}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 84,
      render: (_, row) => <ApprovalBadge status={row.status} />,
    },
  ];

  return (
    <div className={RS_CARD}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1f2d46] px-4 py-3.5">
        <div>
          <h2 className="text-base font-semibold leading-tight text-white">Gemini Secure Officer Leave Board</h2>
          <p className="mt-1 text-[13px] text-slate-400">{leaves.length} Scheduled Leaves</p>
        </div>
        <Button type="button" onClick={onBookLeave} className={cn(SF_BTN_CYAN_OUTLINE, "h-7 gap-1 self-start")}>
          <Plus className="size-3.5" />
          Book Leave
        </Button>
      </div>
      <ReusableTable<ILeaveRecord>
        data={leaves}
        columns={columns}
        headerRowClassName={RS_TABLE_HEADER_ROW}
        rowClassName={RS_TABLE_ROW}
        containerClassName={cn(RS_TABLE, "[&_td]:h-[54px] [&_:is(th,td):not(:first-child)]:px-2")}
      />
    </div>
  );
};

export default LeaveBoardTable;
