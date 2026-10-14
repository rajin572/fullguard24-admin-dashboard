import React from "react";
import { AlertTriangle, Plus } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { IRosterShiftItem } from "@/types";

interface RosterGridTableProps {
  shifts: IRosterShiftItem[];
  onReassign: (shift: IRosterShiftItem) => void;
  onFillShift: (shift: IRosterShiftItem) => void;
}

const RosterGridTable: React.FC<RosterGridTableProps> = ({
  shifts,
  onReassign,
  onFillShift,
}) => {
  const columns: Column<IRosterShiftItem>[] = [
    {
      header: "SITE & POST ASSIGNMENT",
      accessorKey: "post",
      render: (_, row) => (
        <div>
          <div className="text-xs font-bold text-white tracking-tight">
            {row.post}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {row.site}
          </div>
        </div>
      ),
    },
    {
      header: "OFFICER ASSIGNED",
      accessorKey: "officerName",
      render: (_, row) => {
        if (row.isUnfilled) {
          return (
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-400 font-mono">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 stroke-[2.5]" />
              <span>UNFILLED POST</span>
            </div>
          );
        }
        return (
          <span className="text-xs font-semibold text-slate-200">
            {row.officerName}
          </span>
        );
      },
    },
    {
      header: "SHIFT TYPE",
      accessorKey: "shiftType",
      render: (shiftType) => (
        <span className="text-xs text-slate-300 font-medium">
          {shiftType as string}
        </span>
      ),
    },
    {
      header: "SHIFT HOURS",
      accessorKey: "shiftHours",
      render: (shiftHours) => (
        <span className="text-xs text-slate-300 font-mono">
          {shiftHours as string}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      render: (_, row) => (
        <span
          className={`text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase font-mono ${row.status === "CHECKED_IN"
            ? "bg-emerald-950/70 text-emerald-400 border border-emerald-800"
            : "bg-red-950/70 text-red-400 border border-red-800"
            }`}
        >
          {row.status === "CHECKED_IN" ? "CHECKED IN" : "UNFILLED"}
        </span>
      ),
    },
    {
      header: "FATIGUE / SMART INDICATORS",
      accessorKey: "fatigueWarning",
      render: (_, row) => {
        if (row.fatigueWarning) {
          return (
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950/70 text-amber-400 border border-amber-800">
                <AlertTriangle className="w-3 h-3 text-amber-400" />
                <span>{row.fatigueWarning}</span>
              </div>
              {row.fatigueRisk && (
                <div className="text-[10px] text-slate-400 mt-0.5 pl-1">
                  {row.fatigueRisk}
                </div>
              )}
            </div>
          );
        }
        return <span className="text-xs text-slate-300">Normal</span>;
      },
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      render: (_, row) => {
        if (row.isUnfilled) {
          return (
            <Button
              type="button"
              size="sm"
              onClick={() => onFillShift(row)}
              className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs h-7 px-3 rounded-lg flex items-center gap-1 shadow-sm transition-all"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
              Fill Shift
            </Button>
          );
        }
        return (
          <Button
            type="button"
            size="sm"
            onClick={() => onReassign(row)}
            className="bg-[#0b2545] hover:bg-[#133a69] border border-cyan-800/80 text-cyan-400 hover:text-cyan-300 font-semibold text-xs h-7 px-3.5 rounded-lg shadow-sm transition-all"
          >
            Reassign
          </Button>
        );
      },
    },
  ];

  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl overflow-hidden shadow-sm">
      <ReusableTable<IRosterShiftItem>
        data={shifts}
        columns={columns}
        pagination={false}
      />
    </div>
  );
};

export default RosterGridTable;

