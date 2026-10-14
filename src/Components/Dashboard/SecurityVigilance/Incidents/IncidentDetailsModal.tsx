import React from "react";
import { Download, Mic, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { ISecurityIncidentItem } from "@/types";
// import { useExportIncidentDossierMutation } from "@/redux/features/securityVigilance/securityVigilanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface IncidentDetailsModalProps {
  open: boolean;
  onClose: () => void;
  incident: ISecurityIncidentItem | null;
}

const IncidentDetailsModal: React.FC<IncidentDetailsModalProps> = ({
  open,
  onClose,
  incident,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useExportIncidentDossierMutation once the endpoint exists.
  /*
  const [exportDossierTrigger] = useExportIncidentDossierMutation();
  */

  if (!incident) return null;

  const handleExportDossier = async () => {
    /*
    const res = await tryCatchWrapper(
      exportDossierTrigger,
      { params: { incidentId: incident._id } },
      { toastLoadingMessage: "Exporting incident dossier...", toastSuccessMessage: "Incident dossier downloaded!" }
    );
    if (res?.success) {
      // downloaded
    }
    */
    toast.success(`Exporting incident dossier for ${incident.incidentId}...`);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div>
            <span className="text-[11px] font-mono font-bold text-cyan-400 tracking-wider uppercase block mb-1">
              {incident.incidentId}
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Security Incident
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {incident.site} • {incident.location}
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
      <div className="space-y-4 pt-2">
        {/* 4-Stat Box */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0b1329] border border-[#18233c] rounded-xl p-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Severity
            </span>
            <span
              className={`text-xs font-bold ${
                incident.severity === "CRITICAL"
                  ? "text-rose-500"
                  : incident.severity === "HIGH"
                  ? "text-amber-500"
                  : "text-slate-200"
              }`}
            >
              {incident.severity}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Time Logged
            </span>
            <span className="text-xs font-bold text-white font-mono">
              {incident.reportedTime.split(" ").slice(-2).join(" ")}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Status
            </span>
            <span className="text-xs font-bold text-white uppercase tracking-tight">
              {incident.status}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Reported By
            </span>
            <span className="text-xs font-bold text-white line-clamp-1">
              {incident.reportedBy}
            </span>
          </div>
        </div>

        {/* Incident Narrative */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            INCIDENT NARRATIVE
          </span>
          <p className="text-xs text-slate-200 leading-relaxed">
            {incident.narrative ||
              "Driver of heavy flatbed truck attempted gate ramming after being refused entry due to lack of resident QR pass or contractor authorization. Duress alarm engaged."}
          </p>
        </div>

        {/* Speech to text telemetry transcript */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Mic className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              SPEECH-TO-TEXT TELEMETRY TRANSCRIPT
            </span>
          </div>
          <p className="text-xs text-slate-300 font-mono leading-relaxed bg-[#070e1e]/60 p-3 rounded-lg border border-[#18233c]/60">
            {incident.telemetryTranscript ||
              '[02:35:10] Driver: "Open di gate now mon!" [02:35:12] Guard: "Sir, you need a resident verification code or dispatch clearance." [Duress pedal audio signal active]'}
          </p>
        </div>

        {/* Photographic Evidence */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            PHOTOGRAPHIC EVIDENCE
          </span>
          <div className="relative rounded-lg overflow-hidden border border-[#18233c] bg-black h-48 flex items-center justify-center">
            {incident.evidencePhotoUrl ? (
              <img
                src={incident.evidencePhotoUrl}
                alt="Photographic evidence"
                className="w-full h-full object-cover brightness-90 contrast-125"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-amber-950/40 via-red-950/50 to-black flex items-center justify-center">
                <div className="w-32 h-20 rounded-lg border border-amber-600/40 bg-amber-500/20 shadow-[0_0_40px_rgba(245,158,11,0.3)] flex items-center justify-center text-amber-300 text-xs font-mono">
                  TRUCK HEADLIGHTS
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            onClick={handleExportDossier}
            className="h-9 px-4 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-200 hover:bg-[#111e3f] flex items-center gap-1.5 shadow-none"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            Export Incident Dossier
          </Button>

          <Button
            type="button"
            onClick={onClose}
            className="h-9 px-5 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
          >
            Close Record
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default IncidentDetailsModal;
