import { Settings2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { DUMMY_TAX_PARAMETERS } from "./mockData";

interface TaxEngineRulesTabProps {
  onOpenAmendModal: () => void;
}

const TaxEngineRulesTab = ({ onOpenAmendModal }: TaxEngineRulesTabProps) => {
  // Real API integration stub (commented out until endpoint is live)
  // const { data } = useGetTaxEngineRulesQuery({ taxYear: 2026 });
  // TODO: wire to useGetTaxEngineRulesQuery once the endpoint exists.
  const params = DUMMY_TAX_PARAMETERS;

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-950/60 text-cyan-400 border border-cyan-800/60 mb-2">
            CONFIGURABLE LEGISLATIVE ENGINE
          </span>
          <h3 className="text-base font-bold text-white tracking-wide">
            Jamaican Tax Year & Statutory Parameters ({params.taxYear ?? 2026})
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Update legislative thresholds without redesigning the application UI.
          </p>
        </div>
        <Button
          type="button"
          onClick={onOpenAmendModal}
          className="h-8 px-3.5 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-medium shadow-sm"
        >
          <Settings2 className="w-3.5 h-3.5 mr-1.5" />
          Amend Statutory Parameters
        </Button>
      </div>

      {/* 3 Parameter Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Panel 1: PAYE */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-3.5">
          <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider pb-2 border-b border-slate-800">
            INCOME TAX (PAYE) PARAMETERS
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Annual Personal Allowance:</span>
              <span className="font-mono font-semibold text-white">
                ${(params.annualPersonalAllowance ?? params.annualAllowance ?? 1500096).toLocaleString()} JMD
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Monthly Threshold:</span>
              <span className="font-mono font-semibold text-white">
                ${params.monthlyThreshold.toLocaleString()} JMD
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Fortnightly Threshold:</span>
              <span className="font-mono font-semibold text-white">
                ${params.fortnightlyThreshold.toLocaleString()} JMD
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Standard Rate:</span>
              <span className="font-mono font-bold text-cyan-400">
                {params.standardPayeRate}%
              </span>
            </div>
          </div>
        </div>

        {/* Panel 2: NIS & NHT */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-3.5">
          <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider pb-2 border-b border-slate-800">
            NIS & NHT RATES
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">NIS Employee Rate:</span>
              <span className="font-mono font-semibold text-white">
                {params.nisEmployeeRate}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">NIS Employer Rate:</span>
              <span className="font-mono font-semibold text-white">
                {params.nisEmployerRate}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">NIS Wage Ceiling:</span>
              <span className="font-mono font-semibold text-white">
                ${params.nisWageCeiling.toLocaleString()} JMD
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">NHT Employee Rate:</span>
              <span className="font-mono font-semibold text-white">
                {params.nhtEmployeeRate}%
              </span>
            </div>
          </div>
        </div>

        {/* Panel 3: Education & Overtime */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-3.5">
          <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider pb-2 border-b border-slate-800">
            EDUCATION TAX & OVERTIME MULTIPLIERS
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Education Tax Employee:</span>
              <span className="font-mono font-semibold text-white">
                {params.educationTaxEmployeeRate ?? params.educationTaxEmployee ?? 2.25}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Education Tax Employer:</span>
              <span className="font-mono font-semibold text-white">
                {params.educationTaxEmployerRate ?? params.educationTaxEmployer ?? 3.5}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Normal Overtime Multiplier:</span>
              <span className="font-mono font-bold text-amber-400">
                {params.normalOvertimeMultiplier}x
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Public Holiday / Rest Day:</span>
              <span className="font-mono font-bold text-amber-400">
                {params.publicHolidayMultiplier ?? params.holidayOvertimeMultiplier ?? 2.0}x
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxEngineRulesTab;
