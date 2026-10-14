import React from "react";
import { ArrowRight } from "lucide-react";
import { ILiveAlert } from "@/types";

interface LiveAlertQueueProps {
  alerts: ILiveAlert[];
  onDispatchAlert: (alert: ILiveAlert) => void;
  onViewAllQueue?: () => void;
}

const LiveAlertQueue: React.FC<LiveAlertQueueProps> = ({
  alerts,
  onDispatchAlert,
  onViewAllQueue,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-white">
          Live Alert Queue ({alerts.length})
        </h2>
        <button
          onClick={onViewAllQueue}
          type="button"
          className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          View Queue
        </button>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert._id}
            className="bg-[#10192e] border border-[#18233c] hover:border-[#223558] rounded-xl p-3.5 transition-all"
          >
            {/* Top Row: Badge & Timestamp */}
            <div className="flex items-center justify-between">
              {alert.typeVariant === "red" ? (
                <span className="text-[10px] font-bold text-red-400 bg-red-950/70 border border-red-800/80 px-2 py-0.5 rounded">
                  {alert.type}
                </span>
              ) : (
                <span className="text-[10px] font-bold text-amber-400 bg-amber-950/70 border border-amber-800/80 px-2 py-0.5 rounded">
                  {alert.type}
                </span>
              )}
              <span className="text-[11px] text-slate-400">{alert.elapsedTime}</span>
            </div>

            {/* Title & Location */}
            <h3 className="text-sm font-bold text-white mt-2 tracking-tight">
              {alert.siteName}
            </h3>
            <p className="text-xs text-slate-400">{alert.location}</p>

            {/* Description */}
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              {alert.description}
            </p>

            {/* Bottom Row */}
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#18233c] text-xs">
              <span className="text-slate-400">
                Status:{" "}
                <span className="text-cyan-400 font-medium">{alert.status}</span>
              </span>
              <button
                onClick={() => onDispatchAlert(alert)}
                type="button"
                className="text-red-400 hover:text-red-300 font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                Dispatch Unit <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveAlertQueue;

