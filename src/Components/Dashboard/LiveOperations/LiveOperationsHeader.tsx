import React from "react";
import { Search } from "lucide-react";

interface LiveOperationsHeaderProps {
  activeIncidentsCount?: number;
  mapMode: "vector" | "satellite";
  setMapMode: (mode: "vector" | "satellite") => void;
  onSearchClick?: () => void;
  showMapControls?: boolean;
}

const LiveOperationsHeader: React.FC<LiveOperationsHeaderProps> = ({
  activeIncidentsCount = 4,
  mapMode,
  setMapMode,
  onSearchClick,
  showMapControls = true,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-1">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-wider text-red-500 uppercase">
            DISPATCH CONSOLE
          </span>
          <span className="text-slate-500 text-xs">•</span>
          <span className="text-xs text-slate-400 font-medium">
            Active Incidents:{" "}
            <span className="text-white font-semibold">{activeIncidentsCount}</span>
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5">
          Emergency Response & Tactical Operations
        </h1>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
        {/* Map View Mode Switch */}
        {showMapControls && (
          <div className="flex items-center p-0.5 bg-[#0b1426] border border-[#1f2e4d] rounded-lg">
            <button
              type="button"
              onClick={() => setMapMode("vector")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${mapMode === "vector"
                ? "bg-cyan-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
                }`}
            >
              Vector Dark
            </button>
            <button
              type="button"
              onClick={() => setMapMode("satellite")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${mapMode === "satellite"
                ? "bg-cyan-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white"
                }`}
            >
              Satellite
            </button>
          </div>
        )}

        {/* Search button */}
        <button
          type="button"
          onClick={onSearchClick}
          className="p-2 rounded-lg bg-[#0b1426] border border-[#1f2e4d] text-slate-300 hover:text-white hover:bg-[#121f38] transition-colors"
          title="Search Dispatch Coordinates"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default LiveOperationsHeader;

