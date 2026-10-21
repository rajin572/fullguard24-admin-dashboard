import React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import OperatorAccountsTable from "./OperatorAccountsTable";
import { IOperatorAccount } from "@/types";

interface OperatorAccountsTabProps {
  operators: IOperatorAccount[];
  onInviteOperator: () => void;
}

const OperatorAccountsTab: React.FC<OperatorAccountsTabProps> = ({
  operators,
  onInviteOperator,
}) => {
  return (
    <div className="bg-[#070e1e] border border-[#18233c] rounded-2xl p-5 lg:p-6 space-y-4 shadow-xl">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Gemini Secure Operator Accounts & Permissions
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {operators.length} Authorized Operator Accounts
          </p>
        </div>

        <Button
          type="button"
          onClick={onInviteOperator}
          className="h-8 px-3.5 text-xs font-semibold rounded-lg border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 transition-colors shadow-none flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Invite Operator</span>
        </Button>
      </div>

      {/* Table */}
      <OperatorAccountsTable operators={operators} />
    </div>
  );
};

export default OperatorAccountsTab;

