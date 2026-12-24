import React from "react";
import { Smartphone } from "lucide-react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IGuard } from "@/types";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { formatDate, parseApiDate } from "@/utils/dateFormet";
import { guardName } from "@/utils/personName";
import GuardAvatar from "./GuardAvatar";
import { ARMED_ENDORSEMENT, licenceStatus } from "./officerFormMapper";
import { cn } from "@/lib/utils";

interface GuardsTableProps {
  data: IGuard[];
  onOpenProfile: (guardId: number) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const AVATAR_GRADIENTS = [
  "from-[#c9955f] to-[#4a5568]",
  "from-[#8ba3b8] to-[#1f2d3d]",
  "from-[#e8924a] to-[#3b2f2f]",
  "from-[#c4c8c2] to-[#4b5a68]",
];

const PRIMARY_TEXT = "text-[13px] font-semibold text-white leading-tight";
const MUTED_TEXT = "text-[11px] text-slate-500 leading-tight";

const Empty = () => <span className="text-[13px] text-slate-500">—</span>;

const GuardsTable: React.FC<GuardsTableProps> = ({
  data,
  onOpenProfile,
  currentPage,
  setCurrentPage,
  limit,
  total,
}) => {
  // Site & post, duty status and scores wait for the guard list API to return them.
  const columns: Column<IGuard>[] = [
    {
      header: "Officer Profile",
      accessorKey: "id",
      width: 240,
      cellClassName: "align-top",
      render: (_, row, index) => (
        <div className="flex items-start gap-2.5">
          <GuardAvatar
            name={guardName(row)}
            avatar={row.user?.avatar}
            className="size-[31px]"
            fallbackClassName={cn("bg-linear-to-br text-[10px]", AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length])}
          />
          <div>
            <p className={PRIMARY_TEXT}>
              {guardName(row)}
              {row.endorsements?.includes(ARMED_ENDORSEMENT) && (
                <span className="ml-1.5 text-[10px] font-semibold uppercase text-[#ff4d67]">Armed</span>
              )}
            </p>
            <p className={cn(MUTED_TEXT, "mt-1")}>{row.guard_emp_id ?? row.user?.email}</p>
          </div>
        </div>
      ),
    },
    { header: "Assigned Site & Post", accessorKey: "id", width: 184, render: Empty },
    {
      header: "Role",
      accessorKey: "operational_role",
      width: 158,
      render: (_, row) =>
        row.operational_role ? <span className="text-[13px] text-slate-300">{row.operational_role}</span> : <Empty />,
    },
    { header: "Duty Status", accessorKey: "id", width: 88, render: Empty },
    {
      header: "PSRA Licence",
      accessorKey: "psra_number",
      width: 148,
      render: (_, row) =>
        row.psra_number ? (
          <>
            <p className={PRIMARY_TEXT}>{row.psra_number}</p>
            {row.psra_expires_at && (
              <p className={cn(MUTED_TEXT, "mt-1", licenceStatus(row.psra_expires_at) === "expired" && "text-[#ff5871]")}>
                {licenceStatus(row.psra_expires_at) === "expired" ? "Expired" : "Valid to"}:{" "}
                {formatDate(parseApiDate(row.psra_expires_at))}
              </p>
            )}
          </>
        ) : (
          <Empty />
        ),
    },
    {
      header: "Issued Handheld",
      accessorKey: "assigned_device_id",
      width: 118,
      render: (_, row) =>
        row.assigned_device_id ? (
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00bbd4]">
            <Smartphone className="size-3.5" />
            {row.assigned_device_id}
          </span>
        ) : (
          <Empty />
        ),
    },
    { header: "Scores", accessorKey: "id", width: 72, render: Empty },
    {
      header: "Actions",
      accessorKey: "id",
      width: 74,
      render: (_, row) => (
        <button
          type="button"
          onClick={() => onOpenProfile(row.id)}
          aria-label={`Open profile of ${guardName(row)}`}
          className={cn(SF_BTN_CYAN_OUTLINE, "h-7 px-2.5 text-[11px] transition-colors")}
        >
          Profile
        </button>
      ),
    },
  ];

  return (
    <div className="bg-[#10192c] border border-[#1f2d46] rounded-2xl overflow-hidden">
      <ReusableTable<IGuard>
        data={data}
        columns={columns}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
        headerRowClassName="bg-[#070d20] hover:bg-[#070d20] border-b border-[#1f2d46]"
        rowClassName="border-b border-[#1f2d46] last:border-b-0 hover:bg-white/[0.02]"
        containerClassName="[&_th]:text-[10px] [&_th]:font-medium [&_th]:text-slate-400 [&_th]:py-3 [&_th]:px-2 [&_td]:px-2 [&_:is(th,td):first-child]:pl-3 [&_td]:py-2.5"
      />
    </div>
  );
};

export default GuardsTable;
