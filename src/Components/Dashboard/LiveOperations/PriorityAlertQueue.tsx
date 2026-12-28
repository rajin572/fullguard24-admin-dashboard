import React from "react";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { IPriorityAlert } from "@/types";
import { cn } from "@/lib/utils";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

export type QueueTab = "ALL" | "SOS" | "INCIDENT";

export interface QueueFilters {
  statusOptions: { value: string; label: string }[];
  status: string;
  onStatusChange: (status: string) => void;
  counts?: Record<string, number>;
  onSearch?: (value: string) => void;
  page: number;
  lastPage: number;
  onPageChange: (page: number) => void;
}

interface PriorityAlertQueueProps {
  alerts: IPriorityAlert[];
  totalCount: number;
  tab: QueueTab;
  onTabChange: (tab: QueueTab) => void;
  filters?: QueueFilters;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  selectedAlertId: string | null;
  layout: "grid" | "list";
  onSelectAlert: (alert: IPriorityAlert) => void;
  onDispatchClick: (alert: IPriorityAlert) => void;
  onBackToGrid?: () => void;
}

const queueTabs: QueueTab[] = ["ALL", "SOS", "INCIDENT"];

const PriorityAlertQueue: React.FC<PriorityAlertQueueProps> = ({
  alerts,
  totalCount,
  tab,
  onTabChange,
  filters,
  isLoading,
  isError,
  onRetry,
  selectedAlertId,
  layout,
  onSelectAlert,
  onDispatchClick,
  onBackToGrid,
}) => {
  const isGrid = layout === "grid";

  return (
    <div
      className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 space-y-3 flex flex-col h-full shadow-lg"
      style={{ viewTransitionName: "alert-queue" }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-white tracking-wide whitespace-nowrap">Priority Alert Queue</h3>
          <span className="text-xs text-slate-400 font-normal whitespace-nowrap">
            {isGrid ? `${totalCount} Items` : totalCount}
          </span>
        </div>
        {!isGrid && onBackToGrid && (
          <button
            type="button"
            onClick={onBackToGrid}
            className="flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-slate-400 hover:text-white px-2 py-1 rounded-md hover:bg-[#121f38] transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            All alerts
          </button>
        )}
      </div>

      {/* Type Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
        {queueTabs.map((value) => (
          <button
            key={value}
            onClick={() => onTabChange(value)}
            type="button"
            className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-md transition-all shrink-0 ${
              tab === value
                ? "bg-red-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-[#121f38]"
            }`}
          >
            {value}
          </button>
        ))}
      </div>

      {/* Status chips + search (per tab) */}
      {filters && (
        <div className={cn("flex gap-2", isGrid ? "flex-col sm:flex-row sm:items-center sm:justify-between" : "flex-col")}>
          <div className="flex flex-wrap items-center gap-1">
            {filters.statusOptions.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => filters.onStatusChange(value)}
                className={cn(
                  "text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-colors",
                  filters.status === value
                    ? "border-cyan-500/70 bg-cyan-950/60 text-cyan-300"
                    : "border-[#1f2e4d] text-slate-400 hover:text-white"
                )}
              >
                {label}
                {filters.counts && <span className="ml-1 font-mono opacity-80">{filters.counts[value]}</span>}
              </button>
            ))}
          </div>
          {filters.onSearch && (
            <ReuseSearchInput
              key={tab}
              placeholder="Search incidents..."
              setSearch={filters.onSearch}
              setPage={filters.onPageChange}
              className={isGrid ? "sm:w-64" : "w-full"}
              inputClassName="h-8 text-xs bg-[#070e1e]! border-[#1f2e4d]! text-white!"
            />
          )}
        </div>
      )}

      {/* Alert Cards */}
      <div
        className={cn(
          "flex-1 pr-0.5",
          isGrid ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" : "space-y-2.5 overflow-y-auto"
        )}
      >
        {alerts.map((alert) => {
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
                <span className="text-[11px] font-mono text-slate-400 font-medium">{alert.timeAgo}</span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white tracking-tight">{alert.siteName}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal line-clamp-1">{alert.location}</p>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed font-normal flex-1 line-clamp-3">
                {alert.description}
              </p>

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
                    {isIncident
                      ? alert.assignedOfficer ? "Reassign Guard →" : "Assign Guard →"
                      : alert.assignedOfficer ? "Update Dispatch →" : "Dispatch Unit →"}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="py-10 flex justify-center col-span-full">
            <SpinLoader />
          </div>
        )}

        {isError && !isLoading && (
          <div className="py-6 text-center text-sm text-slate-400 col-span-full space-y-2">
            <p>Couldn't load alerts.</p>
            <button type="button" onClick={onRetry} className="text-cyan-400 hover:text-cyan-300 font-semibold text-xs">
              Retry
            </button>
          </div>
        )}

        {alerts.length === 0 && !isLoading && !isError && (
          <div className="py-10 text-center text-slate-400 text-sm col-span-full">No alerts in this queue.</div>
        )}
      </div>

      {/* Pagination (per tab) */}
      {filters && filters.lastPage > 1 && (
        <div className="flex items-center justify-between pt-1 border-t border-[#18233c] text-[11px] text-slate-400">
          <button
            type="button"
            disabled={filters.page <= 1}
            onClick={() => filters.onPageChange(filters.page - 1)}
            className="flex items-center gap-0.5 px-2 py-1 rounded-md hover:bg-[#121f38] hover:text-white disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <span>
            Page <span className="text-white font-semibold">{filters.page}</span> of {filters.lastPage}
          </span>
          <button
            type="button"
            disabled={filters.page >= filters.lastPage}
            onClick={() => filters.onPageChange(filters.page + 1)}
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
