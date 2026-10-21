import React from "react";
import { Download, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IEmployeePayslip } from "@/types";
import { DUMMY_PAYSLIP_JEROME } from "./mockData";

interface OfficialStatutoryPayslipModalProps {
  open: boolean;
  onClose: () => void;
  payslip?: IEmployeePayslip;
}

const OfficialStatutoryPayslipModal: React.FC<OfficialStatutoryPayslipModalProps> = ({
  open,
  onClose,
  payslip = DUMMY_PAYSLIP_JEROME,
}) => {
  const handleDownloadPdf = () => {
    toast.success(`Downloading official payslip PDF for ${payslip.employeeName}...`);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-3xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              OFFICIAL STATUTORY PAYSLIP
            </span>
            <span className="text-xs text-slate-400">Tax Year 2026</span>
          </div>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Company & Period Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 pb-3 border-b border-[#18233c]/80 text-xs">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">
              FG
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">
                {payslip.companyName}
              </h3>
              <p className="text-[11px] text-slate-400">
                TRN: {payslip.trn} • {payslip.jurisdiction}
              </p>
              <p className="text-[11px] text-cyan-400 mt-0.5">
                Client Community: {payslip.clientCommunity}
              </p>
            </div>
          </div>

          <div className="sm:text-right text-[11px] font-mono text-slate-300 space-y-0.5">
            <div>
              <span className="text-slate-400">Pay Period: </span>
              <span className="text-white">{payslip.payPeriod}</span>
            </div>
            <div>
              <span className="text-slate-400">Disbursement Date: </span>
              <span className="text-cyan-400">{payslip.disbursementDate}</span>
            </div>
            <div>
              <span className="text-slate-400">Cycle: </span>
              <span className="text-white font-bold">{payslip.cycle}</span>
            </div>
          </div>
        </div>

        {/* Employee 4-box Details Card */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 text-xs">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
              Employee Name
            </span>
            <h4 className="font-bold text-white">{payslip.employeeName}</h4>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
              Employee ID / Role
            </span>
            <p className="font-bold text-white">{payslip.employeeId}</p>
            <p className="text-[10px] text-slate-400 truncate">{payslip.role}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
              TRN Number
            </span>
            <p className="font-mono font-bold text-white">{payslip.trnNumber}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
              NIS Number
            </span>
            <p className="font-mono font-bold text-white">{payslip.nisNumber}</p>
          </div>
        </div>

        {/* 2 Columns: Gross Earnings vs Employee Deductions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Gross Earnings */}
          <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 text-xs space-y-2">
            <h4 className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
              GROSS EARNINGS
            </h4>
            <div className="space-y-1.5 pt-1 divide-y divide-[#18233c]/60">
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Basic Wage / Salary</span>
                <span className="font-mono text-white">
                  ${payslip.grossEarnings.basicWage.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Overtime Pay (1.5x)</span>
                <span className="font-mono text-emerald-400">
                  +${payslip.grossEarnings.overtimePay.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Public Holiday Pay (2.0x)</span>
                <span className="font-mono text-emerald-400">
                  +${payslip.grossEarnings.publicHolidayPay.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Taxable Allowances</span>
                <span className="font-mono text-emerald-400">
                  +${payslip.grossEarnings.taxableAllowances.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Non-Taxable Expenses</span>
                <span className="font-mono text-emerald-400">
                  +${payslip.grossEarnings.nonTaxableExpenses.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#18233c] font-bold">
                <span className="text-white">Total Gross Pay</span>
                <span className="font-mono text-emerald-400 text-sm">
                  ${payslip.grossEarnings.totalGrossPay.toLocaleString()} JMD
                </span>
              </div>
            </div>
          </div>

          {/* Employee Deductions */}
          <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 text-xs space-y-2">
            <h4 className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
              EMPLOYEE DEDUCTIONS
            </h4>
            <div className="space-y-1.5 pt-1 divide-y divide-[#18233c]/60">
              <div className="flex justify-between py-1">
                <span className="text-slate-300">PAYE (Income Tax)</span>
                <span className="font-mono text-rose-400">
                  -${payslip.employeeDeductions.paye.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">NIS (National Insurance - 3%)</span>
                <span className="font-mono text-rose-400">
                  -${payslip.employeeDeductions.nis.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">NHT (Housing Trust - 2%)</span>
                <span className="font-mono text-rose-400">
                  -${payslip.employeeDeductions.nht.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Education Tax (2.25%)</span>
                <span className="font-mono text-rose-400">
                  -${payslip.employeeDeductions.educationTax.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Compulsory Savings</span>
                <span className="font-mono text-rose-400">
                  -${payslip.employeeDeductions.compulsorySavings.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-300">Health Insurance (Sagicor/Guardian)</span>
                <span className="font-mono text-rose-400">
                  -${payslip.employeeDeductions.healthInsurance.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#18233c] font-bold">
                <span className="text-white">Total Deductions</span>
                <span className="font-mono text-rose-400 text-sm">
                  -${payslip.employeeDeductions.totalDeductions.toLocaleString()} JMD
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Take-Home Salary Card */}
        <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
              NET TAKE-HOME SALARY (DISBURSED TO BANK ACCOUNT)
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Transferred via ACH to verified commercial account
            </p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black font-mono text-emerald-400">
              ${payslip.netTakeHomeSalary.toLocaleString()}
            </span>
            <span className="text-xs text-emerald-300 font-bold ml-1">JMD Net</span>
          </div>
        </div>

        {/* Employer Statutory Contributions */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 text-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
              EMPLOYER STATUTORY CONTRIBUTIONS (PAID BY GEMINI SECURE / COMMUNITY — DOES NOT REDUCE EMPLOYEE NET PAY)
            </span>
            <span className="text-[10px] text-slate-400">Statutory Remittance</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block">Employer NIS (3%)</span>
              <span className="text-white font-bold">
                ${payslip.employerContributions.employerNis.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Employer NHT (3%)</span>
              <span className="text-white font-bold">
                ${payslip.employerContributions.employerNht.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Employer Ed Tax (3.5%)</span>
              <span className="text-white font-bold">
                ${payslip.employerContributions.employerEdTax.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">HEART / NTA (3%)</span>
              <span className="text-white font-bold">
                ${payslip.employerContributions.heartNta.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-[#18233c] flex justify-between font-bold text-xs">
            <span className="text-slate-300">Total Employer Statutory Contribution:</span>
            <span className="font-mono text-cyan-400">
              ${payslip.employerContributions.totalEmployerContributions.toLocaleString()} JMD
            </span>
          </div>
        </div>

        {/* YTD 6-stat Box */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 bg-[#050a17] border border-[#18233c] rounded-xl p-3 text-center text-xs font-mono">
          <div>
            <span className="text-[9px] text-slate-400 block">YTD Gross</span>
            <span className="text-white font-bold">{payslip.ytd.ytdGross}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">YTD PAYE</span>
            <span className="text-white font-bold">{payslip.ytd.ytdPaye}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">YTD NIS</span>
            <span className="text-white font-bold">{payslip.ytd.ytdNis}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">YTD NHT</span>
            <span className="text-white font-bold">{payslip.ytd.ytdNht}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">YTD Ed Tax</span>
            <span className="text-white font-bold">{payslip.ytd.ytdEdTax}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">YTD Net Pay</span>
            <span className="text-emerald-400 font-bold">{payslip.ytd.ytdNetPay}</span>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <p className="text-[10px] text-slate-400 leading-relaxed italic border-t border-[#18233c]/60 pt-3">
          This payslip is an official electronic record generated under the Laws of Jamaica, the Holidays with
          Pay Act, and the Income Tax Act. Calculations are verified by the Gemini Secure Jamaican Statutory
          Payroll Engine (Rule Version: Ministry of Finance & Planning 2026/2027 Gazetted Thresholds).
        </p>

        {/* Bottom Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleDownloadPdf}
            className="bg-[#0b1329] hover:bg-[#121d3a] border-[#18233c] text-slate-300 hover:text-white text-xs h-9 px-4 gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </Button>
          <Button
            type="button"
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs h-9 px-5 gap-1.5 shadow-lg shadow-red-600/20"
          >
            <X className="w-3.5 h-3.5" />
            Close Payslip
          </Button>
        </div>
      </div>
    </ReusableModal>
  );
};

export default OfficialStatutoryPayslipModal;

