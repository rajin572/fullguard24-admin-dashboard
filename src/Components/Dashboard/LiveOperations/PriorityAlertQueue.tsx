import React, { useState } from "react";
import { IPriorityAlert } from "@/types";

interface PriorityAlertQueueProps {
  alerts: IPriorityAlert[];
  selectedAlertId: string;
  onSelectAlert: (alert: IPriorityAlert) => void;
  onDispatchClick: (alert: IPriorityAlert) => void;
}

type FilterType = "ALL" | "SOS" | "PANIC" | "VIGILANCE" | "TOUR";

const PriorityAlertQueue: React.FC<PriorityAlertQueueProps> = ({
  alerts,
  selectedAlertId,
  onSelectAlert,
  onDispatchClick,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");

  const filteredAlerts = alerts.filter((alert) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "SOS") return alert.type === "RESIDENT SOS";
    if (activeFilter === "PANIC") return alert.type === "GUARD PANIC";
    if (activeFilter === "VIGILANCE") return alert.type === "FAILED VIGILANCE";
    if (activeFilter === "TOUR") return alert.type === "OVERDUE TOUR";
    return true;
  });

  const filterTabs: FilterType[] = ["ALL", "SOS", "PANIC", "VIGILANCE", "TOUR"];

  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 space-y-3 flex flex-col h-full shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-white tracking-wide">
            Priority Alert Queue
          </h3>
          <span className="text-xs text-slate-400 font-normal">
            {alerts.length} Items
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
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

      {/* Alert Cards List */}
      <div className="space-y-2.5 overflow-y-auto flex-1 pr-0.5">
        {filteredAlerts.map((alert) => {
          const isSelected = alert._id === selectedAlertId;
          const isCritical =
            alert.type === "RESIDENT SOS" || alert.type === "GUARD PANIC";

          return (
            <div
              key={alert._id}
              onClick={() => onSelectAlert(alert)}
              className={`p-3 rounded-xl transition-all cursor-pointer border text-xs space-y-2 ${
                isSelected
                  ? "border-l-4 border-l-red-500 border-red-900/60 bg-[#0e1930] shadow-md shadow-red-950/30"
                  : "border-[#18233c] bg-[#070e1e]/90 hover:bg-[#0c162b]"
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
              <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                {alert.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-[#18233c]/80 text-[11px]">
                <span className="text-slate-400">
                  Status:{" "}
                  <span className="text-cyan-400 font-bold ml-1">
                    {alert.status}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDispatchClick(alert);
                  }}
                  className="text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 transition-colors"
                >
                  Dispatch Unit →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PriorityAlertQueue;

