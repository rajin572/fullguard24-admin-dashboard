import React from "react";
import { AlertTriangle, Siren } from "lucide-react";
import { Button } from "@/Components/ui/button";

interface UrgentAlertBannerProps {
  onTakeDispatchControl: () => void;
}

const UrgentAlertBanner: React.FC<UrgentAlertBannerProps> = ({
  onTakeDispatchControl,
}) => {
  return (
    <div className="bg-[#1b0d14] border border-red-800/90 rounded-xl p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-lg bg-red-950/80 border border-red-800 flex items-center justify-center shrink-0 text-red-400 mt-0.5">
          <AlertTriangle className="w-5 h-5 text-red-500" />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-red-600 text-white font-bold text-[11px] px-2 py-0.5 rounded tracking-wide">
              PRIORITY 1 RESIDENT SOS
            </span>
            <span className="text-xs text-red-300/80">
              ALT-SOS-2026-091 · Triggered 00:42 ago
            </span>
          </div>

          <h3 className="text-base font-semibold text-white mt-1">
            Phoenix Park Village 2 — Lot 204 (Mrs. Cynthia Forbes)
          </h3>

          <p className="text-xs text-slate-300 mt-0.5">
            Suspected prowler at rear patio. Closest armed unit assigned:{" "}
            <span className="text-slate-100 font-medium">Officer Jerome Sterling</span>{" "}
            (ETA 2 min).
          </p>
        </div>
      </div>

      <div className="shrink-0 self-end md:self-center">
        <Button
          onClick={onTakeDispatchControl}
          className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 h-9 rounded-lg flex items-center gap-2 shadow-sm transition-all"
        >
          <Siren className="w-4 h-4" />
          <span>Take Dispatch Control</span>
        </Button>
      </div>
    </div>
  );
};

export default UrgentAlertBanner;

