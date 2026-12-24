import React from "react";
import { DollarSign, Plus } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { IOvertimeRecord } from "@/types";
import {
  RS_BADGE_CYAN,
  RS_BTN_GREEN,
  RS_CARD,
  RS_TABLE,
  RS_TABLE_HEADER_ROW,
  RS_TABLE_ROW,
  RS_TEXT,
  RS_TITLE,
} from "../rosterStyles";
import { ApprovalBadge } from "../shared/ApprovalBadge";
import { cn } from "@/lib/utils";

interface OvertimeAuditTableProps {
  overtimeRecords: IOvertimeRecord[];
  onLogOvertime: () => void;
  onSyncPayroll: () => void;
}

const OvertimeAuditTable: React.FC<OvertimeAuditTableProps> = ({ overtimeRecords, onLogOvertime, onSyncPayroll }) => {
  const columns: Column<IOvertimeRecord>[] = [
    {
      header: "Guard",
      accessorKey: "guardName",
      width: 140,
      render: (_, row) => <span className={RS_TITLE}>{row.guardName}</span>,
    },
    {
      header: "Site",
      accessorKey: "site",
      width: 154,
      render: (_, row) => <span className={RS_TEXT}>{row.site}</span>,
    },
    {
      header: "Date",
      accessorKey: "date",
      width: 92,
      render: (_, row) => <span className={cn(RS_TEXT, "whitespace-nowrap")}>{row.date}</span>,
    },
    {
      header: "Scheduled Shift",
      accessorKey: "scheduledShift",
      width: 130,
      render: (_, row) => <span className={RS_TEXT}>{row.scheduledShift}</span>,
    },
    {
      header: "Extra Hours",
      accessorKey: "extraHours",
      width: 76,
      headerClassName: "whitespace-normal leading-tight",
      render: (_, row) => <span className={cn(RS_TEXT, "whitespace-nowrap")}>{row.extraHours}</span>,
    },
    {
      header: "Justification",
      accessorKey: "justification",
      render: (_, row) => <span className={RS_TEXT}>{row.justification}</span>,
    },
    {
      header: "Payroll Sync",
      accessorKey: "payrollSync",
      width: 112,
      render: (_, row) => <span className={RS_BADGE_CYAN}>{row.payrollSync.replace(/_/g, " ")}</span>,
    },
    {
      header: "Approval",
      accessorKey: "approval",
      width: 90,
      render: (_, row) => <ApprovalBadge status={row.approval} />,
    },
  ];

  return (
    <div className={RS_CARD}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1f2d46] px-4 py-3.5">
        <div>
          <h2 className="text-base font-semibold leading-tight text-white">Extra Time &amp; Overtime Audit Logging</h2>
          <p className="mt-1 text-[13px] text-slate-400">
            Reconciled against GPS telemetry and shift logs before payroll queueing
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button type="button" onClick={onLogOvertime} className={cn(SF_BTN_CYAN_OUTLINE, "h-7 gap-1")}>
            <Plus className="size-3.5" />
            Log Overtime
          </Button>
          <Button type="button" onClick={onSyncPayroll} className={RS_BTN_GREEN}>
            <DollarSign className="size-3" />
            Sync to Payroll
          </Button>
        </div>
      </div>
      <ReusableTable<IOvertimeRecord>
        data={overtimeRecords}
        columns={columns}
        scroll={false}
        headerRowClassName={RS_TABLE_HEADER_ROW}
        rowClassName={RS_TABLE_ROW}
        containerClassName={cn(RS_TABLE, "[&_table]:min-w-[980px] [&_th]:h-10")}
      />
    </div>
  );
};

export default OvertimeAuditTable;
