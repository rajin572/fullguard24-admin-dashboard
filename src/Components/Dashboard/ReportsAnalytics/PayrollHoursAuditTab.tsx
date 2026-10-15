import { useState } from "react";
import { Download, Target, FileSpreadsheet } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { IPayrollAuditKpis, IPostManningReconciliation } from "@/types";
import { DUMMY_PAYROLL_AUDIT_KPIS, DUMMY_POST_MANNING_AUDITS } from "./mockData";
import { toast } from "sonner";

interface PayrollHoursAuditTabProps {
  onOpenAuditSlip: (item: IPostManningReconciliation) => void;
}

const PayrollHoursAuditTab = ({
  onOpenAuditSlip,
}: PayrollHoursAuditTabProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const kpis: IPayrollAuditKpis = DUMMY_PAYROLL_AUDIT_KPIS;
  const rawAuditItems: IPostManningReconciliation[] = DUMMY_POST_MANNING_AUDITS;
  const auditItems = search.length > 0
    ? rawAuditItems.filter((item) =>
        item.postIdentifier.toLowerCase().includes(search.toLowerCase()) ||
        item.postCode.toLowerCase().includes(search.toLowerCase()) ||
        item.siteCommunity.toLowerCase().includes(search.toLowerCase())
      )
    : rawAuditItems;

  const handleExportCsv = () => {
    toast.success("Post Manning & NFC Biometric Shift Reconciliation exported (CSV)");
  };

  const handleExportSo01Filing = () => {
    toast.success("Official TAJ SO01 Audit Filing Sheet exported (PDF/CSV)");
  };

  const columns: Column<IPostManningReconciliation>[] = [
    {
      header: "POST IDENTIFIER",
      accessorKey: "postIdentifier",
      render: (_, row) => (
        <div>
          <div className="font-semibold text-white text-xs">{row.postIdentifier}</div>
          <div className="font-mono text-[11px] text-cyan-400 mt-0.5">{row.postCode}</div>
        </div>
      ),
    },
    {
      header: "SITE COMMUNITY",
      accessorKey: "siteCommunity",
      render: (_, row) => (
        <span className="text-xs text-slate-300 font-medium">{row.siteCommunity}</span>
      ),
    },
    {
      header: "SCHEDULED HOURS",
      accessorKey: "scheduledHours",
      render: (_, row) => (
        <span className="font-mono text-xs text-slate-400">{row.scheduledHours}</span>
      ),
    },
    {
      header: "VERIFIED SCANNED",
      accessorKey: "verifiedScanned",
      render: (_, row) => (
        <span className="font-mono font-bold text-xs text-white">{row.verifiedScanned}</span>
      ),
    },
    {
      header: "VARIANCE",
      accessorKey: "variance",
      render: (_, row) => (
        <div>
          <div className="font-mono font-bold text-xs text-emerald-400">{row.variance}</div>
          <div className="text-[10px] text-slate-500 font-mono">0.0% variance</div>
        </div>
      ),
    },
    {
      header: "GROSS JMD",
      accessorKey: "grossJmd",
      render: (_, row) => (
        <span className="font-mono font-bold text-xs text-white">{row.grossJmd}</span>
      ),
    },
    {
      header: "TAX DEDUCTION",
      accessorKey: "taxDeduction",
      render: (_, row) => (
        <span className="font-mono text-xs text-rose-400">{row.taxDeduction}</span>
      ),
    },
    {
      header: "AUDIT",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onOpenAuditSlip(row)}
          className="h-7 px-2.5 text-xs bg-cyan-950/40 text-cyan-400 border-cyan-800/60 hover:bg-cyan-900/60 hover:text-cyan-200"
        >
          Audit Slip
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Handheld Billed Hours */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Handheld Billed Hours</span>
            <Target className="w-4 h-4 text-emerald-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-2">
            {kpis.handheldBilledHours}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.billedHoursSubtext}
          </div>
        </div>

        {/* Card 2: NFC Ledger Variance */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>NFC Ledger Variance</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400 mt-2">
            {kpis.nfcLedgerVariance}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {kpis.varianceSubtext}
          </div>
        </div>

        {/* Card 3: Gross Payroll Billing */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Gross Payroll Billing</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.grossPayrollBilling}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.grossBillingSubtext}
          </div>
        </div>

        {/* Card 4: Statutory Remittance */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Statutory Remittance</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400 mt-2">
            {kpis.statutoryRemittance}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.remittanceSubtext}
          </div>
        </div>
      </div>

      {/* Jamaican Statutory Tax & Remittance Audit Breakdown (TAJ SO01) Panel */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white tracking-wide">
                Jamaican Statutory Tax & Remittance Audit Breakdown (TAJ SO01)
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Tax Administration Jamaica compliant payroll deductions verified with threshold $1,500,096 JMD
            </p>
          </div>
          <Button
            type="button"
            onClick={handleExportSo01Filing}
            className="h-8 px-3.5 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shrink-0"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export SO01 Filing
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
          {/* Box 1: NIS */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
            <div className="text-[11px] font-bold text-slate-400">NIS (National Insurance)</div>
            <div className="text-sm font-bold font-mono text-white">$303,600 JMD</div>
            <div className="text-[10px] text-slate-500">3.0% statutory</div>
          </div>

          {/* Box 2: NHT */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
            <div className="text-[11px] font-bold text-slate-400">NHT (Housing Trust)</div>
            <div className="text-sm font-bold font-mono text-white">$303,600 JMD</div>
            <div className="text-[10px] text-slate-500">3.0% statutory</div>
          </div>

          {/* Box 3: PAYE */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
            <div className="text-[11px] font-bold text-slate-400">PAYE (Income Tax)</div>
            <div className="text-sm font-bold font-mono text-white">$2,227,500 JMD</div>
            <div className="text-[10px] text-slate-500">25.0% graduated</div>
          </div>

          {/* Box 4: Education Tax */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
            <div className="text-[11px] font-bold text-slate-400">Education Tax</div>
            <div className="text-sm font-bold font-mono text-white">$222,750 JMD</div>
            <div className="text-[10px] text-slate-500">2.25% statutory</div>
          </div>

          {/* Box 5: Total Remitted */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
            <div className="text-[11px] font-bold text-slate-400">Total Remitted</div>
            <div className="text-sm font-bold font-mono text-emerald-400">$3,057,450 JMD</div>
            <div className="text-[10px] text-emerald-400 font-semibold">100% TAJ compliant</div>
          </div>
        </div>
      </div>

      {/* Table: POST MANNING & NFC BIOMETRIC SHIFT RECONCILIATION */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              POST MANNING & NFC BIOMETRIC SHIFT RECONCILIATION
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Contracted vs verified scanned hours, overtime, and cryptographic audit hash
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <ReuseSearchInput
              placeholder="Search post or site..."
              setSearch={setSearch}
              setPage={setCurrentPage}
              className="min-w-56"
              inputClassName="!h-7 text-xs !bg-slate-900 !border-slate-700 !rounded-lg !text-white placeholder:!text-slate-500 focus:!border-cyan-500"
            />
            <Button
              type="button"
              onClick={handleExportCsv}
              className="h-7 px-3 text-xs bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            >
              <Download className="w-3 h-3 mr-1" />
              CSV
            </Button>
          </div>
        </div>

        <ReusableTable
          data={auditItems}
          columns={columns}
          pagination={auditItems.length > limit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={limit}
          total={auditItems.length}
        />
      </div>
    </div>
  );
};

export default PayrollHoursAuditTab;

