import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";

interface GuardsHeaderProps {
  activeCount?: number;
  onEnrolOfficer: () => void;
}

const GuardsHeader: React.FC<GuardsHeaderProps> = ({
  activeCount = 6,
  onEnrolOfficer,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
      <div>
        <div className="text-[11px] font-bold tracking-wider text-cyan-400 uppercase font-mono mb-1">
          SECURITY PERSONNEL DIRECTORY
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Guards & Security Officers
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Workforce roster, PSRA licensing compliance, issued telemetry hardware, and field deployments.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-xs text-slate-300 font-medium">
          Deployed Fleet:{" "}
          <span className="text-emerald-400 font-bold">
            {activeCount} Active On Duty
          </span>
        </div>

        <Button
          onClick={onEnrolOfficer}
          className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-9 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4 text-[#070e1e] stroke-[2.5]" />
          Enrol Officer
        </Button>
      </div>
    </div>
  );
};

export default GuardsHeader;

