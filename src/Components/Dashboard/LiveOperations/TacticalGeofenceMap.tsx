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
  const isSatellite = mapMode === "satellite";

  // Target callout label
  const targetLabel = activeAlert
    ? activeAlert.type === "RESIDENT SOS"
      ? "Lot 204 • Mrs. Cynthia Forbes"
      : activeAlert.type === "GUARD PANIC"
      ? "Gate 2 Bravo • Commercial Desk"
      : activeAlert.type === "FAILED VIGILANCE"
      ? "Sector Checkpoint 3 • Marcus Sterling"
      : "Marine Gate • Tour Delta"
    : "Lot 204 • Mrs. Cynthia Forbes";

  return (
    <div className="bg-[#081022] border border-[#18233c] rounded-xl flex flex-col h-full overflow-hidden shadow-xl relative min-h-[600px] lg:min-h-[720px]">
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
      <div
        className={`relative flex-1 w-full overflow-hidden flex items-center justify-center transition-colors duration-500 ${
          isSatellite ? "bg-[#040812]" : "bg-[#060d1d]"
        }`}
      >
        {/* SVG Tactical Map Layer */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          viewBox="0 0 800 700"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Tactical Grid */}
            <pattern
              id="gridPattern"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke={isSatellite ? "#14223d" : "#101d36"}
                strokeWidth="1"
                opacity="0.6"
              />
            </pattern>

            {/* Satellite Noise / Texture */}
            <radialGradient id="satelliteGlow" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#0d2144" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#061024" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#030712" stopOpacity="0.95" />
            </radialGradient>

            {/* Range Ring Radial Glow */}
            <radialGradient id="radarPulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00b4d8" stopOpacity="0.15" />
              <stop offset="70%" stopColor="#00b4d8" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#00b4d8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background Grid */}
          <rect width="100%" height="100%" fill="url(#gridPattern)" />

          {/* Water Bodies / Shorelines */}
          <path
            d="M 0,380 C 150,370 240,430 320,490 C 380,530 460,560 520,700 L 0,700 Z"
            fill="#081429"
            stroke="#162e54"
            strokeWidth="1.5"
            opacity="0.8"
          />
          <path
            d="M 440,0 C 460,180 430,300 480,410 C 530,520 660,580 800,600 L 800,0 Z"
            fill="#081429"
            stroke="#162e54"
            strokeWidth="1.5"
            opacity="0.8"
          />

          {/* Highway & Arterial Road Network (New York / Tri-State topology as in mockup) */}
          {/* Interstate 287 Outer Ring */}
          <path
            d="M 20,180 Q 80,100 220,110 T 400,100 T 580,120"
            fill="none"
            stroke="#1e3e70"
            strokeWidth="3.5"
            opacity="0.85"
          />
          {/* Interstate 87 / Major North-South artery */}
          <path
            d="M 380,0 Q 390,140 400,280 T 360,420 T 320,620"
            fill="none"
            stroke="#25508f"
            strokeWidth="4"
            opacity="0.9"
          />
          {/* East-West Highway */}
          <path
            d="M 0,300 Q 180,310 390,290 T 620,310 T 800,280"
            fill="none"
            stroke="#1f447d"
            strokeWidth="3"
            opacity="0.85"
          />
          {/* Secondary Arteries */}
          <path
            d="M 60,400 Q 180,260 300,290 T 520,380 T 700,480"
            fill="none"
            stroke="#16315c"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M 240,0 Q 220,200 180,380 T 120,600"
            fill="none"
            stroke="#16315c"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M 520,0 Q 530,160 550,300 T 640,550"
            fill="none"
            stroke="#16315c"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M 120,220 L 390,290 L 600,240"
            fill="none"
            stroke="#19386b"
            strokeWidth="2.5"
            strokeDasharray="8 4"
            opacity="0.75"
          />

          {/* Geographic Sector Labels (matching mockup: Passaic, Bergen, Paterson, Bronx, New York, Kings, etc.) */}
          <g fill="#7791b8" fontSize="11" fontFamily="sans-serif" opacity="0.65" fontWeight="600">
            <text x="60" y="160">Passaic</text>
            <text x="210" y="100">Bergen</text>
            <text x="180" y="180">Paterson</text>
            <text x="480" y="90">White Plains</text>
            <text x="630" y="140">Stamford</text>
            <text x="420" y="210">Bronx</text>
            <text x="410" y="325" fill="#ffffff" fontWeight="700" fontSize="14" opacity="0.9">New York</text>
            <text x="650" y="320">Hicksville</text>
            <text x="640" y="340">Levittown</text>
            <text x="440" y="440">Kings</text>
            <text x="150" y="320">Newark</text>
            <text x="160" y="350">Elizabeth</text>
            <text x="80" y="490">Edison</text>
            <text x="260" y="490">Richmond</text>
            <text x="410" y="670" fill="#a4bcdb" fontSize="12" fontWeight="700">Long Branch</text>
          </g>

          {/* Highway Shield Labels */}
          <g fill="#10254c" stroke="#2a5ba3" strokeWidth="1" fontSize="9" fontWeight="700" textAnchor="middle" opacity="0.85">
            {/* Route 287 */}
            <rect x="75" y="195" width="22" height="15" rx="3" fill="#0f2650" />
            <text x="86" y="206" fill="#6ba4ff" stroke="none">287</text>

            {/* Route 87 */}
            <rect x="382" y="45" width="18" height="15" rx="3" fill="#0f2650" />
            <text x="391" y="56" fill="#6ba4ff" stroke="none">87</text>

            {/* Route 80 */}
            <rect x="18" y="250" width="18" height="15" rx="3" fill="#0f2650" />
            <text x="27" y="261" fill="#6ba4ff" stroke="none">80</text>
          </g>

          {/* Central Radar Circles radiating from active target center (approx 390, 310) */}
          <circle cx="400" cy="310" r="280" fill="none" stroke="#00b4d8" strokeWidth="1" opacity="0.18" />
          <circle cx="400" cy="310" r="210" fill="none" stroke="#00b4d8" strokeWidth="1" opacity="0.25" />
          <circle cx="400" cy="310" r="140" fill="url(#radarPulse)" stroke="#00b4d8" strokeWidth="1.2" opacity="0.4" />
          <circle cx="400" cy="310" r="70" fill="none" stroke="#00b4d8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

          {/* Crosshair Lines */}
          <line x1="120" y1="310" x2="680" y2="310" stroke="#00b4d8" strokeWidth="1" strokeDasharray="6 6" opacity="0.2" />
          <line x1="400" y1="30" x2="400" y2="590" stroke="#00b4d8" strokeWidth="1" strokeDasharray="6 6" opacity="0.2" />

          {/* Sector Range Distance Markings */}
          <text x="405" y="105" fill="#00b4d8" fontSize="10" fontFamily="monospace" opacity="0.6">4.0 km</text>
          <text x="405" y="175" fill="#00b4d8" fontSize="10" fontFamily="monospace" opacity="0.7">2.0 km</text>
        </svg>

        {/* Geofence Boundary Header Badge */}
        <div className="absolute top-12 bg-[#09152b]/95 border border-cyan-500/50 rounded-lg px-3.5 py-1 shadow-lg shadow-cyan-950/60 text-center z-10 backdrop-blur-xs">
          <span className="text-[11px] font-bold text-cyan-400 block tracking-tight">
            GEOFENCE Phoenix Park Village 2
          </span>
          <span className="text-[10px] text-slate-300 font-mono">2.0 km</span>
        </div>

        {/* Interactive Pins Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Target Incident Marker (Pulsating Ping) */}
          <div className="absolute left-[50%] top-[45%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-30 pointer-events-auto cursor-pointer">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-9 w-9 rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-red-600 border-2 border-white shadow-lg shadow-red-500/60" />
            </div>

            {/* Target Callout Card */}
            <div className="mt-1 bg-red-950/95 border border-red-700 rounded-lg px-2.5 py-1 shadow-xl flex items-center gap-1.5 whitespace-nowrap">
              <Zap className="w-3.5 h-3.5 text-red-400 fill-red-400 shrink-0" />
              <span className="text-xs font-bold text-white tracking-tight">
                {targetLabel}
              </span>
            </div>
          </div>

          {/* Assigned Responder Unit (Officer Jerome Sterling - 0.3km) */}
          <div className="absolute left-[58%] top-[56%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-25 pointer-events-auto">
            <div className="w-3.5 h-3.5 rounded-full bg-cyan-400 border-2 border-white shadow-md shadow-cyan-400/60 animate-pulse" />
            <div className="mt-1 bg-[#0b2438]/95 border border-cyan-500/80 rounded-lg px-2.5 py-0.5 shadow-lg whitespace-nowrap">
              <span className="text-[11px] font-bold text-cyan-300 font-mono">
                Officer Jerome Sterling (0.3km)
              </span>
            </div>
          </div>

          {/* Gate 2 Post Marker */}
          <div className="absolute left-[64%] top-[65%] z-20 flex items-center gap-1">
            <span className="text-xs font-extrabold text-cyan-400 font-mono tracking-wider bg-cyan-950/60 px-1 rounded border border-cyan-800/60">
              G2
            </span>
          </div>

          {/* Secondary Guard & Tactical Pins matching mockup */}
          {/* Blue Dots: Guard On-Duty */}
          <div
            className="absolute left-[36%] top-[34%] w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white shadow pointer-events-auto cursor-pointer"
            title="Guard On-Duty (West Checkpoint)"
          />
          <div
            className="absolute left-[34%] top-[62%] w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white shadow pointer-events-auto cursor-pointer"
            title="Guard On-Duty (South Perimeter)"
          />
          <div
            className="absolute left-[66%] top-[32%] w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white shadow pointer-events-auto cursor-pointer"
            title="Guard On-Duty (North Gate)"
          />
          <div
            className="absolute left-[47%] top-[68%] w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white shadow pointer-events-auto cursor-pointer"
            title="Guard On-Duty (Roving Alpha)"
          />

          {/* Pink/Red Dot: Guard Panic */}
          <div
            className="absolute left-[29%] top-[39%] w-3 h-3 rounded-full bg-pink-500 border border-white shadow animate-pulse pointer-events-auto cursor-pointer"
            title="Guard Panic (Commercial Kiosk)"
          />

          {/* Amber Dot: Failed Vigilance */}
          <div
            className="absolute left-[44%] top-[58%] w-2.5 h-2.5 rounded-full bg-amber-400 border border-white shadow pointer-events-auto cursor-pointer"
            title="Failed Vigilance (Sector 3)"
          />
        </div>
      </div>

      {/* Map Legend Footer */}
      <div className="px-4 py-2.5 bg-[#091326] border-t border-[#18233c] flex flex-wrap items-center gap-4 text-xs z-10">
        <span className="text-slate-400 text-[11px] font-semibold">
          Map Legend:
        </span>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block shadow-sm shadow-cyan-400/50" />
          <span>Guard On-Duty</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block shadow-sm shadow-red-500/50" />
          <span>Resident SOS</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block shadow-sm shadow-pink-500/50" />
          <span>Guard Panic</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shadow-sm shadow-amber-400/50" />
          <span>Failed Vigilance</span>
        </div>
      </div>
    </div>
  );
};

export default TacticalGeofenceMap;
