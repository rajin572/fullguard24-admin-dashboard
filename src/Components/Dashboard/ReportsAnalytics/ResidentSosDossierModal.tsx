import React from "react";
import { Download, Check } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IPriority1IncidentLog } from "@/types";

interface ResidentSosDossierModalProps {
  open: boolean;
  onClose: () => void;
  incident: IPriority1IncidentLog | null;
}

const ResidentSosDossierModal: React.FC<ResidentSosDossierModalProps> = ({
  open,
  onClose,
  incident,
}) => {
  if (!incident) return null;

  const handleDownload = () => {
    toast.success(`Certified PDF Dossier for ${incident.eventId} downloaded!`);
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
            {incident.eventId}
          </div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Resident SOS Incident Dossier
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {incident.siteLocation} • {incident.timestamp}
          </p>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Incident Details Card */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Response Latency:</span>
            <span className="font-mono font-bold text-cyan-400">
              {incident.responseTime} (Target: {incident.slaTarget})
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Responding Officer:</span>
            <span className="font-semibold text-white">
              {incident.assignedOfficer}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Dispatch Clearance:</span>
            <span className="text-slate-200">{incident.dispatchClearance}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">Voice Clearance Recorded:</span>
            <span className="flex items-center gap-1 font-semibold text-cyan-400">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              {incident.voiceClearanceRecorded}
            </span>
          </div>
        </div>

        {/* Notes & Chronology Card */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-2">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            INCIDENT NOTES & CHRONOLOGY
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {incident.notes}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <Button
            type="button"
            onClick={handleDownload}
            className="h-8 px-4 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-bold"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download Certified PDF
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

export default ResidentSosDossierModal;

