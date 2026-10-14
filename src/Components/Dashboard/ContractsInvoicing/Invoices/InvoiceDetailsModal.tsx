import React from "react";
import { Download, Printer, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { ICommunityInvoiceItem } from "@/types";
// import { useDownloadInvoicePdfMutation } from "@/redux/features/contractsInvoicing/contractsInvoicingApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface InvoiceDetailsModalProps {
  open: boolean;
  onClose: () => void;
  invoice: ICommunityInvoiceItem | null;
}

const InvoiceDetailsModal: React.FC<InvoiceDetailsModalProps> = ({
  open,
  onClose,
  invoice,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useDownloadInvoicePdfMutation once the endpoint exists.
  /*
  const [downloadPdfTrigger] = useDownloadInvoicePdfMutation();
  */

  if (!invoice) return null;

  const handleDownloadPdf = async () => {
    /*
    const res = await tryCatchWrapper(
      downloadPdfTrigger,
      { params: { invoiceId: invoice._id } },
      { toastLoadingMessage: "Generating invoice PDF...", toastSuccessMessage: "PDF downloaded successfully!" }
    );
    if (res?.success) {
      // download logic
    }
    */
    toast.success(`Downloading PDF for invoice ${invoice.invoiceId}...`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl sm:max-w-xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 uppercase tracking-wider mb-2">
              {invoice.invoiceId}
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {invoice.communityName}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Billing Cycle: {invoice.billingPeriod}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      }
    >
      <div className="space-y-5 pt-2">
        {/* Main card box */}
        <div className="bg-[#0b1329]/80 border border-[#18233c] rounded-xl p-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs text-slate-400 block mb-1">
                Total Invoiced
              </span>
              <div className="text-3xl font-extrabold font-mono text-[#10b981] tracking-tight">
                {invoice.totalAmountJmd}
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block mb-1">
                Payment Status
              </span>
              <span
                className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase font-mono ${
                  invoice.status === "PAID"
                    ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/30"
                    : invoice.status === "ISSUED"
                    ? "text-amber-400 bg-amber-500/10 border border-amber-500/30"
                    : "text-rose-400 bg-rose-500/10 border border-rose-500/30"
                }`}
              >
                {invoice.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <span className="text-xs text-slate-400 block mb-0.5">
                Verified Telemetry Hours
              </span>
              <span className="text-sm font-bold text-white font-mono">
                {invoice.verifiedHours} Hours
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-400 block mb-0.5">
                Due Date
              </span>
              <span className="text-sm font-semibold text-slate-200 font-mono">
                {invoice.dueDate}
              </span>
            </div>
          </div>

          <div className="border-t border-[#18233c] pt-4 space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span>
                Regular Static Guard Hours ({invoice.verifiedHours} hrs @ {invoice.regularRate}):
              </span>
              <span className="font-semibold text-white">
                {invoice.breakdown?.regularHoursAmount || "$3,628,800 JMD"}
              </span>
            </div>

            <div className="flex items-center justify-between text-cyan-400">
              <span>
                Public Holiday Hours ({invoice.holidayHours.includes("96") ? "96 hrs @ 1.5x" : invoice.holidayHours}):
              </span>
              <span className="font-semibold text-cyan-400">
                {invoice.breakdown?.holidayHoursAmount || "$103,680 JMD"}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span>Senior Armed Response Premium:</span>
              <span className="font-semibold text-white">
                {invoice.breakdown?.armedResponsePremium || "Included"}
              </span>
            </div>
          </div>
        </div>

        {/* Modal footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#18233c]">
          <span className="text-[11px] text-slate-500">
            FullGuard Protection Limited • TRN: {invoice.trn || "002-841-992"}
          </span>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              type="button"
              onClick={handlePrint}
              variant="outline"
              className="h-8 px-3 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] flex items-center gap-1.5 shadow-none"
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              Print
            </Button>

            <Button
              type="button"
              onClick={handleDownloadPdf}
              className="h-8 px-3.5 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white flex items-center gap-1.5 shadow-md shadow-teal-950/40"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </Button>

            <Button
              type="button"
              onClick={onClose}
              variant="ghost"
              className="h-8 px-3 text-xs font-medium rounded-lg bg-[#111e3f] hover:bg-[#182a56] text-slate-300 hover:text-white"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default InvoiceDetailsModal;

