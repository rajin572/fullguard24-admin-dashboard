import { useState } from "react";
import { Download, Target, TrendingDown, Check } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import {
  ISecurityEmergencyKpis,
  ISiteResponseLatency,
  IPriority1IncidentLog,
} from "@/types";
import {
  DUMMY_SECURITY_KPIS,
  DUMMY_SITE_LATENCIES,
  DUMMY_INCIDENT_LOGS,
} from "./mockData";
import { toast } from "sonner";

interface SecurityEmergencyResponseTabProps {
  onInspectIncident: (incident: IPriority1IncidentLog) => void;
}

const SecurityEmergencyResponseTab = ({
  onInspectIncident,
}: SecurityEmergencyResponseTabProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const kpis: ISecurityEmergencyKpis = DUMMY_SECURITY_KPIS;
  const latencies: ISiteResponseLatency[] = DUMMY_SITE_LATENCIES;
  const rawIncidentLogs: IPriority1IncidentLog[] = DUMMY_INCIDENT_LOGS;
  const incidentLogs = search.length > 0
    ? rawIncidentLogs.filter((log) =>
        log.eventId.toLowerCase().includes(search.toLowerCase()) ||
        log.siteLocation.toLowerCase().includes(search.toLowerCase()) ||
        log.assignedOfficer.toLowerCase().includes(search.toLowerCase()) ||
        log.notes.toLowerCase().includes(search.toLowerCase())
      )
    : rawIncidentLogs;

  const handleExportCsv = () => {
    toast.success("Priority 1 Emergency Incident Clearance Log exported (CSV)");
  };

  const columns: Column<IPriority1IncidentLog>[] = [
    {
      header: "EVENT ID & TIME",
      accessorKey: "eventId",
      render: (_, row) => (
        <div>
          <div className="font-mono font-bold text-white text-xs">{row.eventId}</div>
          <div className="font-mono text-[11px] text-slate-400 mt-0.5">{row.timestamp}</div>
        </div>
      ),
    },
    {
      header: "SITE LOCATION",
      accessorKey: "siteLocation",
      render: (_, row) => (
        <span className="text-xs font-semibold text-slate-200">{row.siteLocation}</span>
      ),
    },
    {
      header: "CATEGORY",
      accessorKey: "category",
      render: (_, row) => (
        <span className="text-xs font-medium text-cyan-400">{row.category}</span>
      ),
    },
    {
      header: "RESPONSE TIME",
      accessorKey: "responseTime",
      render: (_, row) => (
        <div>
          <span className="font-mono font-bold text-white text-xs">{row.responseTime}</span>
          <div className="text-[10px] text-slate-500 font-mono">SLA: {row.slaTarget}</div>
        </div>
      ),
    },
    {
      header: "ASSIGNED OFFICER",
      accessorKey: "assignedOfficer",
      render: (_, row) => (
        <span className="text-xs text-slate-300">{row.assignedOfficer}</span>
      ),
    },
    {
      header: "CLEARANCE STATUS",
      accessorKey: "clearanceStatus",
      render: (_, row) => (
        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
          {row.clearanceStatus}
        </span>
      ),
    },
    {
      header: "DOSSIER",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onInspectIncident(row)}
          className="h-7 px-2.5 text-xs bg-cyan-950/40 text-cyan-400 border-cyan-800/60 hover:bg-cyan-900/60 hover:text-cyan-200"
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: SOS Latency */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Average SOS Latency</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.avgSosLatency}
          </div>
          <div className="text-xs text-cyan-400 mt-1 flex items-center gap-1 font-mono">
            {kpis.latencySubtext}
          </div>
        </div>

        {/* Card 2: P1 Emergency Clearance */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>P1 Emergency Clearance</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-2">
            {kpis.p1EmergencyClearance}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {kpis.clearanceSubtext}
          </div>
        </div>

        {/* Card 3: Total Logged Incidents */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Logged Incidents</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-400 mt-2">
            {kpis.totalLoggedIncidents}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.incidentsSubtext}
          </div>
        </div>

        {/* Card 4: False Dispatch Rate */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>False Dispatch Rate</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.falseDispatchRate}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.falseDispatchSubtext}
          </div>
        </div>
      </div>

      {/* Latency by Contracted Site Panel */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white tracking-wide">
                Tactical Emergency Response Latency by Contracted Site
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Telemetry benchmarks derived from panic trigger timestamp to on-scene officer check-in
            </p>
          </div>
          <span className="text-xs text-slate-400 font-mono shrink-0">
            Benchmark SLA Ceiling: 180s (3m 00s)
          </span>
        </div>

        <div className="space-y-4 pt-1">
          {latencies.map((item) => (
            <div key={item._id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">{item.siteName}</span>
                <span className="font-mono text-cyan-400 font-semibold">
                  {item.latencyFormatted}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.barColor}`}
                  style={{ width: `${item.barPercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority 1 Emergency Clearance Log Table */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              PRIORITY 1 EMERGENCY INCIDENT CLEARANCE LOG
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Immutable chronological incident event transcript
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <ReuseSearchInput
              placeholder="Search by site, officer, notes..."
              setSearch={setSearch}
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
          data={incidentLogs}
          columns={columns}
          pagination={incidentLogs.length > limit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={limit}
          total={incidentLogs.length}
        />
      </div>
    </div>
  );
};

export default SecurityEmergencyResponseTab;

