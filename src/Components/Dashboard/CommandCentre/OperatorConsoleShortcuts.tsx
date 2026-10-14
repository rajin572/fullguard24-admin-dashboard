import React from "react";
import { Clock, Users, FileText, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OperatorConsoleShortcuts: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#10192e] border border-[#18233c] rounded-xl p-4">
      <h3 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-3">
        Operator Console Shortcuts
      </h3>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={() => navigate("/admin/rosters-shifts")}
          type="button"
          className="bg-[#131d35] hover:bg-[#1a2849] border border-[#223354] rounded-lg p-2.5 flex items-center gap-2 text-xs text-slate-200 hover:text-white font-medium transition-colors text-left"
        >
          <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="truncate">Rosters & Shifts</span>
        </button>

        <button
          onClick={() => navigate("/admin/guards-personnel")}
          type="button"
          className="bg-[#131d35] hover:bg-[#1a2849] border border-[#223354] rounded-lg p-2.5 flex items-center gap-2 text-xs text-slate-200 hover:text-white font-medium transition-colors text-left"
        >
          <Users className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="truncate">Guards Directory</span>
        </button>

        <button
          onClick={() => navigate("/admin/verified-hours")}
          type="button"
          className="bg-[#131d35] hover:bg-[#1a2849] border border-[#223354] rounded-lg p-2.5 flex items-center gap-2 text-xs text-slate-200 hover:text-white font-medium transition-colors text-left"
        >
          <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="truncate">Verified Hours</span>
        </button>

        <button
          onClick={() => navigate("/admin/security-audit")}
          type="button"
          className="bg-[#131d35] hover:bg-[#1a2849] border border-[#223354] rounded-lg p-2.5 flex items-center gap-2 text-xs text-slate-200 hover:text-white font-medium transition-colors text-left"
        >
          <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="truncate">Security Audit</span>
        </button>
      </div>
    </div>
  );
};

export default OperatorConsoleShortcuts;

