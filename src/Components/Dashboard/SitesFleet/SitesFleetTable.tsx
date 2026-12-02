import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ISiteItem } from "@/types";
import { SF_BADGE_CYAN, SF_BADGE_EMERALD } from "./sitesFleetStyles";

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
  total = 0,
}) => {
  const columns: Column<ISiteItem>[] = [
    {
      header: "Site Name & Parish",
      accessorKey: "name",
      width: 250,
      render: (_, row) => (
        <div className="flex flex-col">
          <button
            type="button"
            onClick={() => onDrillDown(row)}
            className="text-left text-[13px] font-semibold text-white hover:text-[#00cde8] transition-colors"
          >
            {row.name}
          </button>
          <span className="text-[11px] text-slate-400 mt-1">{row.address}</span>
        </div>
      ),
    },
    {
      header: "Subscription Tier",
      accessorKey: "tier",
      width: 120,
      render: (val) => <span className={SF_BADGE_CYAN}>{String(val)}</span>,
    },
    {
      header: "Guards (Active / Req)",
      accessorKey: "guardsActive",
      width: 130,
      render: (_, row) => (
        <span className="text-[13px] text-slate-200">
          {row.guardsActive} / {row.guardsRequired}
        </span>
      ),
    },
    {
      header: "Gates",
      accessorKey: "gatesCount",
      width: 70,
      render: (val) => <span className="text-[13px] text-slate-200">{val} Gates</span>,
    },
    {
      header: "SLA Score",
      accessorKey: "slaScore",
      width: 80,
      render: (val) => <span className="text-[13px] text-slate-200">{String(val)}</span>,
    },
    {
      header: "Incidents",
      accessorKey: "openIncidentsCount",
      width: 80,
      render: (val) =>
        Number(val) > 0 ? (
          <span className="inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#4a3400] text-[#f5b000]">
            {Number(val)} Open
          </span>
        ) : (
          <span className="text-[13px] text-slate-200">None</span>
        ),
    },
    {
      header: "Head of Security",
      accessorKey: "headOfSecurity",
      width: 160,
      render: (val) => (
        <span className="text-[13px] font-semibold text-slate-200">{String(val)}</span>
      ),
    },
    {
      header: "Contract Status",
      accessorKey: "contractStatus",
      width: 120,
      render: (val) => <span className={SF_BADGE_EMERALD}>{String(val)}</span>,
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 90,
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onDrillDown(row)}
          className="inline-flex items-center justify-center text-xs font-medium px-2.5 py-1.5 rounded-md border border-[#02667c] bg-[#07465a] hover:bg-[#0a5870] text-[#37d4ef] transition-colors"
        >
          Drill Down
        </button>
      ),
    },
  ];

  return (
    <div className="bg-[#10192c] border border-[#1f2d46] rounded-2xl overflow-hidden">
      <ReusableTable<ISiteItem>
        data={data}
        columns={columns}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        scroll={false}
        headerRowClassName="bg-[#070d20] hover:bg-[#070d20] border-b border-[#1f2d46]"
        rowClassName="border-b border-[#1f2d46] last:border-b-0 hover:bg-white/[0.02]"
        containerClassName="[&_table]:min-w-[1040px] [&_th]:text-[10px] [&_th]:font-medium [&_th]:text-slate-300 [&_th]:py-3 [&_th]:px-2.5 [&_td]:px-2.5 [&_td]:py-3 [&_td:not(:first-child)]:whitespace-nowrap"
      />
    </div>
  );
};

export default SitesFleetTable;
