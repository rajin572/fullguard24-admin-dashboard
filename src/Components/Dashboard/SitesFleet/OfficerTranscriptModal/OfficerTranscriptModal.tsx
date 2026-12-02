import React from "react";
import { UserRound, Printer, ArrowDownToLine, CircleDot } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { DUMMY_OFFICER_TRANSCRIPT } from "../mockData";
import { ITranscriptRecord } from "@/types";
import {
  SF_MODAL,
  SF_BTN_SECONDARY,
  SF_BTN_CYAN_OUTLINE,
  SF_DIVIDER,
  SF_PANEL,
  SF_PANEL_ELEVATED,
  SF_TEXT_CYAN,
  SF_TEXT_EMERALD,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";
// import { useGetOfficerTranscriptQuery } from "@/redux/features/sitesFleet/sitesFleetApi";

interface OfficerTranscriptModalProps {
  open: boolean;
  onClose: () => void;
  officerId?: string | null;
}

const OfficerTranscriptModal: React.FC<OfficerTranscriptModalProps> = ({ open, onClose /*, officerId */ }) => {
  // TODO: wire to useGetOfficerTranscriptQuery once the endpoint exists.
  /*
  const { data: apiData, isFetching } = useGetOfficerTranscriptQuery(officerId ?? "", {
    skip: !open || !officerId,
    refetchOnMountOrArgChange: true,
  });
  const transcript = apiData?.data;
  if (isFetching || !transcript) return null;
  */

  // Design-only fallback:
  const transcript: ITranscriptRecord = DUMMY_OFFICER_TRANSCRIPT;

  const handlePrint = () => window.print();

  const handleDownloadPdf = () => {
    // TODO: replace with the transcript PDF export endpoint once available.
    toast.success(`Transcript ${transcript.transcriptNumber} PDF download started`);
  };

  const summary = [
    { label: "Officer Name", value: transcript.officerName },
    { label: "Employee ID", value: transcript.employeeId },
    { label: "PSRA License", value: transcript.psraLicense },
    { label: "License Status", value: transcript.licenseStatus },
  ];

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-[calc(100%-2rem)] sm:max-w-[671px]"
      className={cn(SF_MODAL, "max-h-[92vh]")}
      headerClassName="gap-0 text-left"
      titleClassName="text-base font-normal"
      closeButtonClassName="top-7 right-7 text-slate-300 hover:text-white opacity-100 [&_svg]:size-5"
      bodyClassName="px-5 sm:px-6 py-4"
      footerClassName="px-5 sm:px-6 pb-6 pt-0"
      title={
        <div className="px-5 sm:px-6 pt-6">
          <div className={cn("flex items-start gap-3.5 pb-4 pr-8 border-b", SF_DIVIDER)}>
            <div className="w-11 h-11 mt-3.5 rounded-xl bg-[#07383d] border border-[#026166] flex items-center justify-center shrink-0">
              <UserRound className={cn("w-5 h-5", SF_TEXT_EMERALD)} />
            </div>
            <div className="min-w-0">
              <span
                className={cn(
                  "inline-block text-[11px] font-medium uppercase px-1.5 py-0.5 rounded-sm border border-[#075f73]",
                  SF_TEXT_CYAN
                )}
              >
                PSRA Transcript #{transcript.transcriptNumber}
              </span>
              <h3 className="text-lg font-semibold text-white mt-2 leading-tight">
                Official Regulatory Training Transcript
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Private Security Regulation Authority (PSRA) Certified Competency File
              </p>
            </div>
          </div>
        </div>
      }
      footer={
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[10px] text-slate-400">{transcript.complianceFooter}</span>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button type="button" onClick={handlePrint} className={cn(SF_BTN_SECONDARY, "gap-1")}>
              <Printer className="w-3 h-3" />
              Print
            </Button>
            <Button type="button" onClick={handleDownloadPdf} className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}>
              <ArrowDownToLine className="w-3 h-3" />
              Download PDF
            </Button>
            <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
              Close
            </Button>
          </div>
        </div>
      }
    >
      <div className={cn(SF_PANEL, "border-[#26354d] px-3.5 pt-4 pb-3.5")}>
        <div className={cn("grid grid-cols-2 sm:grid-cols-[1fr_0.95fr_1fr_1.2fr] gap-3 pb-3.5 border-b", SF_DIVIDER)}>
          {summary.map((s) => (
            <div key={s.label}>
              <span className="block text-[10px] text-slate-300">{s.label}</span>
              <span className="block text-xs font-bold text-white mt-1.5">{s.value}</span>
            </div>
          ))}
        </div>

        <h4 className="text-sm font-semibold text-white uppercase tracking-wide mt-4 mb-1">
          Accreditation &amp; Training Modules Completed
        </h4>

        <div className={cn("divide-y border-b", "divide-[#253249]", SF_DIVIDER)}>
          {transcript.modules.map((mod) => (
            <div key={mod._id} className="flex items-center justify-between gap-3 py-2.5">
              <span className="flex items-center gap-1.5 text-[11px] font-bold text-white">
                <CircleDot className="w-2.5 h-2.5 text-slate-300 shrink-0" />
                {mod.name}
              </span>
              <span className="font-mono text-[10px] text-slate-300 shrink-0">
                {mod.score} <span className={cn("font-bold", SF_TEXT_EMERALD)}>{mod.status}</span>
              </span>
            </div>
          ))}
        </div>

        <div className={cn(SF_PANEL_ELEVATED, "mt-3.5 px-3 py-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2")}>
          <div>
            <span className="block text-[10px] text-slate-400">Training Director Certification:</span>
            <span className="block text-[10px] font-bold text-white mt-2">{transcript.trainingDirector}</span>
          </div>
          <div className="sm:text-right">
            <span className="block text-[10px] text-slate-400">Digital Verification Hash:</span>
            <span className={cn("block font-mono text-[10px] font-bold mt-2", SF_TEXT_CYAN)}>
              {transcript.verificationHash}
            </span>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default OfficerTranscriptModal;
