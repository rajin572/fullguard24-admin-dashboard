import React from "react";
import { Map, Crosshair, Navigation, Layers, ShieldCheck, Radio } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";

interface TacticalMapModalProps {
  open: boolean;
  onClose: () => void;
}

const TacticalMapModal: React.FC<TacticalMapModalProps> = ({ open, onClose }) => {
  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-4xl sm:max-w-4xl"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3 pt-4 px-5">
          <div className="w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0">
            <Map className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Tactical Operations GIS Map & Geofences
            </h3>
            <p className="text-xs text-slate-400 font-normal">
              Real-time perimeter tracking, active patrols, and gatehouse telemetry
            </p>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex items-center justify-between px-5 py-3 border-t border-[#18233c] bg-[#070e1e] text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              4 Sites Online
            </span>
            <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
              <Radio className="w-3.5 h-3.5" />
              6 Units Transmitting
            </span>
          </div>

          <Button
            onClick={onClose}
            variant="outline"
            size="sm"
            className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-300 hover:text-white text-xs h-8 px-4"
          >
            Close Map
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Tactical Simulated Map Canvas */}
        <div className="relative w-full h-[400px] bg-[#0a1428] rounded-xl border border-[#1e2d4d] overflow-hidden flex flex-col justify-between p-4 shadow-inner">
          {/* Map Grid Background Overlay */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#00e5ff 1px, transparent 1px), linear-gradient(90deg, #00e5ff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Top Controls */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2 bg-[#0d1b33]/90 backdrop-blur border border-[#1e3057] px-3 py-1.5 rounded-lg text-xs">
              <Crosshair className="w-4 h-4 text-cyan-400" />
              <span className="font-semibold text-white">
                Sector: Bernard Lodge / St. Catherine (17.9812° N, 76.9532° W)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="bg-[#0d1b33]/90 border border-[#1e3057] hover:border-cyan-500 text-slate-300 hover:text-white p-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                <span>Geofences</span>
              </button>
              <button
                type="button"
                className="bg-[#0d1b33]/90 border border-[#1e3057] hover:border-cyan-500 text-slate-300 hover:text-white p-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                <span>Reset View</span>
              </button>
            </div>
          </div>

          {/* Map Pins & Geofence Rings */}
          <div className="relative z-10 flex-1 flex items-center justify-center">
            {/* Site 1 Geofence Bubble */}
            <div className="relative flex items-center justify-center">
              <div className="w-64 h-64 rounded-full border-2 border-cyan-500/40 bg-cyan-950/20 animate-pulse flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border border-emerald-500/40 bg-emerald-950/20 flex items-center justify-center">
                  <div className="bg-[#0b1426] border border-cyan-500 p-2.5 rounded-xl text-center shadow-lg">
                    <span className="text-[10px] font-bold text-cyan-400 block">
                      Phoenix Park Village 1
                    </span>
                    <span className="text-[9px] text-slate-400 block">
                      Geofence: 850m Active
                    </span>
                    <div className="flex items-center justify-center gap-1.5 mt-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="text-[10px] font-bold text-emerald-400">
                        Patrol Unit Alpha Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Legend */}
          <div className="relative z-10 flex flex-wrap items-center gap-3 bg-[#0d1b33]/90 backdrop-blur border border-[#1e3057] px-3 py-2 rounded-lg text-[11px]">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"></span>
              Contract Perimeter
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
              Armed Patrol Unit
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
              SOS Incident Location
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              NFC Checkpoints (100% Signal)
            </span>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default TacticalMapModal;

