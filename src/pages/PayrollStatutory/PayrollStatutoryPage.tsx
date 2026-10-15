import { useState } from "react";
import { RefreshCw, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import PayrollRunsTab from "@/Components/Dashboard/PayrollStatutory/PayrollRunsTab";
import EmployeePayrollLedgerTab from "@/Components/Dashboard/PayrollStatutory/EmployeePayrollLedgerTab";
import LeavePayrollIntegrationTab from "@/Components/Dashboard/PayrollStatutory/LeavePayrollIntegrationTab";
import TajSo01RemittanceTab from "@/Components/Dashboard/PayrollStatutory/TajSo01RemittanceTab";
import TaxEngineRulesTab from "@/Components/Dashboard/PayrollStatutory/TaxEngineRulesTab";
import BankAchBatchModal from "@/Components/Dashboard/PayrollStatutory/BankAchBatchModal";
import OfficialStatutoryPayslipModal from "@/Components/Dashboard/PayrollStatutory/OfficialStatutoryPayslipModal";
import AdjustHoursModal from "@/Components/Dashboard/PayrollStatutory/AdjustHoursModal";
import AmendStatutoryThresholdsModal from "@/Components/Dashboard/PayrollStatutory/AmendStatutoryThresholdsModal";
import {
  DUMMY_PAYROLL_SUMMARY,
  DUMMY_EMPLOYEE_PAYSLIPS,
  DUMMY_PAYSLIP_JEROME,
} from "@/Components/Dashboard/PayrollStatutory/mockData";
import { IPayrollLedgerItem, IEmployeePayslip } from "@/types";

// Real API Integration stubs (ready to be uncommented):
// import {
//   useGetPayrollRunSummaryQuery,
//   useRecalculatePayrollMutation,
// } from "@/redux/features/payrollStatutory/payrollStatutoryApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

type TabKey = "runs" | "ledger" | "leave" | "taj" | "rules";

const PayrollStatutoryPage = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("runs");
  const [isRecalculating, setIsRecalculating] = useState(false);

  // Modals state
  const [bankAchModalOpen, setBankAchModalOpen] = useState(false);
  const [payslipModalOpen, setPayslipModalOpen] = useState(false);
  const [selectedPayslip, setSelectedPayslip] = useState<IEmployeePayslip>(DUMMY_PAYSLIP_JEROME);
  const [adjustHoursModalOpen, setAdjustHoursModalOpen] = useState(false);
  const [selectedLedgerItem, setSelectedLedgerItem] = useState<IPayrollLedgerItem | null>(null);
  const [amendRulesModalOpen, setAmendRulesModalOpen] = useState(false);

  // Real API hooks (commented out until endpoint is live)
  // const { data: summaryData } = useGetPayrollRunSummaryQuery({ periodCode: "2026-F20" });
  // const [recalculateTrigger] = useRecalculatePayrollMutation();
  // TODO: wire to useGetPayrollRunSummaryQuery and useRecalculatePayrollMutation once the endpoint exists.
  const summary = DUMMY_PAYROLL_SUMMARY;

  const handleRecalculate = async () => {
    setIsRecalculating(true);
    // Real API integration stub:
    /*
    const res = await tryCatchWrapper(
      recalculateTrigger,
      { periodCode: "2026-F20" },
      {
        toastLoadingMessage: "Recalculating payroll against 2026 statutory rules...",
        toastSuccessMessage: "Fortnight 20 recalculated against Jamaican 2026 statutory parameters!",
      }
    );
    */
    setTimeout(() => {
      setIsRecalculating(false);
      toast.success("Fortnight 20 recalculated against Jamaican 2026 statutory parameters!");
    }, 600);
  };

  const handleOpenPayslip = (employeeId: string) => {
    const found = DUMMY_EMPLOYEE_PAYSLIPS[employeeId] || DUMMY_PAYSLIP_JEROME;
    setSelectedPayslip(found);
    setPayslipModalOpen(true);
  };

  const handleOpenAdjustHours = (employee: IPayrollLedgerItem) => {
    setSelectedLedgerItem(employee);
    setAdjustHoursModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              JAMAICAN EMPLOYMENT & STATUTORY TAX COMPLIANCE
            </span>
            <span className="text-xs text-slate-400">
              Tax Year 2026 • Holidays with Pay Act
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Community & Guard Fleet Payroll Engine
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Compliant with Jamaican PAYE, NIS, NHT, Education Tax, HEART/NTA, and statutory leave accruals
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={handleRecalculate}
            disabled={isRecalculating}
            className="h-9 px-3.5 text-xs bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 mr-1.5 ${isRecalculating ? "animate-spin text-cyan-400" : ""}`}
            />
            Recalculate
          </Button>
          <Button
            type="button"
            onClick={() => setBankAchModalOpen(true)}
            className="h-9 px-3.5 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-950/40"
          >
            <CreditCard className="w-3.5 h-3.5 mr-1.5" />
            Bank ACH Batch
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-slate-800/60">
        <button
          type="button"
          onClick={() => setActiveTab("runs")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "runs"
              ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Payroll Runs & Fortnight 20
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("ledger")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "ledger"
              ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Employee Payroll Ledger (7)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("leave")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "leave"
              ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Leave → Payroll Integration
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("taj")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "taj"
              ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          TAJ SO01 Monthly Remittance
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("rules")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "rules"
              ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Tax Engine & Rules Configuration
        </button>
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === "runs" && (
          <PayrollRunsTab
            summary={summary}
            onInspectRules={() => setActiveTab("rules")}
          />
        )}
        {activeTab === "ledger" && (
          <EmployeePayrollLedgerTab
            onOpenPayslip={handleOpenPayslip}
            onOpenAdjustHours={handleOpenAdjustHours}
          />
        )}
        {activeTab === "leave" && <LeavePayrollIntegrationTab />}
        {activeTab === "taj" && <TajSo01RemittanceTab />}
        {activeTab === "rules" && (
          <TaxEngineRulesTab onOpenAmendModal={() => setAmendRulesModalOpen(true)} />
        )}
      </div>

      {/* Modals */}
      <BankAchBatchModal
        open={bankAchModalOpen}
        onClose={() => setBankAchModalOpen(false)}
        summary={summary}
      />

      <OfficialStatutoryPayslipModal
        open={payslipModalOpen}
        onClose={() => setPayslipModalOpen(false)}
        payslip={selectedPayslip}
      />

      <AdjustHoursModal
        open={adjustHoursModalOpen}
        onClose={() => {
          setAdjustHoursModalOpen(false);
          setSelectedLedgerItem(null);
        }}
        employee={selectedLedgerItem}
      />

      <AmendStatutoryThresholdsModal
        open={amendRulesModalOpen}
        onClose={() => setAmendRulesModalOpen(false)}
      />
    </div>
  );
};

export default PayrollStatutoryPage;

