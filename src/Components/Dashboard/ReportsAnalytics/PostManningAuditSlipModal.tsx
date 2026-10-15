import React from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IPostManningReconciliation } from "@/types";

interface PostManningAuditSlipModalProps {
  open: boolean;
  onClose: () => void;
  auditItem: IPostManningReconciliation | null;
}

const PostManningAuditSlipModal: React.FC<PostManningAuditSlipModalProps> = ({
  open,
  onClose,
  auditItem,
}) => {
  if (!auditItem) return null;

  const handleDownload = () => {
    toast.success(
      `Post Manning Audit Slip for ${auditItem.postCode} (${auditItem.siteCommunity}) downloaded!`
    );
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl"
      className="bg-[#0b1324] border border-[#1e293b] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="px-6 pt-5 pb-3 border-b border-[#1e293b] pr-12">
          <div className="text-xs font-mono font-semibold text-cyan-400 mb-1">
            {auditItem.postCode}
          </div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Post Manning Hours Audit Slip
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {auditItem.postIdentifier} • {auditItem.siteCommunity}
          </p>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Hours & Biometric Audit Details */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-2.5 text-xs font-sans">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Scheduled Quota Hours:</span>
            <span className="font-mono font-semibold text-white">
              {auditItem.scheduledHours}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Biometric Handheld Check-ins:</span>
            <span className="font-mono font-semibold text-white">
              {auditItem.verifiedScanned}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">NFC Perimeter Tours Scanned:</span>
            <span className="font-mono font-semibold text-white">
              {auditItem.verifiedScanned}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Verified Reconciliation Variance:</span>
            <span className="font-mono font-bold text-emerald-400">
              {auditItem.variance} (0.00% Error)
            </span>
          </div>

          <div className="pt-2.5 mt-2.5 border-t border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Gross Contract Billing:</span>
              <span className="font-mono font-bold text-white">
                {auditItem.grossJmd} JMD
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">Statutory Tax Withholding:</span>
              <span className="font-mono font-bold text-rose-400">
                {auditItem.taxDeduction}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">Cryptographic Ledger Seal:</span>
              <span className="font-mono text-cyan-400 text-[11px]">
                {auditItem.cryptographicHash}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <Button
            type="button"
            onClick={handleDownload}
            className="h-8 px-4 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-bold"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download Audit Voucher
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-8 px-4 text-xs bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            Close
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default PostManningAuditSlipModal;

