import { useState } from "react";
import { Plus, Download, Target } from "lucide-react";
import { Button } from "@/Components/ui/button";
import OperatingCostDistribution from "@/Components/Dashboard/OperatorFinance/OperatingCostDistribution";
import SiteMarginBreakdown from "@/Components/Dashboard/OperatorFinance/SiteMarginBreakdown";
import RecordOperatingExpenseModal from "@/Components/Dashboard/OperatorFinance/RecordOperatingExpenseModal";
import ExportFinancialStatementsModal from "@/Components/Dashboard/OperatorFinance/ExportFinancialStatementsModal";
import {
  DUMMY_OPERATOR_KPIS,
  DUMMY_OPERATING_COSTS,
  DUMMY_SITE_MARGINS,
} from "@/Components/Dashboard/OperatorFinance/mockData";

// Real API integration hooks (commented out until endpoint is live):
// import {
//   useGetOperatorFinanceOverviewQuery,
// } from "@/redux/features/operatorFinance/operatorFinanceApi";

const OperatorFinancePage = () => {
  const [recordExpenseOpen, setRecordExpenseOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // TODO: wire to useGetOperatorFinanceOverviewQuery once the endpoint exists.
  /*
  const { data, isFetching } = useGetOperatorFinanceOverviewQuery();
  const kpis = data?.data?.kpis || DUMMY_OPERATOR_KPIS;
  const costs = data?.data?.operatingCosts || DUMMY_OPERATING_COSTS;
  const siteMargins = data?.data?.siteMargins || DUMMY_SITE_MARGINS;
  */
  const kpis = DUMMY_OPERATOR_KPIS;
  const costs = DUMMY_OPERATING_COSTS;
  const siteMargins = DUMMY_SITE_MARGINS;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              GEMINI SECURE PROTECTION LIMITED — CORPORATE FINANCE
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Operator P&L & Financial Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Corporate earnings, site margins, guard labor spend, fleet expense, and bank reconciliation
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
          <Button
            type="button"
            onClick={() => setRecordExpenseOpen(true)}
            className="h-9 px-3.5 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-950/40"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Record Expense
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setExportModalOpen(true)}
            className="h-9 px-3.5 text-xs bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export Financials
          </Button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Revenue */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Monthly Contract Revenue</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.monthlyRevenue}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.revenueComparison}
          </div>
        </div>

        {/* Card 2: Expenses */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Operating Expenses</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.operatingExpenses}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {kpis.expensesSubtext}
          </div>
        </div>

        {/* Card 3: Net Operating Margin */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Net Operating Margin</span>
            <Target className="w-4 h-4 text-emerald-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-2">
            {kpis.netOperatingMargin}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.netMarginPercentage}
          </div>
        </div>

        {/* Card 4: Cash in Bank */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Cash in Bank (NCB/BNS)</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400 mt-2">
            {kpis.cashInBank}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {kpis.cashSubtext}
          </div>
        </div>
      </div>

      {/* 2-Column Dashboard Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OperatingCostDistribution items={costs} />
        <SiteMarginBreakdown items={siteMargins} />
      </div>

      {/* Modals */}
      <RecordOperatingExpenseModal
        open={recordExpenseOpen}
        onClose={() => setRecordExpenseOpen(false)}
      />

      <ExportFinancialStatementsModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </div>
  );
};

export default OperatorFinancePage;

