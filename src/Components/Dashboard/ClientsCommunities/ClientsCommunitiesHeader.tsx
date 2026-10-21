import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";

interface ClientsCommunitiesHeaderProps {
  activeCount?: number;
  onOnboardClient: () => void;
}

const ClientsCommunitiesHeader: React.FC<ClientsCommunitiesHeaderProps> = ({
  activeCount = 4,
  onOnboardClient,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div>
        <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/30 uppercase font-mono mb-2">
          OPERATOR CLIENT ACCOUNTS
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Client Communities & Tenant Contracts
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Gemini Secure Protection Limited client portfolio, SLA covenants, and executive council contacts
        </p>
      </div>

      <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
        <span className="text-xs text-slate-400 font-medium">
          Active Accounts: <span className="text-white font-bold">{activeCount}</span>
        </span>

        <Button
          type="button"
          onClick={onOnboardClient}
          className="h-9 px-4 text-xs font-semibold rounded-lg bg-[#6366f1] hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow-md shadow-indigo-950/40"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Onboard Client
        </Button>
      </div>
    </div>
  );
};

export default ClientsCommunitiesHeader;

