import { Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { DUMMY_TAJ_REMITTANCE } from "./mockData";
import { toast } from "sonner";

const TajSo01RemittanceTab = () => {
  // Real API integration stub (commented out until endpoint is live)
  // const { data } = useGetTajRemittanceQuery({ periodCode: "2026-F20" });
  // TODO: wire to useGetTajRemittanceQuery once the endpoint exists.
  const remittanceItems = DUMMY_TAJ_REMITTANCE;

  const handleExport = () => {
    toast.success("Official TAJ SO01 Remittance Pack generated & downloaded");
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-950/60 text-cyan-400 border border-cyan-800/60 mb-2">
            OFFICIAL TAJ MONTHLY FILING SCHEDULE
          </span>
          <h3 className="text-base font-bold text-white tracking-wide">
            Tax Administration Jamaica (TAJ) SO01 Monthly Remittance
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Gemini Secure Protection Limited / PPV1 Community Body • TRN: 002-841-992 • October 2026 Remittance
          </p>
        </div>
        <Button
          type="button"
          onClick={handleExport}
          className="h-8 px-3.5 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
        >
          <Download className="w-3.5 h-3.5 mr-1.5" />
          Export SO01 Pack
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">STATUTORY HEAD</th>
              <th className="py-3 px-4">GOVERNING LEGISLATION</th>
              <th className="py-3 px-4 text-right">EMPLOYEE DEDUCTIONS</th>
              <th className="py-3 px-4 text-right">EMPLOYER CONTRIBUTIONS</th>
              <th className="py-3 px-4 text-right">TOTAL REMITTANCE (JMD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {remittanceItems.map((item) => (
              <tr key={item._id} className="hover:bg-slate-900/40 transition-colors">
                <td className="py-3.5 px-4 font-sans font-semibold text-white">
                  {item.statutoryHead}
                </td>
                <td className="py-3.5 px-4 font-sans text-slate-300">
                  {item.governingLegislation}
                </td>
                <td className="py-3.5 px-4 text-right text-slate-200">
                  {item.employeeDeductions !== null
                    ? `$${item.employeeDeductions.toLocaleString()}`
                    : "—"}
                </td>
                <td className="py-3.5 px-4 text-right text-slate-300">
                  {item.employerContributions !== null
                    ? `$${item.employerContributions.toLocaleString()}`
                    : "—"}
                </td>
                <td className="py-3.5 px-4 text-right font-bold text-slate-100">
                  ${(item.totalRemittanceJmd ?? item.totalRemittance ?? 0).toLocaleString()}
                </td>
              </tr>
            ))}

            {/* Grand Total Row */}
            <tr className="bg-slate-900/90 font-bold border-t-2 border-slate-700">
              <td className="py-4 px-4 font-sans text-white text-sm">
                Grand Total Remittance Liability
              </td>
              <td className="py-4 px-4 font-sans text-xs text-slate-400 font-normal">
                7 Employees Reported
              </td>
              <td className="py-4 px-4 text-right text-rose-400 text-sm">
                $98,229
              </td>
              <td className="py-4 px-4 text-right text-slate-200 text-sm">
                $87,246
              </td>
              <td className="py-4 px-4 text-right text-cyan-400 text-base">
                $185,475 JMD
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800/70 text-xs text-slate-400">
        <div>
          Filing & Payment Deadline:{" "}
          <span className="text-slate-200 font-medium">14th of following calendar month (Tax Administration Jamaica)</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold tracking-wide">
          <CheckCircle2 className="w-4 h-4" />
          APPROVED • READY FOR TAJ REMITTANCE
        </div>
      </div>
    </div>
  );
};

export default TajSo01RemittanceTab;
