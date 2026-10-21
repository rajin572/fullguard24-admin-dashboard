import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Download, Check, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  generateExecutiveDossierSchema,
  GenerateExecutiveDossierFormValues,
} from "@/schemas/reportsAnalytics.schema";
// import { useGenerateExecutiveDossierMutation } from "@/redux/features/reportsAnalytics/reportsAnalyticsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ExecutiveDossierGeneratorModalProps {
  open: boolean;
  onClose: () => void;
}

const ExecutiveDossierGeneratorModal: React.FC<ExecutiveDossierGeneratorModalProps> = ({
  open,
  onClose,
}) => {
  const form = useForm<GenerateExecutiveDossierFormValues>({
    resolver: zodResolver(generateExecutiveDossierSchema),
    defaultValues: {
      reportingPeriod: "September 2026 (Monthly)",
      targetScope: "All Managed Sites (Fleet-Wide)",
      exportFormat: "PDF",
      includeAiSummary: true,
      includeNfcPatrols: true,
      includeVigilance: true,
      includeGuardHours: true,
    },
  });

  const exportFormat = form.watch("exportFormat");
  const includeAiSummary = form.watch("includeAiSummary");
  const includeNfcPatrols = form.watch("includeNfcPatrols");
  const includeVigilance = form.watch("includeVigilance");
  const includeGuardHours = form.watch("includeGuardHours");

  // TODO: wire to useGenerateExecutiveDossierMutation once the endpoint exists.
  /*
  const [generateDossierTrigger] = useGenerateExecutiveDossierMutation();
  */

  const handleDownload = async (values: GenerateExecutiveDossierFormValues) => {
    // Real API integration stub:
    /*
    const res = await tryCatchWrapper(
      generateDossierTrigger,
      {
        body: values,
      },
      {
        toastLoadingMessage: "Compiling executive operational intelligence dossier...",
        toastSuccessMessage: "Executive dossier generated & downloaded successfully!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(`Executive Intelligence Dossier (${values.exportFormat}) generated & downloaded!`);
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl"
      className="bg-[#0b1324] border border-[#1e293b] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3 px-6 pt-5 pb-3 border-b border-[#1e293b] pr-12">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <FileText className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Gemini Secure Executive Intelligence Dossier Generator
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive board-level operational, compliance, and telemetry audit
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<GenerateExecutiveDossierFormValues>
        form={form}
        onSubmit={handleDownload}
        className="space-y-4 pt-1"
      >
        {/* Top Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 font-medium">Reporting Period</label>
            <FormSelect
              control={form.control}
              name="reportingPeriod"
              placeholder="Period"
              triggerClassName="!w-full !bg-slate-900 !border-slate-700 !text-white text-xs !py-1.5 !h-8 rounded-lg"
            >
              <SelectItem value="September 2026 (Monthly)">September 2026 (Monthly)</SelectItem>
              <SelectItem value="August 2026 (Monthly)">August 2026 (Monthly)</SelectItem>
              <SelectItem value="Q3 2026 (Quarterly)">Q3 2026 (Quarterly)</SelectItem>
            </FormSelect>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 font-medium">Target Community Scope</label>
            <FormSelect
              control={form.control}
              name="targetScope"
              placeholder="Scope"
              triggerClassName="!w-full !bg-slate-900 !border-slate-700 !text-white text-xs !py-1.5 !h-8 rounded-lg"
            >
              <SelectItem value="All Managed Sites (Fleet-Wide)">
                All Managed Sites (Fleet-Wide)
              </SelectItem>
              <SelectItem value="Phoenix Park Village 1 Only">
                Phoenix Park Village 1 Only
              </SelectItem>
              <SelectItem value="Drax Hall Country Club Only">
                Drax Hall Country Club Only
              </SelectItem>
              <SelectItem value="Richmond Estate Only">
                Richmond Estate Only
              </SelectItem>
            </FormSelect>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 font-medium">Export Format</label>
            <div className="grid grid-cols-3 gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-700">
              {(["PDF", "EXCEL", "CSV"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => form.setValue("exportFormat", fmt)}
                  className={`py-1 text-[11px] font-bold rounded transition-colors ${
                    exportFormat === fmt
                      ? "bg-cyan-500 text-slate-950 font-black shadow"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modules Checkboxes */}
        <div className="space-y-2 pt-1">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            INCLUDED TELEMETRY & AUDIT MODULES
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <button
              type="button"
              onClick={() => form.setValue("includeAiSummary", !includeAiSummary)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeAiSummary ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeAiSummary && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[11px] text-slate-200">AI Summary Insights</span>
            </button>

            <button
              type="button"
              onClick={() => form.setValue("includeNfcPatrols", !includeNfcPatrols)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeNfcPatrols ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeNfcPatrols && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[11px] text-slate-200">NFC Patrol Tours</span>
            </button>

            <button
              type="button"
              onClick={() => form.setValue("includeVigilance", !includeVigilance)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeVigilance ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeVigilance && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[11px] text-slate-200">Vigilance Challenges</span>
            </button>

            <button
              type="button"
              onClick={() => form.setValue("includeGuardHours", !includeGuardHours)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeGuardHours ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeGuardHours && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[11px] text-slate-200">Guard Hours Audit</span>
            </button>
          </div>
        </div>

        {/* Live Preview Box */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-[11px]">
              <ShieldAlert className="w-3.5 h-3.5" />
              PREVIEW: Gemini Secure Operational Intelligence Dossier
            </div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
              • CLASSIFIED CONFIDENTIAL
            </span>
          </div>

          <div className="font-mono text-[11px] text-slate-400 leading-relaxed space-y-1">
            <p>REPORTING WINDOW: September 2026 (Monthly)</p>
            <p>JURISDICTION / SCOPE: Gemini Secure Protection Ltd • St. Catherine & Kingston Commands</p>
            <p>EMERGENCY SOS RESPONSE TIME: 1m 48s average (14.2% faster than contract SLA requirement)</p>
            <p>VIGILANCE PASS RATE: 98.3% across 118 challenges with 0 disciplinary infractions</p>
            <p>NFC PATROL ADHERENCE: 840 scheduled night rounds verified (98.6% completion)</p>
            <p>AUDITED HOURS: 12,960 hours cross-referenced with Jamaican statutory NIS/PAYE filings</p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <span className="text-[11px] text-slate-500 font-mono">
            Format: {exportFormat} • Digital cryptographic signature included
          </span>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-8 px-4 text-xs bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-8 px-4 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-bold shadow-md shadow-cyan-950/40"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Download Dossier
            </Button>
          </div>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default ExecutiveDossierGeneratorModal;
