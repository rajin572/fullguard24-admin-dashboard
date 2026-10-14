import React from "react";
import { Plus, DollarSign } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { IOvertimeRecord } from "@/types";

interface OvertimeAuditTableProps {
  overtimeRecords: IOvertimeRecord[];
  onLogOvertime: () => void;
  onSyncPayroll: () => void;
}

const OvertimeAuditTable: React.FC<OvertimeAuditTableProps> = ({
  overtimeRecords,
  onLogOvertime,
  onSyncPayroll,
}) => {
  const columns: Column<IOvertimeRecord>[] = [
    {
      header: "GUARD",
      accessorKey: "guardName",
      render: (guardName) => (
        <span className="text-xs font-bold text-white tracking-tight">
          {guardName as string}
        </span>
      ),
    },
    {
      header: "SITE",
      accessorKey: "site",
      render: (site) => (
        <span className="text-xs text-slate-300">
          {site as string}
        </span>
      ),
    },
    {
      header: "DATE",
      accessorKey: "date",
      render: (date) => (
        <span className="text-xs text-slate-300 font-mono">
          {date as string}
        </span>
      ),
    },
    {
      header: "SCHEDULED SHIFT",
      accessorKey: "scheduledShift",
      render: (scheduledShift) => (
        <span className="text-xs text-slate-300 font-mono">
          {scheduledShift as string}
        </span>
      ),
    },
    {
      header: "EXTRA HOURS",
      accessorKey: "extraHours",
      render: (extraHours) => (
        <span className="text-xs font-bold text-white font-mono">
          {extraHours as string}
        </span>
      ),
    },
    {
      header: "JUSTIFICATION",
      accessorKey: "justification",
      render: (justification) => (
        <p className="text-xs text-slate-300 leading-relaxed max-w-md">
          {justification as string}
        </p>
      ),
    },
    {
      header: "PAYROLL SYNC",
      accessorKey: "payrollSync",
      render: (sync) => (
        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-[#04242d] text-cyan-400 border border-cyan-800 font-mono tracking-wider">
          {sync === "QUEUED_FOR_PAYROLL" ? "QUEUED FOR PAYROLL" : (sync as string)}
        </span>
      ),
    },
    {
      header: "APPROVAL",
      accessorKey: "approval",
      render: (approval) => (
        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800 font-mono tracking-wider">
          {approval as string}
        </span>
      ),
    },
  ];

  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            Extra Time & Overtime Audit Logging
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Reconciled against GPS telemetry and shift logs before payroll queueing
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <Button
            type="button"
            onClick={onLogOvertime}
            variant="outline"
            className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-cyan-400 hover:text-cyan-300 font-bold text-xs h-9 px-3.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            Log Overtime
          </Button>

          <Button
            type="button"
            onClick={onSyncPayroll}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs h-9 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
          >
            <DollarSign className="w-3.5 h-3.5 stroke-[2.8]" />
            Sync to Payroll
          </Button>
        </div>
      </div>

      <div className="border border-[#18233c] rounded-xl overflow-hidden">
        <ReusableTable<IOvertimeRecord>
          data={overtimeRecords}
          columns={columns}
          pagination={false}
        />
      </div>
    </div>
  );
};

export default OvertimeAuditTable;

