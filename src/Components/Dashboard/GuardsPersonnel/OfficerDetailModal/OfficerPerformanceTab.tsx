import React from "react";
import { Disc3 } from "lucide-react";

// TODO: show the officer's scores once the performance API is available.
const OfficerPerformanceTab: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {["NFC Patrol Tour Score", "Vigilance Challenge Score"].map((label) => (
      <div key={label} className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-300">{label}</span>
          <Disc3 className="w-4 h-4 text-cyan-400 stroke-[2.2]" />
        </div>
        <div className="text-4xl font-extrabold text-slate-500 font-mono tracking-tight">—</div>
        <div className="text-xs text-slate-400">Performance data is not available yet.</div>
      </div>
    ))}
  </div>
);

export default OfficerPerformanceTab;
