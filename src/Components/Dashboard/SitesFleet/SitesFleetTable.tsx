import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { ICommunityListItem } from "@/types";
import { SF_CHIP } from "./sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SitesFleetTableProps {
  data: ICommunityListItem[];
  onDrillDown: (site: ICommunityListItem) => void;
  onEdit: (site: ICommunityListItem) => void;
  onDelete: (site: ICommunityListItem) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const Chips: React.FC<{ items: string[] | null }> = ({ items }) =>
  items?.length ? (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span key={item} className={cn(SF_CHIP, "px-1.5 py-0.5 text-[11px]")}>
          {item}
        </span>
      ))}
    </div>
  ) : (
    <span className="text-[13px] text-slate-400">—</span>
  );

const ICON_BUTTON =
  "inline-flex items-center justify-center size-7 rounded-md border border-[#26364e] bg-[#172337] text-slate-300 transition-colors";

const SitesFleetTable: React.FC<SitesFleetTableProps> = ({
  data,
  onDrillDown,
  onEdit,
  onDelete,
  currentPage,
  setCurrentPage,
  limit,
  total,
}) => {
  const columns: Column<ICommunityListItem>[] = [
    {
      header: "Site Name",
      accessorKey: "name",
      width: 240,
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onDrillDown(row)}
          className="text-left text-[13px] font-semibold text-white hover:text-[#00cde8] transition-colors"
        >
          {row.name}
        </button>
      ),
    },
    {
      header: "Phases",
      accessorKey: "phases",
      width: 200,
      render: (_, row) => <Chips items={row.phases} />,
    },
    {
      header: "Active Gatehouses",
      accessorKey: "active_gatehouses",
      render: (_, row) => <Chips items={row.active_gatehouses} />,
    },
    {
      header: "Actions",
      accessorKey: "id",
      width: 180,
      render: (_, row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onDrillDown(row)}
            className="inline-flex items-center justify-center text-xs font-medium px-2.5 py-1.5 rounded-md border border-[#02667c] bg-[#07465a] hover:bg-[#0a5870] text-[#37d4ef] transition-colors"
          >
            Drill Down
          </button>
          <button
            type="button"
            onClick={() => onEdit(row)}
            aria-label={`Edit ${row.name}`}
            className={cn(ICON_BUTTON, "hover:text-white")}
          >
            <Pencil className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(row)}
            aria-label={`Delete ${row.name}`}
            className={cn(ICON_BUTTON, "hover:text-[#ff5871]")}
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#10192c] border border-[#1f2d46] rounded-2xl overflow-hidden">
      <ReusableTable<ICommunityListItem>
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
        containerClassName="[&_table]:min-w-[820px] [&_th]:text-[10px] [&_th]:font-medium [&_th]:text-slate-300 [&_th]:py-3 [&_th]:px-3 [&_td]:px-3 [&_td]:py-3"
      />
    </div>
  );
};

export default SitesFleetTable;
