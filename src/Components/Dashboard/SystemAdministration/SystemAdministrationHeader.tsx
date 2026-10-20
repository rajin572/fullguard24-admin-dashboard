import React from "react";

export type SystemAdminTab = "operators" | "tax-year";

interface SystemAdministrationHeaderProps {
  activeTab: SystemAdminTab;
  setActiveTab: (tab: SystemAdminTab) => void;
}

const SystemAdministrationHeader: React.FC<SystemAdministrationHeaderProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <div className="text-[11px] font-mono text-slate-500 tracking-wider">
        <span>Operator Command</span>
        <span className="mx-2 text-slate-600">›</span>
        <span className="text-cyan-400 font-semibold uppercase">
          SYSTEM ADMINISTRATION & CORE PROTOCOLS
        </span>
      </div>

      {/* Main Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-rose-950/60 text-rose-400 border border-rose-800/60">
              SYSTEM ADMINISTRATION & CORE PROTOCOLS
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight">
            Platform Administration & Security
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Operator RBAC user management, Jamaican tax tables, beacon hardware registry, and break-glass impersonation
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="bg-[#0b1329] border border-[#18233c] p-1 rounded-xl flex items-center shrink-0 self-start lg:self-center shadow-lg">
          <button
            type="button"
            onClick={() => setActiveTab("operators")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "operators"
                ? "bg-[#00b4d8] text-[#030712] shadow-sm font-bold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Operator Users & RBAC
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("tax-year")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "tax-year"
                ? "bg-[#00b4d8] text-[#030712] shadow-sm font-bold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Tax-Year Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemAdministrationHeader;

