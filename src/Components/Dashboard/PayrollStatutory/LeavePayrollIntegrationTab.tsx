import { DUMMY_LEAVE_POLICIES, DUMMY_PROCESSED_LEAVE } from "./mockData";
import { CheckCircle2, FileText } from "lucide-react";

const LeavePayrollIntegrationTab = () => {
  // Real API integration stub (commented out until endpoint is live)
  // const { data } = useGetLeavePayrollIntegrationQuery();
  // TODO: wire to useGetLeavePayrollIntegrationQuery once the endpoint exists.
  const policies = DUMMY_LEAVE_POLICIES;
  const processedLeave = DUMMY_PROCESSED_LEAVE;

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5">
        <div className="mb-5">
          <h3 className="text-base font-bold text-white tracking-wide">
            Leave Accrual & Payroll Treatment (Holidays with Pay Act)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Automatic salary entitlement rules: Vacation (100% Paid), Certified Sick Leave (100% with MD Certificate), Maternity (8 weeks paid)
          </p>
        </div>

        {/* 3 Policy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {policies.map((p, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-4 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                    idx === 2 ? "text-amber-400" : "text-cyan-400"
                  }`}
                >
                  {p.title ?? p.leaveType}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                {idx === 1 ? (
                  <span className="text-cyan-400 font-medium">
                    {p.authority ?? p.qualifyingRule}
                  </span>
                ) : (
                  <span>{p.authority ?? p.statutoryAuthority}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Processed Leave Entries */}
        <div className="mt-6 pt-5 border-t border-slate-800/80">
          <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
            Leave Entries Processed in Current Payroll Cycle
          </h4>
          <div className="space-y-3">
            {processedLeave.map((entry) => (
              <div
                key={entry._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg border border-slate-800 bg-slate-900/40"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {entry.officerName}{" "}
                      <span className="text-xs font-normal text-slate-400">
                        ({entry.officerCode ?? entry.badgeNumber})
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {entry.leaveType}: {entry.durationDays ?? entry.daysCount} Days (
                      {entry.durationHours ?? entry.hoursCount} Hours) •{" "}
                      {entry.verificationDetails ?? entry.medicalCertificateNote}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-emerald-500/30 bg-emerald-950/40 text-emerald-400 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {entry.paymentStatus} (${entry.paidAmountJmd.toLocaleString()} JMD)
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeavePayrollIntegrationTab;
