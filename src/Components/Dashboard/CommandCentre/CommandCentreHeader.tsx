import React from "react";
import { Siren, Map } from "lucide-react";
import { Button } from "@/Components/ui/button";

interface CommandCentreHeaderProps {
  onOpenEmergencyDispatch: () => void;
  onOpenTacticalMap: () => void;
}

const CommandCentreHeader: React.FC<CommandCentreHeaderProps> = ({
  onOpenEmergencyDispatch,
  onOpenTacticalMap,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#18233c]">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Operational Command
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Live Telemetry Active
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Command Centre
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Global security operations overview across all contracted client communities.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <Button
          onClick={onOpenEmergencyDispatch}
          className="bg-red-600 hover:bg-red-700 text-white font-medium text-xs sm:text-sm h-9 px-3.5 rounded-lg flex items-center gap-2 shadow-sm transition-all"
        >
          <Siren className="w-4 h-4" />
          <span>Open Emergency Dispatch</span>
        </Button>

        <Button
          onClick={onOpenTacticalMap}
          variant="outline"
          className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-200 hover:text-white font-medium text-xs sm:text-sm h-9 px-3.5 rounded-lg flex items-center gap-2 transition-all"
        >
          <Map className="w-4 h-4 text-slate-300" />
          <span>Tactical Map</span>
        </Button>
      </div>
    </div>
  );
};

export default CommandCentreHeader;

