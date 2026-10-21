import React from "react";
import { UserCheck, Printer, Download, Check } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IOfficerTranscript } from "@/types";

interface OfficerTranscriptModalProps {
  open: boolean;
  onClose: () => void;
  transcript: IOfficerTranscript;
}

const OfficerTranscriptModal: React.FC<OfficerTranscriptModalProps> = ({
  open,
  onClose,
  transcript,
}) => {
  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start gap-3.5 pt-4 px-5">
          <div className="w-10 h-10 rounded-lg bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 mt-1">
            <UserCheck className="w-5 h-5 text-cyan-400" />
          </div>

          <div>
            <span className="inline-block text-[10px] font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800/80 px-2 py-0.5 rounded mb-1">
              {transcript.transcriptId}
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Official Regulatory Training Transcript
            </h3>
            <p className="text-xs text-slate-400 font-normal">
              Private Security Regulation Authority (PSRA) Certified Competency
              File
            </p>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <span className="text-[11px] text-slate-400 text-center sm:text-left">
            Official Gemini Secure Protection Limited Compliance Document
          </span>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => window.print()}
              variant="outline"
              size="sm"
              className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-300 hover:text-white text-xs h-8 px-3"
            >
              <Printer className="w-3.5 h-3.5 mr-1.5" />
              Print
            </Button>

            <Button
              onClick={() => toast.info("Downloading Official Transcript PDF...")}
              size="sm"
              className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs h-8 px-3"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Download PDF
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              size="sm"
              className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-300 hover:text-white text-xs h-8 px-3"
            >
              Close
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Officer Meta 4-Col Grid */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Officer Name</span>
              <span className="font-bold text-white block">
                {transcript.officerName}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block mb-0.5">Employee ID</span>
              <span className="font-bold text-white block">
                {transcript.employeeId}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block mb-0.5">PSRA License</span>
              <span className="font-bold text-white block">
                {transcript.psraLicense}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block mb-0.5">License Status</span>
              <span className="font-bold text-emerald-400 block">
                {transcript.licenseStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Modules Section */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-2">
            Accreditation & Training Modules Completed
          </h4>

          <div className="divide-y divide-[#18233c]">
            {transcript.modules.map((mod) => (
              <div
                key={mod._id}
                className="py-2.5 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span className="text-slate-200 font-medium">{mod.name}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-slate-400">{mod.score}</span>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-1.5 py-0.5 rounded">
                    {mod.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer certification */}
          <div className="pt-3 border-t border-[#18233c] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">
                Training Director Certification:
              </span>
              <span className="text-slate-200 font-medium">
                {transcript.trainingDirector}
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-slate-400 block text-[11px]">
                Digital Verification Hash:
              </span>
              <span className="text-cyan-400 font-mono">
                {transcript.digitalVerificationHash}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default OfficerTranscriptModal;

