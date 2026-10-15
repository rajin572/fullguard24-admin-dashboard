import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Cog } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { IPayrollRunSummary } from "@/types";
// import { useApprovePayrollRunMutation } from "@/redux/features/payrollStatutory/payrollStatutoryApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PayrollRunsTabProps {
  summary: IPayrollRunSummary;
  onInspectRules: () => void;
}

const PayrollRunsTab: React.FC<PayrollRunsTabProps> = ({
  summary,
  onInspectRules,
}) => {
  const [runStatus, setRunStatus] = useState(summary.runStatus);

  // TODO: wire to useApprovePayrollRunMutation once the endpoint exists.
  /*
  const [approveRunTrigger] = useApprovePayrollRunMutation();
  */

  const handleApproveRun = async () => {
    /*
    const res = await tryCatchWrapper(
      approveRunTrigger,
      { periodCode: summary.periodCode, status: runStatus },
      {
        toastLoadingMessage: "Certifying and approving payroll run...",
        toastSuccessMessage: "Fortnight 20 certified & approved by Director!",
      }
    );
    */
    toast.success("Fortnight 20 certified & approved by Director!");
  };

  return (
    <div className="bg-[#070e1e] border border-[#18233c] rounded-2xl p-6 space-y-6">
      {/* Top Header Row with Status Dropdown and Approve button */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#18233c]/80">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider bg-cyan-950/70 border border-cyan-800/80 text-cyan-400">
              {summary.periodCode}
            </span>
            <span className="text-xs text-slate-400">
              Disbursement: {summary.disbursementDate}
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {summary.periodLabel}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {summary.fleetScopeLabel}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Run Status:</span>
            <ReuseFilterSelect
              options={[
                { value: "1. Draft Pending Hours", label: "1. Draft Pending Hours" },
                { value: "2. Calculated & Verified", label: "2. Calculated & Verified" },
                { value: "3. Pending Director Review", label: "3. Pending Director Review" },
                { value: "4. Approved (Director Certified)", label: "4. Approved (Director Certified)" },
              ]}
              value={runStatus}
              onChange={setRunStatus}
              triggerClassName="!h-9 !bg-[#050a17] !border-[#18233c] text-xs !text-slate-200"
              contentClassName="!bg-[#0b1426] !border-[#18233c] !text-slate-200"
            />
          </div>

          <Button
            type="button"
            onClick={handleApproveRun}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs h-9 px-4 gap-1.5 shadow-lg shadow-emerald-500/20"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Approve Run
          </Button>
        </div>
      </div>

      {/* 5 KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* Card 1: Gross Wages & Earnings */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium">Gross Wages & Earnings</span>
            <Cog className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight">
            ${summary.grossWagesAndEarnings.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Includes OT & Allowances</p>
        </div>

        {/* Card 2: Employee Deductions */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium">Employee Deductions</span>
            <Cog className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight">
            -${Math.abs(summary.employeeDeductions).toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">PAYE, NIS, NHT, Ed Tax</p>
        </div>

        {/* Card 3: Net Salary Disbursed */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium">Net Salary Disbursed</span>
            <Cog className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 tracking-tight">
            ${summary.netSalaryDisbursed.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">ACH Direct Deposits</p>
        </div>

        {/* Card 4: Employer Contributions */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium">Employer Contributions</span>
            <Cog className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400 tracking-tight">
            +${summary.employerContributions.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">NIS, NHT, Ed Tax, HEART</p>
        </div>

        {/* Card 5: Total Employer Cost */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-medium">Total Employer Cost</span>
            <Cog className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <div className="text-2xl font-black font-mono text-white tracking-tight">
            ${summary.totalEmployerCost.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Gross + Employer Levy</p>
        </div>
      </div>

      {/* Bottom Legal Rule Engine Active Banner */}
      <div className="bg-[#050a17] border border-[#18233c] rounded-xl px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-slate-300">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>
            <strong className="text-white">Legal Rule Engine Active:</strong> Personal allowance
            threshold applies at JMD ${summary.personalAllowanceThreshold.toLocaleString()}/fortnight.
            Employer statutory burden is tracked separately.
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onInspectRules}
          className="bg-[#0b1329] hover:bg-[#121d3a] border-[#18233c] text-cyan-400 hover:text-cyan-300 text-xs h-8 px-3.5 gap-1.5 shrink-0"
        >
          Inspect Rules
          <ArrowRight className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
};

export default PayrollRunsTab;

