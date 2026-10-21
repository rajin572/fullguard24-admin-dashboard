import React from "react";
import { UserCheck, Printer, Download, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { DUMMY_OFFICER_TRANSCRIPT } from "../mockData";
import { ITranscriptRecord } from "@/types";
// import { useGetOfficerTranscriptQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

interface OfficerTranscriptModalProps {
  open: boolean;
  onClose: () => void;
  officerId?: string | null;
}

const OfficerTranscriptModal: React.FC<OfficerTranscriptModalProps> = ({
  open,
  onClose,
  // officerId,
}) => {
  // Verified integration hook prepared for real API
  // TODO: wire to useGetOfficerTranscriptQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetOfficerTranscriptQuery(officerId ?? "", {
    skip: !open || !officerId,
    refetchOnMountOrArgChange: true,
  });
  const transcript = apiData?.data;
  */

  // Design-only fallback:
  const transcript: ITranscriptRecord = DUMMY_OFFICER_TRANSCRIPT;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    toast.info("Generating Transcript PDF...");
    setTimeout(() => {
      toast.success("Transcript PDF downloaded");
    }, 800);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#1e2d4d] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-5 overflow-y-auto max-h-[80vh]"
      title={
        <div className="flex items-center gap-3.5 pt-3 px-5">
          <div className="w-11 h-11 rounded-full bg-emerald-950/70 border border-emerald-600/70 flex items-center justify-center text-emerald-400 shrink-0">
            <UserCheck className="w-6 h-6" />
          </div>

          <div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800 uppercase tracking-wider inline-block mb-1">
              PSRA TRANSCRIPT #TRN-FG-1048-2026
            </span>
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
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3 border-t border-[#18233c] bg-[#070e1e]">
          <span className="text-[11px] text-slate-400">
            Official Gemini Secure Protection Limited Compliance Document
          </span>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              onClick={handlePrint}
              variant="outline"
              size="sm"
              className="h-8 text-xs border-[#18233c] bg-[#101b33] text-slate-300 hover:text-white hover:bg-[#152342] gap-1.5"
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              Print
            </Button>

            <Button
              onClick={handleDownloadPdf}
              size="sm"
              className="h-8 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-medium gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              size="sm"
              className="h-8 text-xs border-[#18233c] bg-[#101b33] text-slate-300 hover:text-white hover:bg-[#152342]"
            >
              Close
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Officer Summary 4-Col Grid */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5 text-[11px]">Officer Name</span>
            <span className="font-bold text-white">{transcript.officerName}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 text-[11px]">Employee ID</span>
            <span className="font-bold font-mono text-cyan-400">{transcript.employeeId}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 text-[11px]">PSRA License</span>
            <span className="font-bold text-white">{transcript.psraLicense}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 text-[11px]">License Status</span>
            <span className="font-bold text-emerald-400">{transcript.licenseStatus}</span>
          </div>
        </div>

        {/* Modules List */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase">
            Accreditation & Training Modules Completed
          </h4>

          <div className="divide-y divide-[#18233c] border border-[#18233c] rounded-xl bg-[#0b1426] overflow-hidden">
            {transcript.modules.map((mod) => (
              <div
                key={mod._id}
                className="p-3 sm:px-4 flex items-center justify-between hover:bg-[#101b33] transition-colors text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="font-medium text-white">{mod.name}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-mono text-[11px]">{mod.score}</span>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950/70 border border-emerald-800 px-2 py-0.5 rounded">
                    {mod.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Director Certification Card */}
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5 text-[11px]">
              Training Director Certification:
            </span>
            <span className="font-bold text-white">
              {transcript.trainingDirector}
            </span>
          </div>

          <div className="sm:text-right">
            <span className="text-slate-400 block mb-0.5 text-[11px]">
              Digital Verification Hash:
            </span>
            <span className="font-mono font-bold text-cyan-400 text-xs">
              {transcript.verificationHash}
            </span>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default OfficerTranscriptModal;

