import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IPayrollLedgerItem } from "@/types";
import { DUMMY_PAYROLL_LEDGER } from "./mockData";
import { toast } from "sonner";

interface EmployeePayrollLedgerTabProps {
  onOpenPayslip: (employeeId: string) => void;
  onOpenAdjustHours: (employee: IPayrollLedgerItem) => void;
}

const EmployeePayrollLedgerTab = ({
  onOpenPayslip,
  onOpenAdjustHours,
}: EmployeePayrollLedgerTabProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  // Real API integration stub (commented out until endpoint is live)
  // const { data, isFetching } = useGetPayrollLedgerQuery({
  //   periodCode: "2026-F20",
  //   page: currentPage,
  //   limit,
  // });
  // TODO: wire to useGetPayrollLedgerQuery once the endpoint exists.
  const ledgerData = DUMMY_PAYROLL_LEDGER;
  const total = ledgerData.length;

  const handleExport = () => {
    toast.success("Fortnight 20 Employee Payroll Ledger exported (CSV/PDF)");
  };

  const columns: Column<IPayrollLedgerItem>[] = [
    {
      header: "EMPLOYEE & TRN",
      accessorKey: "officerName",
      render: (_, row) => (
        <div>
          <div className="font-semibold text-white text-sm">{row.officerName}</div>
          <div className="text-xs text-slate-400 mt-0.5">
            TRN: {row.trn} • NIS: <span className="text-emerald-400">{row.nisStatus}</span>
          </div>
        </div>
      ),
    },
    {
      header: "POST & SITE",
      accessorKey: "role",
      render: (_, row) => (
        <div>
          <div className="text-xs font-medium text-slate-200">{row.role}</div>
          <div className="text-[11px] text-slate-400">{row.site}</div>
        </div>
      ),
    },
    {
      header: "HOURS (REG / OT)",
      accessorKey: "regHours",
      render: (_, row) => (
        <div className="text-xs text-slate-300">
          <span className="font-mono">{row.regHours}h Reg</span>
          {row.otHours > 0 && (
            <span className="text-amber-400 font-mono ml-1.5">+{row.otHours}h OT</span>
          )}
        </div>
      ),
    },
    {
      header: "GROSS TAXABLE",
      accessorKey: "grossTaxable",
      render: (_, row) => (
        <span className="text-xs font-mono font-medium text-slate-200">
          ${row.grossTaxable.toLocaleString()}
        </span>
      ),
    },
    {
      header: "DEDUCTIONS (PAYE/NIS/NHT)",
      accessorKey: "payeDeduction",
      render: (_, row) => {
        const totalDed = row.payeDeduction + row.nisDeduction + row.nhtDeduction;
        return (
          <div>
            <div className="text-xs font-mono text-rose-400">-${totalDed.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400 font-mono">
              PAYE: ${row.payeDeduction.toLocaleString()}
            </div>
          </div>
        );
      },
    },
    {
      header: "NET PAY (JMD)",
      accessorKey: "netPayJmd",
      render: (_, row) => (
        <span className="text-sm font-mono font-bold text-emerald-400">
          ${row.netPayJmd.toLocaleString()}
        </span>
      ),
    },
    {
      header: "EMPLOYER COST",
      accessorKey: "employerCost",
      render: (_, row) => (
        <span className="text-xs font-mono text-slate-300">
          ${row.employerCost.toLocaleString()}
        </span>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      render: (_, row) => (
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenPayslip(row._id)}
            className="h-7 px-2.5 text-xs bg-cyan-950/40 text-cyan-400 border-cyan-800/60 hover:bg-cyan-900/60 hover:text-cyan-200"
          >
            Payslip
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenAdjustHours(row)}
            className="h-7 px-2.5 text-xs bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"
          >
            Adjust
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
        <div>
          <h3 className="text-base font-bold text-white tracking-wide">
            Fortnight 20 Employee Payroll Ledger
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Detailed line items of base wages, calculated statutory withholdings, and employer on-costs for Fortnight 20.
          </p>
        </div>
        <Button
          type="button"
          onClick={handleExport}
          className="h-8 px-3 text-xs bg-slate-800/90 text-slate-200 hover:bg-slate-700 border border-slate-700"
        >
          <Download className="w-3.5 h-3.5 mr-1.5" />
          Export Ledger
        </Button>
      </div>

      <ReusableTable
        data={ledgerData}
        columns={columns}
        pagination={total > limit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={total}
      />
    </div>
  );
};

export default EmployeePayrollLedgerTab;

