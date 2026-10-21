import React from "react";
import { Plus } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { ILeaveRecord } from "@/types";

interface LeaveBoardTableProps {
  leaves: ILeaveRecord[];
  onBookLeave: () => void;
}

const LeaveBoardTable: React.FC<LeaveBoardTableProps> = ({
  leaves,
  onBookLeave,
}) => {
  const columns: Column<ILeaveRecord>[] = [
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
      header: "LEAVE TYPE",
      accessorKey: "leaveType",
      render: (leaveType) => (
        <span className="text-xs text-slate-300 font-medium">
          {leaveType as string}
        </span>
      ),
    },
    {
      header: "PERIOD",
      accessorKey: "startDate",
      render: (_, row) => (
        <span className="text-xs text-slate-300 font-mono">
          {row.startDate} to {row.endDate}
        </span>
      ),
    },
    {
      header: "DAYS",
      accessorKey: "days",
      render: (days) => (
        <span className="text-xs text-slate-300">
          {days as number} days
        </span>
      ),
    },
    {
      header: "ROSTER IMPACT",
      accessorKey: "rosterImpact",
      render: (impact) => (
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#10192e] text-slate-300 border border-[#1f2e4d]">
          {impact as string}
        </span>
      ),
    },
    {
      header: "APPROVER",
      accessorKey: "approver",
      render: (approver) => (
        <span className="text-xs text-slate-300">
          {approver as string}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      render: (status) => (
        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800 font-mono tracking-wider">
          {status as string}
        </span>
      ),
    },
  ];

  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            Gemini Secure Officer Leave Board
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {leaves.length} Scheduled Leaves
          </p>
        </div>

        <Button
          onClick={onBookLeave}
          className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-9 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#070e1e] stroke-[2.5]" />
          Book Leave
        </Button>
      </div>

      <div className="border border-[#18233c] rounded-xl overflow-hidden">
        <ReusableTable<ILeaveRecord>
          data={leaves}
          columns={columns}
          pagination={false}
        />
      </div>
    </div>
  );
};

export default LeaveBoardTable;

