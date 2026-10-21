import React from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { ICommunitySlaMatrixItem } from "@/types";

interface SlaComplianceCertificateModalProps {
  open: boolean;
  onClose: () => void;
  community: ICommunitySlaMatrixItem | null;
}

const SlaComplianceCertificateModal: React.FC<SlaComplianceCertificateModalProps> = ({
  open,
  onClose,
  community,
}) => {
  if (!community) return null;

  const handleDownload = () => {
    toast.success(
      `Executive SLA Attestation Certificate for ${community.communityName} downloaded!`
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
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-1.5">
            CERTIFIED BOARD ATTESTATION
          </span>
          <h2 className="text-base font-bold text-white tracking-tight">
            SLA Compliance Certificate
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {community.communityName} • {community.serviceTier} Tier
          </p>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Metric Details */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Achieved Service Level Agreement:</span>
            <span className="font-mono font-bold text-cyan-400">
              {community.achievedSla} (Target: {community.slaGuarantee})
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Contract Manning Delivered:</span>
            <span className="font-semibold text-white">
              {community.guardManning} (100%)
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Average Emergency Response:</span>
            <span className="font-mono text-slate-200">
              {community.emergencyLatency}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Average Visitor QR Clearance:</span>
            <span className="font-mono text-slate-200">
              {community.visitorQrClearance}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Resident Approval Rating:</span>
            <span className="font-mono font-bold text-amber-400">
              {community.residentCsat} Positive
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Contract Guarantee Penalties:</span>
            <span className="font-mono font-bold text-emerald-400">
              {community.penaltiesFormatted}
            </span>
          </div>
        </div>

        {/* Legal Regulatory Attestation Note */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 text-xs text-slate-400 leading-relaxed font-sans">
          Certified by Gemini Secure Protection Ltd Operations Directorate in accordance with Private Security Regulation Authority (PSRA) standards.
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <Button
            type="button"
            onClick={handleDownload}
            className="h-8 px-4 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download Executive Attestation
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

export default SlaComplianceCertificateModal;

