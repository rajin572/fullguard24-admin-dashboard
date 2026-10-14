import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ISiteItem } from "@/types";

interface SitesFleetTableProps {
  data: ISiteItem[];
  onDrillDown: (site: ISiteItem) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit?: number;
  total?: number;
}

const SitesFleetTable: React.FC<SitesFleetTableProps> = ({
  data,
  onDrillDown,
  currentPage,
  setCurrentPage,
  limit = 10,
  total = 4,
}) => {
  const columns: Column<ISiteItem>[] = [
    {
      header: "SITE NAME & PARISH",
      accessorKey: "name",
      width: 250,
      render: (_, row) => (
        <div className="flex flex-col py-0.5">
          <span
            className="font-semibold text-slate-100 text-xs sm:text-sm tracking-tight hover:text-cyan-400 transition-colors cursor-pointer"
            onClick={() => onDrillDown(row)}
          >
            {row.name}
          </span>
          <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 font-normal">
            {row.address}
          </span>
        </div>
      ),
    },
    {
      header: "SUBSCRIPTION TIER",
      accessorKey: "tier",
      width: 120,
      render: (val) => {
        const tier = String(val);
        const isSovereign = tier === "SOVEREIGN";
        return (
          <span
            className={`inline-flex items-center text-[10px] font-bold tracking-wider px-2 py-0.5 rounded uppercase border ${
              isSovereign
                ? "border-cyan-500/40 bg-cyan-950/40 text-cyan-400"
                : "border-teal-500/40 bg-teal-950/40 text-teal-300"
            }`}
          >
            {tier}
          </span>
        );
      },
    },
    {
      header: "GUARDS (ACTIVE / REQ)",
      accessorKey: "guardsActive",
      width: 130,
      render: (_, row) => (
        <span className="text-xs font-medium text-slate-300">
          {row.guardsActive} / {row.guardsRequired}
        </span>
      ),
    },
    {
      header: "GATES",
      accessorKey: "gatesCount",
      width: 80,
      render: (val) => (
        <span className="text-xs text-slate-300 font-medium">
          {val} Gates
        </span>
      ),
    },
    {
      header: "SLA SCORE",
      accessorKey: "slaScore",
      width: 85,
      render: (val) => (
        <span className="text-xs font-medium text-slate-200">
          {String(val)}
        </span>
      ),
    },
    {
      header: "INCIDENTS",
      accessorKey: "openIncidentsCount",
      width: 90,
      render: (val) => {
        const count = Number(val);
        if (count > 0) {
          return (
            <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded border border-amber-500/40 bg-amber-950/50 text-amber-400">
              {count} Open
            </span>
          );
        }
        return <span className="text-xs text-slate-400">None</span>;
      },
    },
    {
      header: "HEAD OF SECURITY",
      accessorKey: "headOfSecurity",
      width: 160,
      render: (val) => (
        <span className="text-xs font-medium text-slate-200">
          {String(val)}
        </span>
      ),
    },
    {
      header: "CONTRACT STATUS",
      accessorKey: "contractStatus",
      width: 100,
      render: (val) => {
        const status = String(val);
        return (
          <span className="inline-flex items-center text-[10px] font-bold tracking-wider px-2 py-0.5 rounded uppercase border border-emerald-500/40 bg-emerald-950/50 text-emerald-400">
            {status}
          </span>
        );
      },
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      width: 100,
      render: (_, row) => (
        <button
          onClick={() => onDrillDown(row)}
          className="inline-flex items-center justify-center text-xs font-semibold px-3 py-1.5 rounded-lg border border-cyan-800/80 bg-[#0d2238]/60 hover:bg-cyan-950/80 text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          Drill Down
        </button>
      ),
    },
  ];

  return (
    <div className="bg-[#0c1427]/90 border border-[#1b253d] rounded-xl overflow-hidden shadow-xl">
      <ReusableTable<ISiteItem>
        data={data}
        columns={columns}
        pagination={false}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
      />
    </div>
  );
};

export default SitesFleetTable;

