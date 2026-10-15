import React, { useState } from "react";
import { FileText, Download, Check, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Components/ui/select";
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
  const [period, setPeriod] = useState("September 2026 (Monthly)");
  const [scope, setScope] = useState("All Managed Sites (Fleet-Wide)");
  const [format, setFormat] = useState<"PDF" | "EXCEL" | "CSV">("PDF");

  const [includeAi, setIncludeAi] = useState(true);
  const [includeNfc, setIncludeNfc] = useState(true);
  const [includeVigilance, setIncludeVigilance] = useState(true);
  const [includeHours, setIncludeHours] = useState(true);

  // TODO: wire to useGenerateExecutiveDossierMutation once the endpoint exists.
  /*
  const [generateDossierTrigger] = useGenerateExecutiveDossierMutation();
  */

  const handleDownload = async () => {
    // Real API integration stub:
    /*
    const res = await tryCatchWrapper(
      generateDossierTrigger,
      {
        body: {
          reportingPeriod: period,
          targetScope: scope,
          exportFormat: format,
          includeAiSummary: includeAi,
          includeNfcPatrols: includeNfc,
          includeVigilance,
          includeGuardHours: includeHours,
        },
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
    toast.success(`Executive Intelligence Dossier (${format}) generated & downloaded!`);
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
              FullGuard Executive Intelligence Dossier Generator
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive board-level operational, compliance, and telemetry audit
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Top Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 font-medium">Reporting Period</label>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-full bg-slate-900 border-slate-700 text-white text-xs py-1.5 h-8">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700 text-white text-xs">
                <SelectItem value="September 2026 (Monthly)">September 2026 (Monthly)</SelectItem>
                <SelectItem value="August 2026 (Monthly)">August 2026 (Monthly)</SelectItem>
                <SelectItem value="Q3 2026 (Quarterly)">Q3 2026 (Quarterly)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 font-medium">Target Community Scope</label>
            <Select value={scope} onValueChange={setScope}>
              <SelectTrigger className="w-full bg-slate-900 border-slate-700 text-white text-xs py-1.5 h-8">
                <SelectValue placeholder="Scope" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700 text-white text-xs">
                <SelectItem value="All Managed Sites (Fleet-Wide)">
                  All Managed Sites (Fleet-Wide)
                </SelectItem>
                <SelectItem value="Phoenix Park Village 2 Only">
                  Phoenix Park Village 2 Only
                </SelectItem>
                <SelectItem value="Drax Hall Country Club Only">
                  Drax Hall Country Club Only
                </SelectItem>
                <SelectItem value="Richmond Estate Only">
                  Richmond Estate Only
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 font-medium">Export Format</label>
            <div className="grid grid-cols-3 gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-700">
              {(["PDF", "EXCEL", "CSV"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`py-1 text-[11px] font-bold rounded transition-colors ${
                    format === fmt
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
              onClick={() => setIncludeAi(!includeAi)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeAi ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeAi && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[11px] text-slate-200">AI Summary Insights</span>
            </button>

            <button
              type="button"
              onClick={() => setIncludeNfc(!includeNfc)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeNfc ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeNfc && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-[11px] text-slate-200">NFC Patrol Tours</span>
            </button>

            <button
              type="button"
              onClick={() => setIncludeVigilance(!includeVigilance)}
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
              onClick={() => setIncludeHours(!includeHours)}
              className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-left hover:bg-slate-850"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                  includeHours ? "bg-cyan-500 text-slate-950" : "border border-slate-600"
                }`}
              >
                {includeHours && <Check className="w-3 h-3 stroke-[3]" />}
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
              PREVIEW: FullGuard Operational Intelligence Dossier
            </div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
              • CLASSIFIED CONFIDENTIAL
            </span>
          </div>

          <div className="font-mono text-[11px] text-slate-400 leading-relaxed space-y-1">
            <p>REPORTING WINDOW: September 2026 (Monthly)</p>
            <p>JURISDICTION / SCOPE: FullGuard Protection Ltd • St. Catherine & Kingston Commands</p>
            <p>EMERGENCY SOS RESPONSE TIME: 1m 48s average (14.2% faster than contract SLA requirement)</p>
            <p>VIGILANCE PASS RATE: 98.3% across 118 challenges with 0 disciplinary infractions</p>
            <p>NFC PATROL ADHERENCE: 840 scheduled night rounds verified (98.6% completion)</p>
            <p>AUDITED HOURS: 12,960 hours cross-referenced with Jamaican statutory NIS/PAYE filings</p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800">
          <span className="text-[11px] text-slate-500 font-mono">
            Format: {format} • Digital cryptographic signature included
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
              type="button"
              onClick={handleDownload}
              className="h-8 px-4 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-bold shadow-md shadow-cyan-950/40"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Download Dossier
            </Button>
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default ExecutiveDossierGeneratorModal;

