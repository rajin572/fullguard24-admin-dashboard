import { useState } from "react";
import { Download, Target, ShieldCheck, Award } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import { IReportsVigilanceKpis, IOfficerVigilanceScorecard } from "@/types";
import { DUMMY_VIGILANCE_KPIS, DUMMY_VIGILANCE_SCORECARDS } from "./mockData";
import { toast } from "sonner";

interface GuardFleetVigilanceTabProps {
  onPingTest: (officer: IOfficerVigilanceScorecard) => void;
}

const GuardFleetVigilanceTab = ({ onPingTest }: GuardFleetVigilanceTabProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const kpis: IReportsVigilanceKpis = DUMMY_VIGILANCE_KPIS;
  const rawScorecards: IOfficerVigilanceScorecard[] = DUMMY_VIGILANCE_SCORECARDS;
  const scorecards = search.length > 0
    ? rawScorecards.filter((s) =>
        s.officerName.toLowerCase().includes(search.toLowerCase()) ||
        s.officerCode.toLowerCase().includes(search.toLowerCase()) ||
        s.assignedPost.toLowerCase().includes(search.toLowerCase()) ||
        s.site.toLowerCase().includes(search.toLowerCase())
      )
    : rawScorecards;

  const handleExportCsv = () => {
    toast.success("Officer Fleet Vigilance & NFC Tour Scorecard exported (CSV)");
  };

  const columns: Column<IOfficerVigilanceScorecard>[] = [
    {
      header: "OFFICER NAME & ID",
      accessorKey: "officerName",
      render: (_, row) => (
        <div>
          <div className="font-semibold text-white text-xs">{row.officerName}</div>
          <div className="font-mono text-[11px] text-slate-400 mt-0.5">{row.officerCode}</div>
        </div>
      ),
    },
    {
      header: "ASSIGNED POST",
      accessorKey: "assignedPost",
      render: (_, row) => (
        <div>
          <div className="text-xs font-medium text-slate-200">{row.assignedPost}</div>
          <div className="text-[11px] text-slate-400">{row.site}</div>
        </div>
      ),
    },
    {
      header: "HANDHELD DEVICE",
      accessorKey: "handheldDevice",
      render: (_, row) => (
        <div>
          <div className="font-mono text-xs text-cyan-400">{row.handheldDevice}</div>
          <div className="text-[10px] text-slate-400">Battery {row.battery}</div>
        </div>
      ),
    },
    {
      header: "CHALLENGES PASSED",
      accessorKey: "challengesPassed",
      render: (_, row) => (
        <div>
          <div className="font-mono font-bold text-white text-xs">{row.challengesPassed}</div>
          <div className="text-[10px] text-emerald-400 font-mono">{row.challengesPercent}</div>
        </div>
      ),
    },
    {
      header: "AVG LATENCY",
      accessorKey: "avgLatency",
      render: (_, row) => (
        <span className="font-mono font-bold text-xs text-slate-200">
          {row.avgLatency}
        </span>
      ),
    },
    {
      header: "NFC TOUR SCANS",
      accessorKey: "nfcTourScans",
      render: (_, row) => (
        <span className="font-mono text-xs text-slate-300">{row.nfcTourScans}</span>
      ),
    },
    {
      header: "RELIABILITY RATING",
      accessorKey: "reliabilityRating",
      render: (_, row) => (
        <span
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold ${
            row.reliabilityRating === "Tier 1 Gold"
              ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
              : "bg-slate-500/10 text-slate-300 border border-slate-500/30"
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          {row.reliabilityRating}
        </span>
      ),
    },
    {
      header: "ACTION",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onPingTest(row)}
          className="h-7 px-2.5 text-xs bg-cyan-950/40 text-cyan-400 border-cyan-800/60 hover:bg-cyan-900/60 hover:text-cyan-200"
        >
          Ping Test
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Vigilance Pass Rate */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Vigilance Pass Rate</span>
            <Target className="w-4 h-4 text-emerald-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-2">
            {kpis.vigilancePassRate}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.passRateSubtext}
          </div>
        </div>

        {/* Card 2: Avg Touch */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Avg Touch Acknowledgment</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.avgTouchAcknowledgment}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {kpis.touchSubtext}
          </div>
        </div>

        {/* Card 3: NFC Checkpoint Adherence */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>NFC Checkpoint Adherence</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400 mt-2">
            {kpis.nfcCheckpointAdherence}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.adherenceSubtext}
          </div>
        </div>

        {/* Card 4: Circadian Low Compliance */}
        <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Circadian Low Compliance</span>
            <Target className="w-4 h-4 text-cyan-400/70" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-2">
            {kpis.circadianLowCompliance}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {kpis.circadianSubtext}
          </div>
        </div>
      </div>

      {/* Anti-Sleep Circadian Micro-Touch Protocol Overview Panel */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white tracking-wide">
                Anti-Sleep Circadian Micro-Touch Protocol Overview
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Automated silent dual-vibration challenges deployed to encrypted guard handheld terminals
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-400 shrink-0">
            • Active Dynamic Random Interval: 35s-55m
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {/* Box 1 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Circadian Vulnerability Hours
            </div>
            <div className="text-base font-bold font-mono text-white">
              02:00 - 05:30 AM
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Challenge frequency escalates to every 25 mins with biometric confirmation.
            </p>
          </div>

          {/* Box 2 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Escalation Tier 1 Timeout
            </div>
            <div className="text-base font-bold font-mono text-amber-400">
              30 Seconds
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Audible chime triggers on handheld terminal if tactile touch is not acknowledged.
            </p>
          </div>

          {/* Box 3 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Escalation Tier 2 Dispatch
            </div>
            <div className="text-base font-bold font-mono text-rose-400">
              60 Seconds
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Automatic Duress Alert ALT-VIG is piped directly to the Super Admin Dispatch console.
            </p>
          </div>
        </div>
      </div>

      {/* Table: OFFICER FLEET VIGILANCE & NFC TOUR SCORECARD */}
      <div className="rounded-xl border border-slate-800 bg-[#0d1525]/90 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              OFFICER FLEET VIGILANCE & NFC TOUR SCORECARD
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Individual guard response speed, tour compliance, and device battery telemetry
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <ReuseSearchInput
              placeholder="Search officer or post..."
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
          data={scorecards}
          columns={columns}
          pagination={scorecards.length > limit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={limit}
          total={scorecards.length}
        />
      </div>
    </div>
  );
};

export default GuardFleetVigilanceTab;
