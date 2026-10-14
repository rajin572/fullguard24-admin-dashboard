import React from "react";
import { Download, CheckCircle, Clock, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IPatrolTourItem } from "@/types";
// import { useExportPatrolPdfMutation } from "@/redux/features/securityVigilance/securityVigilanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PatrolTourDetailsModalProps {
  open: boolean;
  onClose: () => void;
  tour: IPatrolTourItem | null;
}

const PatrolTourDetailsModal: React.FC<PatrolTourDetailsModalProps> = ({
  open,
  onClose,
  tour,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useExportPatrolPdfMutation once the endpoint exists.
  /*
  const [exportPatrolPdfTrigger] = useExportPatrolPdfMutation();
  */

  if (!tour) return null;

  const handleExportPdf = async () => {
    /*
    const res = await tryCatchWrapper(
      exportPatrolPdfTrigger,
      { params: { tourId: tour._id } },
      { toastLoadingMessage: "Generating patrol PDF dossier...", toastSuccessMessage: "Patrol PDF downloaded!" }
    );
    if (res?.success) {
      // downloaded
    }
    */
    toast.success(`Exporting patrol route report for ${tour.tourCode}...`);
  };

  const isInProgress = tour.status === "IN PROGRESS";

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
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold text-cyan-400">
                {tour.tourCode}
              </span>
              <span
                className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${isInProgress
                  ? "text-teal-400 bg-teal-500/10 border border-teal-500/30"
                  : "text-rose-400 bg-rose-500/10 border border-rose-500/30"
                  }`}
              >
                {tour.status}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {tour.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {tour.site} • Assigned Guard: {tour.assignedGuard}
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
        {/* Completion Progress Card */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-slate-300 font-medium">Checkpoint Completion</span>
            <span className="text-cyan-400 font-bold font-mono">
              {tour.checkpointsScanned} of {tour.totalCheckpoints} Verified ({tour.completionPercentage}%)
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-[#070e1e] border border-[#18233c] h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-cyan-500 h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(6,182,212,0.6)]"
              style={{ width: `${tour.completionPercentage}%` }}
            />
          </div>

          {/* Stats below progress */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mt-3 pt-2 border-t border-[#18233c]/60">
            <div>
              <span>Start Time: </span>
              <span className="text-white font-bold">{tour.startTime}</span>
            </div>
            <div>
              <span>Expected: </span>
              <span className="text-cyan-400 font-bold">{tour.expectedTime}</span>
            </div>
            <div>
              <span>Missed: </span>
              <span className="text-white font-bold">{tour.missedCheckpoints}</span>
            </div>
          </div>
        </div>

        {/* NFC Checkpoints Telemetry List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              NFC CHECKPOINT ROUTE TELEMETRY
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Encrypted NFC UID + GPS Tagged
            </span>
          </div>

          <div className="space-y-2">
            {tour.checkpoints.map((cp) => {
              const isCompleted = cp.status === "COMPLETED";
              return (
                <div
                  key={cp._id}
                  className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isCompleted
                        ? "bg-teal-500/10 text-teal-400 border border-teal-500/30"
                        : "bg-slate-800/40 text-slate-400 border border-slate-700/60"
                        }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">
                        {cp.code}
                      </h4>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {cp.nodeId}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-xs font-mono font-medium ${isCompleted ? "text-emerald-400" : "text-slate-400"
                      }`}
                  >
                    {cp.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            onClick={handleExportPdf}
            className="h-9 px-4 text-xs font-medium rounded-lg border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 flex items-center gap-1.5 shadow-none"
          >
            <Download className="w-3.5 h-3.5" />
            Export Patrol PDF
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

export default PatrolTourDetailsModal;

