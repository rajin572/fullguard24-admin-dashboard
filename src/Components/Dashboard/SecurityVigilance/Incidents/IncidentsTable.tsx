import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import { ISecurityIncidentItem, IncidentSeverity } from "@/types";

interface IncidentsTableProps {
  incidents: ISecurityIncidentItem[];
  onViewDetails: (incident: ISecurityIncidentItem) => void;
}

const IncidentsTable: React.FC<IncidentsTableProps> = ({
  incidents,
  onViewDetails,
}) => {
  const getSeverityBadge = (severity: IncidentSeverity) => {
    switch (severity) {
      case "CRITICAL":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-rose-400 bg-rose-500/10 border border-rose-500/30 uppercase">
            CRITICAL
          </span>
        );
      case "HIGH":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 uppercase">
            HIGH
          </span>
        );
      case "MEDIUM":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-slate-300 bg-slate-800/80 border border-slate-700 uppercase">
            MEDIUM
          </span>
        );
      default:
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-slate-400 bg-slate-800/50 border border-slate-700/60 uppercase">
            LOW
          </span>
        );
    }
  };

  const columns: Column<ISecurityIncidentItem>[] = [
    {
      header: "INCIDENT ID & CATEGORY",
      accessorKey: "incidentId",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-bold text-white tracking-tight">
            {row.incidentId}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5">
            {row.category}
          </span>
        </div>
      ),
    },
    {
      header: "SITE & LOCATION",
      accessorKey: "site",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-semibold text-white">
            {row.site}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5">
            {row.location}
          </span>
        </div>
      ),
    },
    {
      header: "SEVERITY",
      accessorKey: "severity",
      render: (severity) => getSeverityBadge(severity as IncidentSeverity),
    },
    {
      header: "REPORTED BY / TIME",
      accessorKey: "reportedBy",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs text-slate-200">
            {row.reportedBy}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 font-mono">
            {row.reportedTime}
          </span>
        </div>
      ),
    },
    {
      header: "ASSIGNED UNITS",
      accessorKey: "assignedUnits",
      render: (units) => (
        <span className="text-xs text-slate-300">
          {units as string}
        </span>
      ),
    },
    {
      header: "SLA STATUS",
      accessorKey: "slaStatus",
      render: (sla) => {
        const slaStr = sla as string;
        const isResolved = slaStr.toLowerCase().includes("resolved");
        return (
          <span
            className={`text-xs ${
              isResolved ? "text-slate-300" : "text-slate-300 font-medium"
            }`}
          >
            {slaStr}
          </span>
        );
      },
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
    <div className="rounded-xl border border-[#18233c] bg-[#070e1e] overflow-hidden">
      <ReusableTable
        data={incidents}
        columns={columns}
        tableClassName="w-full text-left border-collapse"
        headerClassName="bg-[#0b1329] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#18233c] px-4 py-3"
        rowClassName="border-b border-[#18233c]/80 hover:bg-[#0c1731]/50 transition-colors px-4 py-3"
        pagination={false}
      />
    </div>
  );
};

export default IncidentsTable;
