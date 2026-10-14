import React from "react";
import { Zap } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { IVigilanceLogItem } from "@/types";

interface VigilanceLogTableProps {
  logs: IVigilanceLogItem[];
  onDispatchCheck: () => void;
}

const VigilanceLogTable: React.FC<VigilanceLogTableProps> = ({
  logs,
  onDispatchCheck,
}) => {
  const columns: Column<IVigilanceLogItem>[] = [
    {
      header: "CHALLENGE ID & GUARD",
      accessorKey: "guardName",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-bold text-white tracking-tight">
            {row.guardName}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 font-mono">
            {row.challengeId}
          </span>
        </div>
      ),
    },
    {
      header: "SITE & POST",
      accessorKey: "site",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-medium text-white">
            {row.site}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5">
            {row.post}
          </span>
        </div>
      ),
    },
    {
      header: "CHALLENGE TYPE",
      accessorKey: "challengeType",
      render: (type) => (
        <span className="text-xs text-slate-200 font-medium">
          {type as string}
        </span>
      ),
    },
    {
      header: "TIME",
      accessorKey: "time",
      render: (time) => (
        <span className="text-xs text-slate-300 font-mono">
          {time as string}
        </span>
      ),
    },
    {
      header: "RESPONSE TIME",
      accessorKey: "responseTime",
      render: (rt) => (
        <span className="text-xs text-slate-300 font-mono">
          {rt as string}
        </span>
      ),
    },
    {
      header: "RESULT",
      accessorKey: "result",
      render: (result) => {
        const isPassed = result === "PASSED";
        return (
          <span
            className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${isPassed
              ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/30"
              : "text-amber-400 bg-amber-500/10 border border-amber-500/30"
              }`}
          >
            {result as string}
          </span>
        );
      },
    },
    {
      header: "SUPERVISOR ACTION",
      accessorKey: "supervisorAction",
      render: (action) => (
        <span className="text-xs text-slate-300">
          {action as string}
        </span>
      ),
    },
  ];

  return (
    <div className="rounded-xl border border-[#18233c] bg-[#070e1e] overflow-hidden">
      {/* Header bar */}
      <div className="p-4 sm:p-5 border-b border-[#18233c] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Live Guard Vigilance Challenge Log
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Continuous anti-sleep micro-verification flow. Note: Resident-facing cameras are strictly forbidden.
          </p>
        </div>

        <Button
          type="button"
          onClick={onDispatchCheck}
          className="h-9 px-4 text-xs font-semibold rounded-lg bg-[#ea580c] hover:bg-orange-500 text-white flex items-center gap-1.5 shadow-md shadow-orange-950/40 shrink-0 self-start sm:self-auto"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          Dispatch Vigilance Check
        </Button>
      </div>

      <ReusableTable
        data={logs}
        columns={columns}
        tableClassName="w-full text-left border-collapse"
        headerClassName="bg-[#0b1329] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#18233c] px-4 py-3"
        rowClassName="border-b border-[#18233c]/80 hover:bg-[#0c1731]/50 transition-colors px-4 py-3"
        pagination={false}
      />
    </div>
  );
};

export default VigilanceLogTable;

