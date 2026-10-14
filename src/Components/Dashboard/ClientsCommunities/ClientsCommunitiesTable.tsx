import React from "react";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { Button } from "@/Components/ui/button";
import {
  IClientCommunityItem,
  ClientSubscriptionTier,
  ClientAccountStanding,
} from "@/types";

interface ClientsCommunitiesTableProps {
  clients: IClientCommunityItem[];
  onViewDossier: (client: IClientCommunityItem) => void;
}

const ClientsCommunitiesTable: React.FC<ClientsCommunitiesTableProps> = ({
  clients,
  onViewDossier,
}) => {
  const getTierBadge = (tier: ClientSubscriptionTier) => {
    switch (tier) {
      case "SOVEREIGN":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/40 uppercase">
            SOVEREIGN
          </span>
        );
      case "FORTRESS":
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/40 uppercase">
            FORTRESS
          </span>
        );
      default:
        return (
          <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-slate-400 bg-slate-800/50 border border-slate-700 uppercase">
            {tier}
          </span>
        );
    }
  };

  const getStandingBadge = (standing: ClientAccountStanding) => {
    switch (standing) {
      case "Good Standing":
      case "Current":
        return (
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
            {standing}
          </span>
        );
      case "Delinquent":
        return (
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium text-rose-400 bg-rose-500/10 border border-rose-500/30">
            {standing}
          </span>
        );
      default:
        return (
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium text-slate-400 bg-slate-800/60 border border-slate-700/60">
            {standing}
          </span>
        );
    }
  };

  const columns: Column<IClientCommunityItem>[] = [
    {
      header: "COMMUNITY CLIENT NAME",
      accessorKey: "communityName",
      render: (_, row) => (
        <div className="flex flex-col py-1">
          <span className="text-xs font-bold text-white tracking-tight">
            {row.communityName}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5">
            {row.legalEntity}
          </span>
        </div>
      ),
    },
    {
      header: "SUBSCRIPTION TIER",
      accessorKey: "subscriptionTier",
      render: (tier) => getTierBadge(tier as ClientSubscriptionTier),
    },
    {
      header: "ACTIVE GUARDS",
      accessorKey: "activeGuards",
      render: (guards) => (
        <span className="text-xs text-slate-300">
          {guards as number} Guards
        </span>
      ),
    },
    {
      header: "MONTHLY BILLING (JMD)",
      accessorKey: "monthlyBillingJmd",
      render: (billing) => (
        <span className="text-xs font-bold text-white font-mono">
          {billing as string}
        </span>
      ),
    },
    {
      header: "SLA COMPLIANCE",
      accessorKey: "slaCompliance",
      render: (sla) => (
        <span className="text-xs text-slate-300 font-mono">
          {sla as string}
        </span>
      ),
    },
    {
      header: "ACCOUNT STANDING",
      accessorKey: "accountStanding",
      render: (standing) => getStandingBadge(standing as ClientAccountStanding),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          onClick={() => onViewDossier(row)}
          className="h-7 px-3 text-xs font-medium rounded-md border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 transition-colors shadow-none"
        >
          Client Dossier
        </Button>
      ),
    },
  ];

  return (
    <div className="rounded-xl border border-[#18233c] bg-[#070e1e] overflow-hidden">
      <ReusableTable
        data={clients}
        columns={columns}
        tableClassName="w-full text-left border-collapse"
        headerClassName="bg-[#0b1329] text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-[#18233c] px-4 py-3"
        rowClassName="border-b border-[#18233c]/80 hover:bg-[#0c1731]/50 transition-colors px-4 py-3"
        pagination={false}
      />
    </div>
  );
};

export default ClientsCommunitiesTable;

