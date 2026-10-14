import React from "react";
import { Download, FileCheck2, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IClientCommunityItem } from "@/types";

interface SlaAgreementModalProps {
  open: boolean;
  onClose: () => void;
  client: IClientCommunityItem | null;
}

const SlaAgreementModal: React.FC<SlaAgreementModalProps> = ({
  open,
  onClose,
  client,
}) => {
  if (!client) return null;

  const handleDownload = () => {
    toast.success(`Downloading official SLA Agreement PDF for ${client.communityName}...`);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-indigo-500/40 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
              <FileCheck2 className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Service Level Agreement (SLA) Covenants
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {client.communityName} • Contract #FG24-{client._id.toUpperCase()}
              </p>
            </div>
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
      <div className="space-y-4 pt-2">
        {/* Key Covenants 4-box */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0b1329] border border-[#18233c] rounded-xl p-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Target SLA
            </span>
            <span className="text-sm font-bold text-cyan-400 font-mono">
              {client.slaCompliance}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Gate Coverage
            </span>
            <span className="text-sm font-bold text-white font-mono">
              100% (24/7)
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Armed SOS SLA
            </span>
            <span className="text-sm font-bold text-emerald-400 font-mono">
              &lt; 90s Dispatch
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Guards Deployed
            </span>
            <span className="text-sm font-bold text-white font-mono">
              {client.activeGuards} Dedicated
            </span>
          </div>
        </div>

        {/* Contract Clauses */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 space-y-3.5 text-xs text-slate-300">
          <div>
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              1. 24/7 Gatehouse Access & Digital Clearance Covenants
            </h4>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              FullGuard 24 commits to continuous bi-directional vehicular and pedestrian verification utilizing QR FastGate and ANPR camera telemetry. Gate turnaround SLA is guaranteed below 120 seconds per non-resident vehicle.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              2. Anti-Sleep Vigilance & Guard Verification
            </h4>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Guards on duty are subject to randomized micro-challenges every 20-60 minutes via personal tactical mobile terminals. Failure to acknowledge within 30 seconds triggers automated supervisor callout and disciplinary logging.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              3. Regulatory Compliance & Private Security Regulation Authority (PSRA)
            </h4>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              All security personnel deployed to {client.communityName} hold valid PSRA individual licenses and have passed comprehensive background investigations with the Jamaica Constabulary Force (JCF).
            </p>
          </div>
        </div>

        {/* Digital Signature & Execution Box */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 flex items-center justify-between text-xs text-slate-400">
          <div>
            <span className="text-slate-300 font-semibold block">
              Executed with: {client.legalEntity}
            </span>
            <span className="text-[11px] text-emerald-400">
              Active Agreement • Cryptographically Verified Stamp
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            {client.contractStartDate || "2025-01-01"} - {client.contractEndDate || "2027-12-31"}
          </span>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            onClick={handleDownload}
            className="h-9 px-4 text-xs font-semibold rounded-lg bg-[#6366f1] hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow-md shadow-indigo-950/40"
          >
            <Download className="w-3.5 h-3.5" />
            Download SLA Contract PDF
          </Button>

          <Button
            type="button"
            onClick={onClose}
            className="h-9 px-5 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
          >
            Close
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default SlaAgreementModal;

