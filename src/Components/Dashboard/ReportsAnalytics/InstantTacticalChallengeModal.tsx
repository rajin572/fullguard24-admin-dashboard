import React from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IOfficerVigilanceScorecard } from "@/types";

interface InstantTacticalChallengeModalProps {
  open: boolean;
  onClose: () => void;
  officer: IOfficerVigilanceScorecard | null;
}

const InstantTacticalChallengeModal: React.FC<InstantTacticalChallengeModalProps> = ({
  open,
  onClose,
  officer,
}) => {
  if (!officer) return null;

  const handleTransmit = () => {
    toast.success(
      `Silent micro-touch vigilance ping dispatched to ${officer.officerName} (${officer.handheldDevice})!`
    );
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-lg"
      className="bg-[#0b1324] border border-[#1e293b] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="px-6 pt-5 pb-3 border-b border-[#1e293b] pr-12">
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-1.5">
            VIGILANCE TELEMETRY PING
          </span>
          <h2 className="text-base font-bold text-white tracking-tight">
            Send Instant Tactical Test Challenge
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Trigger silent micro-touch prompt to handheld terminal
          </p>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Officer & Terminal Details */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Target Officer:</span>
            <span className="font-semibold text-white">
              {officer.officerName} ({officer.officerCode})
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Assigned Post:</span>
            <span className="text-slate-200">{officer.assignedPost}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Device Hardware UUID:</span>
            <span className="font-mono text-cyan-400">{officer.handheldDevice}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Current Battery:</span>
            <span className="font-mono text-emerald-400">
              {officer.battery} (Online)
            </span>
          </div>
        </div>

        {/* Warning Callout Box */}
        <div className="rounded-lg border border-cyan-900/40 bg-cyan-950/20 p-3.5 text-xs text-slate-300 leading-relaxed border-l-4 border-l-rose-500">
          This will dispatch an immediate silent vibration signal. The officer has 30 seconds to tap the capacitive sensor before Tier 1 acoustic escalation begins.
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-8 px-4 text-xs bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleTransmit}
            className="h-8 px-4 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-bold"
          >
            <Send className="w-3.5 h-3.5 mr-1.5" />
            Transmit Challenge
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default InstantTacticalChallengeModal;

