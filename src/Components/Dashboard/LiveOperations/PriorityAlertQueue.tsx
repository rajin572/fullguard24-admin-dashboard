import React, { useState } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { IIncidentCounts, IPriorityAlert, TIncidentStatusFilter } from "@/types";
import { cn } from "@/lib/utils";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

export interface IncidentQueueControls {
  status: TIncidentStatusFilter;
  onStatusChange: (status: TIncidentStatusFilter) => void;
  counts?: IIncidentCounts;
  onSearch: (value: string) => void;
  page: number;
  lastPage: number;
  onPageChange: (page: number) => void;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

interface PriorityAlertQueueProps {
  alerts: IPriorityAlert[];
  totalCount: number;
  selectedAlertId: string | null;
  layout: "grid" | "list";
  incident: IncidentQueueControls;
  onSelectAlert: (alert: IPriorityAlert) => void;
  onDispatchClick: (alert: IPriorityAlert) => void;
  onBackToGrid?: () => void;
}

type FilterType = "ALL" | "SOS" | "INCIDENT";

const filterTabs: FilterType[] = ["ALL", "SOS", "INCIDENT"];

const statusTabs: { value: TIncidentStatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const PriorityAlertQueue: React.FC<PriorityAlertQueueProps> = ({
  alerts,
  totalCount,
  selectedAlertId,
  layout,
  incident,
  onSelectAlert,
  onDispatchClick,
  onBackToGrid,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const isGrid = layout === "grid";
  const showIncidentControls = activeFilter !== "SOS";

  const filteredAlerts = alerts.filter((alert) => {
    if (activeFilter === "SOS") return alert.type === "RESIDENT SOS";
    if (activeFilter === "INCIDENT") return alert.type === "INCIDENT";
    return true;
  });

  return (
    <div
      className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 space-y-3 flex flex-col h-full shadow-lg"
      style={{ viewTransitionName: "alert-queue" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-white tracking-wide">
            Priority Alert Queue
          </h3>
          <span className="text-xs text-slate-400 font-normal">
            {totalCount} Items
          </span>
        </div>
        {!isGrid && onBackToGrid && (
          <button
            type="button"
            onClick={onBackToGrid}
            className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white px-2 py-1 rounded-md hover:bg-[#121f38] transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            All alerts
          </button>
        )}
      </div>

      {/* Type Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              type="button"
              className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-md transition-all shrink-0 ${
                isActive
                  ? "bg-red-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-[#121f38]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Incident status + search */}
      {showIncidentControls && (
        <div className={cn("flex gap-2", isGrid ? "flex-col sm:flex-row sm:items-center sm:justify-between" : "flex-col")}>
          <div className="flex flex-wrap items-center gap-1">
            {statusTabs.map(({ value, label }) => {
              const isActive = incident.status === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => incident.onStatusChange(value)}
                  className={cn(
                    "text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-colors",
                    isActive
                      ? "border-cyan-500/70 bg-cyan-950/60 text-cyan-300"
                      : "border-[#1f2e4d] text-slate-400 hover:text-white"
                  )}
                >
                  {label}
                  {incident.counts && (
                    <span className="ml-1 font-mono opacity-80">{incident.counts[value]}</span>
                  )}
                </button>
              );
            })}
          </div>
          <ReuseSearchInput
            placeholder="Search incidents..."
            setSearch={incident.onSearch}
            setPage={incident.onPageChange}
            className={isGrid ? "sm:w-64" : "w-full"}
            inputClassName="h-8 text-xs bg-[#070e1e]! border-[#1f2e4d]! text-white!"
          />
        </div>
      )}

      {/* Alert Cards */}
      <div
        className={cn(
          "flex-1 pr-0.5",
          isGrid
            ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
            : "space-y-2.5 overflow-y-auto"
        )}
      >
        {filteredAlerts.map((alert) => {
          const isSelected = alert._id === selectedAlertId;
          const isCritical = alert.severity === "critical";
          const isIncident = alert.type === "INCIDENT";

          return (
            <div
              key={alert._id}
              onClick={() => onSelectAlert(alert)}
              style={{ viewTransitionName: `alert-card-${alert._id}` }}
              className={`p-3 rounded-xl transition-colors cursor-pointer border text-xs space-y-2 flex flex-col ${
                isSelected
                  ? "border-l-4 border-l-red-500 border-red-900/60 bg-[#0e1930] shadow-md shadow-red-950/30"
                  : "border-[#18233c] bg-[#070e1e]/90 hover:bg-[#0c162b] hover:border-[#24345a]"
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-[9px] font-bold px-2 py-0.5 rounded tracking-wider uppercase border ${
                    isCritical
                      ? "bg-red-950/80 text-red-400 border-red-800/80"
                      : "bg-amber-950/80 text-amber-400 border-amber-800/80"
                  }`}
                >
                  {alert.type}
                </span>
                <span className="text-[11px] font-mono text-slate-400 font-medium">
                  {alert.timeAgo}
                </span>
              </div>

              {/* Title & Location */}
              <div>
                <h4 className="text-sm font-bold text-white tracking-tight">
                  {alert.siteName}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal line-clamp-1">
                  {alert.location}
                </p>
              </div>

              {/* Description */}
              <p className="text-[11px] text-slate-300 leading-relaxed font-normal flex-1 line-clamp-3">
                {alert.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-[#18233c]/80 text-[11px]">
                <span className="text-slate-400">
                  Status:{" "}
                  <span className={cn("font-bold ml-1", alert.isClosed ? "text-emerald-400" : "text-cyan-400")}>
                    {alert.status}
                  </span>
                </span>

                {!alert.isClosed && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDispatchClick(alert);
                    }}
                    className="text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 transition-colors"
                  >
                    {isIncident ? "Assign Guard →" : "Dispatch Unit →"}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {showIncidentControls && incident.isLoading && (
          <div className="py-10 flex justify-center col-span-full">
            <SpinLoader />
          </div>
        )}

        {showIncidentControls && incident.isError && !incident.isLoading && (
          <div className="py-6 text-center text-sm text-slate-400 col-span-full space-y-2">
            <p>Couldn't load incidents.</p>
            <button
              type="button"
              onClick={incident.onRetry}
              className="text-cyan-400 hover:text-cyan-300 font-semibold text-xs"
            >
              Retry
            </button>
          </div>
        )}

        {filteredAlerts.length === 0 && !incident.isLoading && !incident.isError && (
          <div className="py-10 text-center text-slate-400 text-sm col-span-full">
            No alerts in this queue.
          </div>
        )}
      </div>

      {/* Incident pagination */}
      {showIncidentControls && incident.lastPage > 1 && (
        <div className="flex items-center justify-between pt-1 border-t border-[#18233c] text-[11px] text-slate-400">
          <button
            type="button"
            disabled={incident.page <= 1}
            onClick={() => incident.onPageChange(incident.page - 1)}
            className="flex items-center gap-0.5 px-2 py-1 rounded-md hover:bg-[#121f38] hover:text-white disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <span>
            Incidents page <span className="text-white font-semibold">{incident.page}</span> of {incident.lastPage}
          </span>
          <button
            type="button"
            disabled={incident.page >= incident.lastPage}
            onClick={() => incident.onPageChange(incident.page + 1)}
            className="flex items-center gap-0.5 px-2 py-1 rounded-md hover:bg-[#121f38] hover:text-white disabled:opacity-40 disabled:pointer-events-none"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default PriorityAlertQueue;
