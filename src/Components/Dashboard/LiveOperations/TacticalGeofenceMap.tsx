import React from "react";
import { Zap } from "lucide-react";
import { IPriorityAlert } from "@/types";

interface TacticalGeofenceMapProps {
  coordinatesGrid?: string;
  activeAlert?: IPriorityAlert;
  mapMode: "vector" | "satellite";
}

const TacticalGeofenceMap: React.FC<TacticalGeofenceMapProps> = ({
  coordinatesGrid = "17.998° N, 76.944° W • Bernard Lodge Grid",
  activeAlert,
  mapMode,
}) => {
  return (
    <div className="bg-[#081022] border border-[#18233c] rounded-xl flex flex-col h-full overflow-hidden shadow-xl relative">
      {/* Top Coordinate Header Bar */}
      <div className="px-4 py-2 bg-[#091326]/90 border-b border-[#18233c] flex items-center justify-between z-10">
        <span className="text-xs font-mono text-cyan-400 font-semibold tracking-wide">
          {coordinatesGrid}
        </span>
        <span className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-wider">
          LIVE TELEMETRY ACTIVE
        </span>
      </div>

      {/* Map Interactive Canvas */}
      <div className="relative flex-1 min-h-[440px] w-full overflow-hidden flex items-center justify-center bg-[#060c1a]">
        {/* Vector / Satellite Tactical Grid Canvas */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="tacticalGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#182747"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tacticalGrid)" />

          {/* Road / Sector outlines for realism */}
          <path
            d="M 0 120 Q 200 180 320 280 T 600 350 T 800 500"
            fill="none"
            stroke={mapMode === "vector" ? "#1e3a6a" : "#1a2c4e"}
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <path
            d="M 150 0 Q 240 220 320 280 T 450 500"
            fill="none"
            stroke={mapMode === "vector" ? "#1e3a6a" : "#1a2c4e"}
            strokeWidth="2.5"
          />
          <path
            d="M 50 400 L 750 150"
            fill="none"
            stroke="#152644"
            strokeWidth="2"
          />
        </svg>

        {/* Concentric Range Rings radiating from Incident Center */}
        <div className="absolute w-[440px] h-[440px] rounded-full border border-cyan-500/20 pointer-events-none animate-pulse" />
        <div className="absolute w-[320px] h-[320px] rounded-full border border-cyan-500/30 pointer-events-none" />
        <div className="absolute w-[200px] h-[200px] rounded-full border border-cyan-500/40 pointer-events-none" />
        <div className="absolute w-[90px] h-[90px] rounded-full border border-cyan-400/50 pointer-events-none" />

        {/* Radar Crosshairs */}
        <div className="absolute inset-x-0 h-px bg-cyan-500/15 pointer-events-none" />
        <div className="absolute inset-y-0 w-px bg-cyan-500/15 pointer-events-none" />

        {/* Geofence Boundary Badge */}
        <div className="absolute top-16 bg-[#09152b]/90 border border-cyan-500/40 rounded-lg px-3 py-1 shadow-lg shadow-cyan-950/40 text-center">
          <span className="text-[11px] font-bold text-cyan-400 block tracking-tight">
            GEOFENCE Phoenix Park Village 2
          </span>
          <span className="text-[10px] text-slate-300 font-mono">2.0 km</span>
        </div>

        {/* Target Incident Marker (Lot 204 Cynthia Forbes) */}
        <div className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer">
          {/* Pulsating Ping */}
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 border-2 border-white shadow-lg shadow-red-500/50" />
          </div>

          {/* Incident Callout Card */}
          <div className="mt-1 bg-red-950/90 border border-red-700/80 rounded-lg px-2.5 py-1 shadow-xl flex items-center gap-1.5 whitespace-nowrap">
            <Zap className="w-3.5 h-3.5 text-red-400 fill-red-400 shrink-0" />
            <span className="text-xs font-bold text-white">
              Lot 204 • {activeAlert?.siteName === "Phoenix Park Village 2" ? "Mrs. Cynthia Forbes" : "Emergency Point"}
            </span>
          </div>
        </div>

        {/* Assigned Responder Unit (Officer Jerome Sterling - 0.3km) */}
        <div className="absolute translate-x-20 translate-y-14 z-20 flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-cyan-400 border-2 border-white shadow-md shadow-cyan-400/50 animate-pulse" />
          <div className="mt-1 bg-[#0b2438]/95 border border-cyan-500/80 rounded-lg px-2.5 py-0.5 shadow-lg whitespace-nowrap">
            <span className="text-[11px] font-bold text-cyan-300">
              Officer Jerome Sterling (0.3km)
            </span>
          </div>
        </div>

        {/* Gate 2 Post Marker */}
        <div className="absolute translate-x-36 translate-y-28 z-10 flex items-center gap-1">
          <span className="text-xs font-bold text-cyan-500/90 font-mono tracking-wider">
            G2
          </span>
        </div>

        {/* Other Guard Markers (Blue Dots) */}
        <div className="absolute -translate-x-32 -translate-y-24 w-2.5 h-2.5 rounded-full bg-cyan-500 border border-white/60 shadow" title="Guard On-Duty" />
        <div className="absolute -translate-x-20 translate-y-36 w-2.5 h-2.5 rounded-full bg-cyan-500 border border-white/60 shadow" title="Guard On-Duty" />
        <div className="absolute translate-x-32 -translate-y-32 w-2.5 h-2.5 rounded-full bg-cyan-500 border border-white/60 shadow" title="Guard On-Duty" />

        {/* Secondary Alert Marker (Gate 2 Confrontation) */}
        <div className="absolute -translate-x-36 -translate-y-10 w-3 h-3 rounded-full bg-red-500 border border-white shadow animate-pulse" title="Guard Panic" />

        {/* Failed Vigilance Dot */}
        <div className="absolute -translate-x-28 translate-y-16 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white shadow" title="Failed Vigilance" />
      </div>

      {/* Map Legend Footer */}
      <div className="px-4 py-2.5 bg-[#091326] border-t border-[#18233c] flex flex-wrap items-center gap-3 text-xs z-10">
        <span className="text-slate-400 text-[11px] font-semibold">
          Map Legend:
        </span>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
          <span>Guard On-Duty</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
          <span>Resident SOS</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2 h-2 rounded-full bg-pink-500 inline-block" />
          <span>Guard Panic</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
          <span>Failed Vigilance</span>
        </div>
      </div>
    </div>
  );
};

export default TacticalGeofenceMap;

