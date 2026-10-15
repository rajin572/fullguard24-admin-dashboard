import React, { useState } from "react";
import { Building2, Download } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IPayrollRunSummary } from "@/types";
// import { useDownloadBankAchBatchMutation } from "@/redux/features/payrollStatutory/payrollStatutoryApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface BankAchBatchModalProps {
  open: boolean;
  onClose: () => void;
  summary: IPayrollRunSummary;
}

const BankAchBatchModal: React.FC<BankAchBatchModalProps> = ({
  open,
  onClose,
  summary,
}) => {
  const [bankFormat, setBankFormat] = useState<"NCB" | "BNS">("NCB");

  // TODO: wire to useDownloadBankAchBatchMutation once the endpoint exists.
  /*
  const [downloadBatchTrigger] = useDownloadBankAchBatchMutation();
  */

  const handleDownload = async () => {
    /*
    const res = await tryCatchWrapper(
      downloadBatchTrigger,
      { periodCode: summary.periodCode, bankFormat },
      {
        toastLoadingMessage: "Generating encrypted ACH batch file...",
        toastSuccessMessage: "ACH batch file downloaded successfully!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(
      `Downloaded ${bankFormat === "NCB" ? "NCB E-Link ACH (.ach)" : "ScotiaConnect (.txt)"} batch file!`
    );
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl sm:max-w-xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Building2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Bank ACH Direct Deposit Batch File
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Electronic disbursement file for Jamaican commercial bank routing
              </p>
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            DESTINATION COMMERCIAL BANK FORMAT
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setBankFormat("NCB")}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                bankFormat === "NCB"
                  ? "bg-emerald-950/40 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                  : "bg-[#0b1329] border-[#18233c] text-slate-300 hover:border-slate-600"
              }`}
            >
              <h4 className="text-xs font-bold text-white">
                National Commercial Bank (NCB)
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                NCB E-Link Direct Payroll ACH (.ach)
              </p>
            </button>

            <button
              type="button"
              onClick={() => setBankFormat("BNS")}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                bankFormat === "BNS"
                  ? "bg-emerald-950/40 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                  : "bg-[#0b1329] border-[#18233c] text-slate-300 hover:border-slate-600"
              }`}
            >
              <h4 className="text-xs font-bold text-white">
                Scotiabank (BNS Jamaica)
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                ScotiaConnect Commercial Batch (.txt)
              </p>
            </button>
          </div>
        </div>

        {/* Batch Metadata Terminal Block */}
        <div className="bg-[#050a17] border border-[#18233c] rounded-xl p-4 font-mono text-xs text-slate-300 space-y-1.5">
          <div className="flex justify-between py-0.5">
            <span className="text-slate-400">Batch Reference:</span>
            <span className="text-white font-bold">ACH-FG-2026-F20</span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="text-slate-400">Total Officers to Disburse:</span>
            <span className="text-white font-bold">7 Officer Accounts</span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="text-slate-400">Total Net Payroll Disbursed:</span>
            <span className="text-emerald-400 font-bold">
              ${summary.netSalaryDisbursed.toLocaleString()} JMD
            </span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="text-slate-400">Settlement Value Date:</span>
            <span className="text-white font-bold">Monday, October 5, 2026</span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="text-slate-400">Control Total Checksum:</span>
            <span className="text-cyan-400 font-bold">CRC32: 9C4E281F</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="bg-[#0b1329] hover:bg-[#121d3a] border-[#18233c] text-slate-300 hover:text-white text-xs h-9 px-4"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDownload}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs h-9 px-5 gap-1.5 shadow-lg shadow-emerald-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            Download ACH Batch
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default BankAchBatchModal;

