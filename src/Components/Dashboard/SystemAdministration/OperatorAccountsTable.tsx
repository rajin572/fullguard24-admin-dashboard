import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IOperatorAccount, OperatorRole } from "@/types";

interface OperatorAccountsTableProps {
  operators: IOperatorAccount[];
}

const OperatorAccountsTable: React.FC<OperatorAccountsTableProps> = ({
  operators,
}) => {
  const getRoleBadge = (role: OperatorRole) => {
    return (
      <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/40 uppercase">
        {role}
      </span>
    );
  };

  const columns: Column<IOperatorAccount>[] = [
    {
      header: "OPERATOR NAME & EMAIL",
      accessorKey: "name",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-bold text-white tracking-tight">
            {row.name}
          </span>
          <span className="text-[11px] text-slate-400 font-mono mt-0.5">
            {row.email}
          </span>
        </div>
      ),
    },
    {
      header: "ROLE",
      accessorKey: "role",
      render: (role) => getRoleBadge(role as OperatorRole),
    },
    {
      header: "SCOPE",
      accessorKey: "scope",
      render: (scope) => (
        <span className="text-xs text-slate-300">{scope as string}</span>
      ),
    },
    {
      header: "ASSIGNED SITES",
      accessorKey: "assignedSites",
      render: (sites) => (
        <span className="text-xs text-slate-300">{sites as string}</span>
      ),
    },
    {
      header: "MFA STATUS",
      accessorKey: "mfaStatus",
      render: (mfa) => {
        const mfaStr = mfa as string;
        const isEnforced = mfaStr.includes("Enforced");
        return (
          <span
            className={`text-xs flex items-center gap-1.5 ${
              isEnforced ? "text-slate-200" : "text-slate-400"
            }`}
          >
            <span>{mfaStr}</span>
          </span>
        );
      },
    },
    {
      header: "LAST LOGIN",
      accessorKey: "lastLogin",
      render: (login) => (
        <span className="text-xs text-slate-300">{login as string}</span>
      ),
    },
    {
      header: "STATUS",
      accessorKey: "status",
      render: (status) => (
        <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 uppercase">
          {status as string}
        </span>
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-[#18233c] bg-[#070e1e]">
      <ReusableTable
        data={operators}
        columns={columns}
        containerClassName="bg-transparent border-none"
        tableClassName="w-full"
        headerRowClassName="bg-[#0b1329] border-b border-[#18233c]"
        rowClassName="border-b border-[#18233c]/60 hover:bg-[#0b1329]/50 transition-colors"
      />
    </div>
  );
};

export default OperatorAccountsTable;

