import { useState } from "react";
import { Download, Target, Zap } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { IClientSlaKpis, ICommunitySlaMatrixItem } from "@/types";
import { DUMMY_CLIENT_SLA_KPIS, DUMMY_SLA_MATRIX } from "./mockData";
import { toast } from "sonner";

interface ClientSlaPerformanceTabProps {
  onOpenCertificate: (community: ICommunitySlaMatrixItem) => void;
}

const ClientSlaPerformanceTab = ({
  onOpenCertificate,
}: ClientSlaPerformanceTabProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const kpis: IClientSlaKpis = DUMMY_CLIENT_SLA_KPIS;
  const rawMatrixItems: ICommunitySlaMatrixItem[] = DUMMY_SLA_MATRIX;
  const matrixItems = search.length > 0
    ? rawMatrixItems.filter((m) =>
        m.communityName.toLowerCase().includes(search.toLowerCase()) ||
        m.serviceTier.toLowerCase().includes(search.toLowerCase())
      )
    : rawMatrixItems;

  const handleExportCsv = () => {
    toast.success("Contracted Community SLA Fulfillment Matrix exported (CSV)");
  };

  const columns: Column<ICommunitySlaMatrixItem>[] = [
    {
      header: "COMMUNITY NAME",
      accessorKey: "communityName",
      render: (_, row) => (
        <span className="font-semibold text-white text-xs">{row.communityName}</span>
      ),
    },
    {
      header: "SERVICE TIER",
      accessorKey: "serviceTier",
      render: (_, row) => (
        <span className="text-xs text-slate-300">{row.serviceTier}</span>
      ),
    },
    {
      header: "SLA GUARANTEE",
      accessorKey: "slaGuarantee",
      render: (_, row) => (
        <span className="font-mono text-xs text-slate-400">{row.slaGuarantee}</span>
      ),
    },
    {
      header: "ACHIEVED SLA",
      accessorKey: "achievedSla",
      render: (_, row) => (
        <span className="font-mono font-bold text-xs text-white">{row.achievedSla}</span>
      ),
    },
    {
      header: "GUARD MANNING",
      accessorKey: "guardManning",
      render: (_, row) => (
        <span className="font-mono font-bold text-xs text-white">{row.guardManning}</span>
      ),
    },
    {
      header: "EMERGENCY LATENCY",
      accessorKey: "emergencyLatency",
      render: (_, row) => (
        <span className="font-mono text-xs text-slate-300">{row.emergencyLatency}</span>
      ),
    },
    {
      header: "RESIDENT CSAT",
      accessorKey: "residentCsat",
      render: (_, row) => (
        <span className="font-mono font-bold text-xs text-amber-400">{row.residentCsat}</span>
      ),
    },
    {
      header: "ATTESTATION",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onOpenCertificate(row)}
          className="h-7 px-2.5 text-xs bg-cyan-950/40 text-cyan-400 border-cyan-800/60 hover:bg-cyan-900/60 hover:text-cyan-200"
        >
          Certificate
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Global Fleet SLA Score */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Global Fleet SLA Score</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400 mt-2">
            {kpis.globalFleetSlaScore}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.slaScoreSubtext}
          </div>
        </div>

        {/* Card 2: Contract Penalties */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Contract Penalties</span>
            <Target className="w-4 h-4 text-emerald-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-2">
            {kpis.contractPenalties}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {kpis.penaltiesSubtext}
          </div>
        </div>

        {/* Card 3: Shift Manning Delivery */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Shift Manning Delivery</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.shiftManningDelivery}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.manningSubtext}
          </div>
        </div>

        {/* Card 4: Resident Approval Index */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Resident Approval Index</span>
            <Target className="w-4 h-4 text-amber-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-400 mt-2">
            {kpis.residentApprovalIndex}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.approvalSubtext}
          </div>
        </div>
      </div>

      {/* Gate Ingress & Visitor Pass Validation Throughput Panel */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white tracking-wide">
                Gate Ingress & Visitor Pass Validation Throughput
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Average terminal validation latency across all community entrance barriers
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-400 shrink-0">
            • High Throughput Ingress Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {/* Box 1 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Resident RFID / Bluetooth Pass
            </div>
            <div className="text-base font-bold font-mono text-cyan-400">
              1.2 Seconds
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Immediate boom barrier lift upon tag proximity
            </p>
          </div>

          {/* Box 2 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Visitor Digital QR Pass Scan
            </div>
            <div className="text-base font-bold font-mono text-cyan-400">
              14.8 Seconds
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Handheld optical barcode check & vehicle license logging
            </p>
          </div>

          {/* Box 3 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Heavy Commercial Freight Inspection
            </div>
            <div className="text-base font-bold font-mono text-white">
              42.0 Seconds
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Delivery manifest verification & property clearance check
            </p>
          </div>
        </div>
      </div>

      {/* Table: CONTRACTED COMMUNITY SLA FULFILLMENT MATRIX */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              CONTRACTED COMMUNITY SLA FULFILLMENT MATRIX
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Individual contractual commitments, manning quotas, and verified compliance
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <ReuseSearchInput
              placeholder="Search community..."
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
          data={matrixItems}
          columns={columns}
          pagination={matrixItems.length > limit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={limit}
          total={matrixItems.length}
        />
      </div>
    </div>
  );
};

export default ClientSlaPerformanceTab;

