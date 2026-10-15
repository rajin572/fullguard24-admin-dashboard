import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/Components/ui/button";
import SecurityEmergencyResponseTab from "@/Components/Dashboard/ReportsAnalytics/SecurityEmergencyResponseTab";
import GuardFleetVigilanceTab from "@/Components/Dashboard/ReportsAnalytics/GuardFleetVigilanceTab";
import ClientSlaPerformanceTab from "@/Components/Dashboard/ReportsAnalytics/ClientSlaPerformanceTab";
import PayrollHoursAuditTab from "@/Components/Dashboard/ReportsAnalytics/PayrollHoursAuditTab";

import ExecutiveDossierGeneratorModal from "@/Components/Dashboard/ReportsAnalytics/ExecutiveDossierGeneratorModal";
import ResidentSosDossierModal from "@/Components/Dashboard/ReportsAnalytics/ResidentSosDossierModal";
import InstantTacticalChallengeModal from "@/Components/Dashboard/ReportsAnalytics/InstantTacticalChallengeModal";
import SlaComplianceCertificateModal from "@/Components/Dashboard/ReportsAnalytics/SlaComplianceCertificateModal";
import PostManningAuditSlipModal from "@/Components/Dashboard/ReportsAnalytics/PostManningAuditSlipModal";

import {
  IPriority1IncidentLog,
  IOfficerVigilanceScorecard,
  ICommunitySlaMatrixItem,
  IPostManningReconciliation,
} from "@/types";

// Real API integration stubs (ready to be uncommented):
// import {
//   useGetReportsAnalyticsOverviewQuery,
// } from "@/redux/features/reportsAnalytics/reportsAnalyticsApi";

type TabKey = "security" | "vigilance" | "sla" | "payroll";

const ReportsAnalyticsPage = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("security");

  // Modals state
  const [executiveModalOpen, setExecutiveModalOpen] = useState(false);

  const [selectedIncident, setSelectedIncident] = useState<IPriority1IncidentLog | null>(null);
  const [incidentModalOpen, setIncidentModalOpen] = useState(false);

  const [selectedOfficer, setSelectedOfficer] = useState<IOfficerVigilanceScorecard | null>(null);
  const [tacticalModalOpen, setTacticalModalOpen] = useState(false);

  const [selectedCommunity, setSelectedCommunity] = useState<ICommunitySlaMatrixItem | null>(null);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);

  const [selectedAuditItem, setSelectedAuditItem] = useState<IPostManningReconciliation | null>(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  // Real API hooks (commented out until endpoint is live)
  // const { data, isFetching } = useGetReportsAnalyticsOverviewQuery();
  // TODO: wire to useGetReportsAnalyticsOverviewQuery once the endpoint exists.

  const handleInspectIncident = (incident: IPriority1IncidentLog) => {
    setSelectedIncident(incident);
    setIncidentModalOpen(true);
  };

  const handlePingTest = (officer: IOfficerVigilanceScorecard) => {
    setSelectedOfficer(officer);
    setTacticalModalOpen(true);
  };

  const handleOpenCertificate = (community: ICommunitySlaMatrixItem) => {
    setSelectedCommunity(community);
    setCertificateModalOpen(true);
  };

  const handleOpenAuditSlip = (item: IPostManningReconciliation) => {
    setSelectedAuditItem(item);
    setAuditModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              BUSINESS INTELLIGENCE & TELEMETRY
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Reports & Operational Analytics
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Exportable compliance dossiers, patrol tour metrics, and incident SLA analytics
          </p>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
          <Button
            type="button"
            onClick={() => setExecutiveModalOpen(true)}
            className="h-9 px-3.5 text-xs bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            <Download className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
            Generate Executive Report
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-slate-800/60">
        <button
          type="button"
          onClick={() => setActiveTab("security")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "security"
              ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Security & Emergency Response
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("vigilance")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "vigilance"
              ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Guard Fleet Vigilance
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("sla")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "sla"
              ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Client SLA Performance
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("payroll")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === "payroll"
              ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
          }`}
        >
          Payroll & Hours Audit
        </button>
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === "security" && (
          <SecurityEmergencyResponseTab onInspectIncident={handleInspectIncident} />
        )}
        {activeTab === "vigilance" && (
          <GuardFleetVigilanceTab onPingTest={handlePingTest} />
        )}
        {activeTab === "sla" && (
          <ClientSlaPerformanceTab onOpenCertificate={handleOpenCertificate} />
        )}
        {activeTab === "payroll" && (
          <PayrollHoursAuditTab onOpenAuditSlip={handleOpenAuditSlip} />
        )}
      </div>

      {/* Modals */}
      <ExecutiveDossierGeneratorModal
        open={executiveModalOpen}
        onClose={() => setExecutiveModalOpen(false)}
      />

      <ResidentSosDossierModal
        open={incidentModalOpen}
        onClose={() => {
          setIncidentModalOpen(false);
          setSelectedIncident(null);
        }}
        incident={selectedIncident}
      />

      <InstantTacticalChallengeModal
        open={tacticalModalOpen}
        onClose={() => {
          setTacticalModalOpen(false);
          setSelectedOfficer(null);
        }}
        officer={selectedOfficer}
      />

      <SlaComplianceCertificateModal
        open={certificateModalOpen}
        onClose={() => {
          setCertificateModalOpen(false);
          setSelectedCommunity(null);
        }}
        community={selectedCommunity}
      />

      <PostManningAuditSlipModal
        open={auditModalOpen}
        onClose={() => {
          setAuditModalOpen(false);
          setSelectedAuditItem(null);
        }}
        auditItem={selectedAuditItem}
      />
    </div>
  );
};

export default ReportsAnalyticsPage;

