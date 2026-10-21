import React from "react";
import { UserCheck, Disc3, Printer, Download } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IGuardTranscriptDetail } from "@/types";

interface OfficerTranscriptModalProps {
  open: boolean;
  onClose: () => void;
  transcript: IGuardTranscriptDetail | null;
}

const OfficerTranscriptModal: React.FC<OfficerTranscriptModalProps> = ({
  open,
  onClose,
  transcript,
}) => {
  if (!transcript) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-6">
          <div className="w-10 h-10 rounded-full bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            <UserCheck className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
          </div>

          <div>
            <div className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800 font-mono mb-1">
              {transcript.transcriptNumber}
            </div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Official Regulatory Training Transcript
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Private Security Regulation Authority (PSRA) Certified Competency File
            </p>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <span className="text-[11px] text-slate-500 font-medium">
            Official Gemini Secure Protection Limited Compliance Document
          </span>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-3 rounded-lg flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </Button>

            <Button
              type="button"
              size="sm"
              className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 shadow-sm"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              Download PDF
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-3 rounded-lg"
            >
              Close
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Officer Summary Banner */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="text-[10px] text-slate-400 font-medium">Officer Name</div>
            <div className="text-xs font-bold text-white mt-0.5">
              {transcript.officerName}
            </div>
          </div>

          <div>
            <div className="text-[10px] text-slate-400 font-medium">Employee ID</div>
            <div className="text-xs font-bold text-cyan-400 font-mono mt-0.5">
              {transcript.employeeId}
            </div>
          </div>

          <div>
            <div className="text-[10px] text-slate-400 font-medium">PSRA License</div>
            <div className="text-xs font-bold text-white font-mono mt-0.5">
              {transcript.psraLicense}
            </div>
          </div>

          <div>
            <div className="text-[10px] text-slate-400 font-medium">License Status</div>
            <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">
              {transcript.licenseStatus}
            </div>
          </div>
        </div>

        {/* Accreditation & Training Modules Completed */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 space-y-2.5">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            ACCREDITATION & TRAINING MODULES COMPLETED
          </div>

          <div className="space-y-2 divide-y divide-[#18233c]/60">
            {transcript.modules.map((mod) => (
              <div
                key={mod.id}
                className="pt-2 first:pt-0 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Disc3 className="w-3.5 h-3.5 text-cyan-400 stroke-[2]" />
                  <span className="font-semibold text-white tracking-tight">
                    {mod.name}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-slate-400 font-mono text-[11px]">
                    {mod.score}
                  </span>
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded font-mono ${
                      mod.status === "PASSED"
                        ? "bg-emerald-950/70 text-emerald-400 border border-emerald-800"
                        : "bg-cyan-950/70 text-cyan-400 border border-cyan-800"
                    }`}
                  >
                    {mod.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Director Certification & Digital Verification Hash */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div>
            <span className="text-slate-400 text-[11px]">Training Director Certification: </span>
            <span className="text-white font-semibold">{transcript.trainingDirector}</span>
          </div>

          <div>
            <span className="text-slate-400 text-[11px]">Digital Verification Hash: </span>
            <span className="text-cyan-400 font-mono font-medium">{transcript.digitalHash}</span>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default OfficerTranscriptModal;

