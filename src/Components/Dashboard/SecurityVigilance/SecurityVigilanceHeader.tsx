import React from "react";

export type SecurityVigilanceTabKey =
  | "incidents"
  | "vigilance"
  | "tours"
  | "orders";

interface SecurityVigilanceHeaderProps {
  activeTab: SecurityVigilanceTabKey;
  onTabChange: (tab: SecurityVigilanceTabKey) => void;
  incidentCount?: number;
}

const SecurityVigilanceHeader: React.FC<SecurityVigilanceHeaderProps> = ({
  activeTab,
  onTabChange,
  incidentCount = 3,
}) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
      <div>
        <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 uppercase font-mono mb-2">
          SECURITY SURVEILLANCE & VIGILANCE
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Field Security Operations
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Incident investigations, vigilance anti-sleep challenges, NFC patrol tours, and post standing orders
        </p>
      </div>

      {/* 4 Tabs switcher */}
      <div className="bg-[#0b1329] border border-[#18233c] p-1 rounded-xl flex items-center gap-1 self-start lg:self-auto shrink-0">
        <button
          type="button"
          onClick={() => onTabChange("incidents")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "incidents"
              ? "bg-[#ea580c] text-white font-bold shadow-md shadow-orange-950/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Incidents ({incidentCount})
        </button>

        <button
          type="button"
          onClick={() => onTabChange("vigilance")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "vigilance"
              ? "bg-[#ea580c] text-white font-bold shadow-md shadow-orange-950/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Vigilance Challenges
        </button>

        <button
          type="button"
          onClick={() => onTabChange("tours")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "tours"
              ? "bg-[#ea580c] text-white font-bold shadow-md shadow-orange-950/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Patrol Tours
        </button>

        <button
          type="button"
          onClick={() => onTabChange("orders")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "orders"
              ? "bg-[#ea580c] text-white font-bold shadow-md shadow-orange-950/40"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Standing Orders
        </button>
      </div>
    </div>
  );
};

export default SecurityVigilanceHeader;

