import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { ICommunityInvoiceItem, InvoicePaymentStatus } from "@/types";

interface InvoicesTableProps {
  invoices: ICommunityInvoiceItem[];
  onViewDetails: (invoice: ICommunityInvoiceItem) => void;
}

const InvoicesTable: React.FC<InvoicesTableProps> = ({
  invoices,
  onViewDetails,
}) => {
  const getStatusBadge = (status: InvoicePaymentStatus) => {
    switch (status) {
      case "PAID":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 uppercase">
            PAID
          </span>
        );
      case "ISSUED":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 uppercase">
            ISSUED
          </span>
        );
      case "OVERDUE":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-rose-400 bg-rose-500/10 border border-rose-500/30 uppercase">
            OVERDUE
          </span>
        );
      default:
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-slate-400 bg-slate-800/60 border border-slate-700 uppercase">
            {status}
          </span>
        );
    }
  };

  const columns: Column<ICommunityInvoiceItem>[] = [
    {
      header: "INVOICE ID & COMMUNITY",
      accessorKey: "communityName",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-bold text-white tracking-tight">
            {row.communityName}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 font-mono">
            {row.invoiceId}
          </span>
        </div>
      ),
    },
    {
      header: "BILLING CYCLE",
      accessorKey: "billingCycle",
      render: (cycle) => (
        <span className="text-xs text-slate-300">
          {cycle as string}
        </span>
      ),
    },
    {
      header: "VERIFIED HOURS",
      accessorKey: "verifiedHours",
      render: (hours) => (
        <span className="text-xs font-bold text-white font-mono">
          {hours as number} hrs
        </span>
      ),
    },
    {
      header: "REGULAR RATE",
      accessorKey: "regularRate",
      render: (rate) => (
        <span className="text-xs text-slate-300 font-mono">
          {rate as string}
        </span>
      ),
    },
    {
      header: "ARMED RATE",
      accessorKey: "armedRate",
      render: (rate) => (
        <span className="text-xs text-slate-300 font-mono">
          {rate as string}
        </span>
      ),
    },
    {
      header: "HOLIDAY HOURS",
      accessorKey: "holidayHours",
      render: (hh) => (
        <span className="text-xs text-slate-300 font-mono">
          {hh as string}
        </span>
      ),
    },
    {
      header: "TOTAL AMOUNT (JMD)",
      accessorKey: "totalAmountJmd",
      render: (amount) => (
        <span className="text-xs font-bold text-white font-mono">
          {amount as string}
        </span>
      ),
    },
    {
      header: "DUE DATE",
      accessorKey: "dueDate",
      render: (date) => (
        <span className="text-xs text-slate-400 font-mono">
          {date as string}
        </span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      render: (status) => getStatusBadge(status as InvoicePaymentStatus),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          onClick={() => onViewDetails(row)}
          className="h-7 px-3 text-xs font-medium rounded-md border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 transition-colors shadow-none"
        >
          Details
        </Button>
      ),
    },
  ];

  return (
    <div className="rounded-xl border border-[#18233c] bg-[#070e1e] overflow-hidden overflow-x-auto">
      <ReusableTable
        data={invoices}
        columns={columns}
        scroll={false}
        tableClassName="w-full text-left border-collapse"
        headerClassName="bg-[#0b1329]"
        headerRowClassName="bg-[#0b1329] border-b border-[#18233c] hover:bg-[#0b1329]"
        rowClassName="border-b border-[#18233c]/80 hover:bg-[#0c1731]/50 transition-colors"
        pagination={false}
      />
    </div>
  );
};

export default InvoicesTable;
