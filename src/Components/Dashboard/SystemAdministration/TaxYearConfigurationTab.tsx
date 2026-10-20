import React from "react";
import { Button } from "@/Components/ui/button";
import { ISystemTaxParameters } from "@/types";

interface TaxYearConfigurationTabProps {
  parameters: ISystemTaxParameters;
  onAmendTaxTables: () => void;
}

const TaxYearConfigurationTab: React.FC<TaxYearConfigurationTabProps> = ({
  parameters,
  onAmendTaxTables,
}) => {
  return (
    <div className="bg-[#070e1e] border border-[#18233c] rounded-2xl p-5 lg:p-6 space-y-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Jamaican Statutory Tax-Year Parameters ({parameters.year})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Ministry of Finance & Planning thresholds applied to all payroll runs. Configurable by Super Admin.
          </p>
        </div>

        <Button
          type="button"
          onClick={onAmendTaxTables}
          className="h-8 px-3.5 text-xs font-semibold rounded-lg border border-cyan-800/80 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/60 transition-colors shadow-none self-start sm:self-auto cursor-pointer"
        >
          Amend Tax Tables
        </Button>
      </div>

      {/* 3 Parameter Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Annual Income Tax Threshold */}
        <div className="bg-[#040814] border border-[#14213d] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-slate-400 block mb-2">
              Annual Income Tax Threshold
            </span>
            <div className="text-2xl font-black text-emerald-400 font-mono tracking-tight">
              {parameters.annualThresholdFormatted}
            </div>
          </div>
          <span className="text-[11px] text-slate-400 mt-3 block">
            {parameters.thresholdSubtext}
          </span>
        </div>

        {/* Card 2: PAYE Standard Rate */}
        <div className="bg-[#040814] border border-[#14213d] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-slate-400 block mb-2">
              PAYE Standard Rate
            </span>
            <div className="text-2xl font-black text-white font-mono tracking-tight">
              {parameters.payeStandardRate}
            </div>
          </div>
          <span className="text-[11px] text-slate-400 mt-3 block">
            {parameters.payeHigherBracketSubtext}
          </span>
        </div>

        {/* Card 3: NIS Statutory Rates */}
        <div className="bg-[#040814] border border-[#14213d] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-slate-400 block mb-2">
              NIS Statutory Rates
            </span>
            <div className="text-2xl font-black text-cyan-400 font-mono tracking-tight">
              {parameters.nisStatutoryRate}
            </div>
          </div>
          <span className="text-[11px] text-slate-400 mt-3 block">
            {parameters.nisCeilingSubtext}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TaxYearConfigurationTab;
