import React from "react";
import { Download, Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";

export type ContractsInvoicingTabKey =
  | "invoices"
  | "verified-hours"
  | "rate-cards";

interface ContractsInvoicingHeaderProps {
  activeTab: ContractsInvoicingTabKey;
  onTabChange: (tab: ContractsInvoicingTabKey) => void;
  invoiceCount?: number;
  onGenerateInvoice: () => void;
  onExportStatements: () => void;
}

const ContractsInvoicingHeader: React.FC<ContractsInvoicingHeaderProps> = ({
  activeTab,
  onTabChange,
  invoiceCount = 3,
  onGenerateInvoice,
  onExportStatements,
}) => {
  return (
    <div className="space-y-4 pb-2">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 uppercase font-mono mb-2">
            CONTRACTED REVENUE & BILLING
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Contracts & Invoicing Engine
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated billing generated from telemetry-verified guard hours, holiday rates, and supervisor premiums
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
          <Button
            type="button"
            onClick={onExportStatements}
            className="h-9 px-3.5 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-200 hover:text-white hover:bg-[#111e3f] flex items-center gap-1.5 shadow-none"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            Export Statements
          </Button>

          <Button
            type="button"
            onClick={onGenerateInvoice}
            className="h-9 px-4 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white flex items-center gap-1.5 shadow-md shadow-teal-950/40"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Generate Invoice
          </Button>
        </div>
      </div>

      {/* 3 Tabs switcher */}
      <div className="bg-[#0b1329] border border-[#18233c] p-1 rounded-xl flex items-center gap-1 self-start inline-flex">
        <button
          type="button"
          onClick={() => onTabChange("invoices")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "invoices"
            ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-md shadow-cyan-950/40"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Community Invoices ({invoiceCount})
        </button>

        <button
          type="button"
          onClick={() => onTabChange("verified-hours")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "verified-hours"
            ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-md shadow-cyan-950/40"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Verified Guard Hours
        </button>

        <button
          type="button"
          onClick={() => onTabChange("rate-cards")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "rate-cards"
            ? "bg-[#00b4d8] text-[#070e1e] font-bold shadow-md shadow-cyan-950/40"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Master Rate Cards (JMD)
        </button>
      </div>
    </div>
  );
};

export default ContractsInvoicingHeader;

