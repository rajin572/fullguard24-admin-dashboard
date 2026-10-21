import { useState } from "react";
import CommandCentreHeader from "@/Components/Dashboard/CommandCentre/CommandCentreHeader";
import CommandCentreStats from "@/Components/Dashboard/CommandCentre/CommandCentreStats";
import UrgentAlertBanner from "@/Components/Dashboard/CommandCentre/UrgentAlertBanner";
import ContractedSitesFleet from "@/Components/Dashboard/CommandCentre/ContractedSitesFleet";
import VigilancePatrolReadiness from "@/Components/Dashboard/CommandCentre/VigilancePatrolReadiness";
import LiveAlertQueue from "@/Components/Dashboard/CommandCentre/LiveAlertQueue";
import OperatorConsoleShortcuts from "@/Components/Dashboard/CommandCentre/OperatorConsoleShortcuts";
import SiteDrillDownModal from "@/Components/Dashboard/CommandCentre/SiteDrillDownModal/SiteDrillDownModal";
import OfficerDetailModal from "@/Components/Dashboard/CommandCentre/OfficerDetailModal/OfficerDetailModal";
import OfficerTranscriptModal from "@/Components/Dashboard/CommandCentre/OfficerTranscriptModal/OfficerTranscriptModal";
import EmergencyDispatchModal from "@/Components/Dashboard/CommandCentre/EmergencyDispatchModal";
import TacticalMapModal from "@/Components/Dashboard/CommandCentre/TacticalMapModal";
import {
  MOCK_METRICS,
  MOCK_SITES,
  MOCK_ALERTS,
  MOCK_SITE_DETAILS,
  MOCK_OFFICER_JEROME,
} from "@/Components/Dashboard/CommandCentre/mockData";
import {
  IEstateSite,
  ILiveAlert,
  IGuardDeployed,
  ISiteDetails,
  IOfficerDetail,
} from "@/types";
// Prepared Redux API hooks for real integration:
// import {
//   useGetCommandCentreMetricsQuery,
//   useGetContractedSitesQuery,
//   useGetLiveAlertQueueQuery,
// } from "@/redux/features/commandCentre/commandCentreApi";

const CommandCentrePage = () => {
  // TODO: wire to useGetCommandCentreMetricsQuery, useGetContractedSitesQuery, useGetLiveAlertQueueQuery once the endpoints exist.
  /*
  const { data: metricsData } = useGetCommandCentreMetricsQuery();
  const { data: sitesData } = useGetContractedSitesQuery();
  const { data: alertsData } = useGetLiveAlertQueueQuery();
  const metrics = metricsData?.data || MOCK_METRICS;
  const sites = sitesData?.data || MOCK_SITES;
  const alerts = alertsData?.data || MOCK_ALERTS;
  */
  const metrics = MOCK_METRICS;
  const sites = MOCK_SITES;
  const alerts = MOCK_ALERTS;

  // Modals state
  const [selectedSite, setSelectedSite] = useState<ISiteDetails>(MOCK_SITE_DETAILS);
  const [isSiteModalOpen, setIsSiteModalOpen] = useState(false);

  const [selectedOfficer, setSelectedOfficer] = useState<IOfficerDetail>(MOCK_OFFICER_JEROME);
  const [isOfficerModalOpen, setIsOfficerModalOpen] = useState(false);

  const [isTranscriptModalOpen, setIsTranscriptModalOpen] = useState(false);
  const [isEmergencyDispatchOpen, setIsEmergencyDispatchOpen] = useState(false);
  const [isTacticalMapOpen, setIsTacticalMapOpen] = useState(false);

  // Dynamic dispatch target
  const [dispatchSiteName, setDispatchSiteName] = useState("Phoenix Park Village 1");
  const [dispatchAlertTitle, setDispatchAlertTitle] = useState("Priority 1 Resident SOS (Lot 204)");

  // Handlers
  const handleDrillDown = (_site: IEstateSite) => {
    setSelectedSite(MOCK_SITE_DETAILS);
    setIsSiteModalOpen(true);
  };

  const handleSelectGuard = (_guard: IGuardDeployed) => {
    setSelectedOfficer(MOCK_OFFICER_JEROME);
    setIsOfficerModalOpen(true);
  };

  const handleViewOfficerDetails = (_officerId: string) => {
    setSelectedOfficer(MOCK_OFFICER_JEROME);
    setIsOfficerModalOpen(true);
  };

  const handleOpenEmergencyDispatch = () => {
    setDispatchSiteName("Phoenix Park Village 1");
    setDispatchAlertTitle("General Emergency Protocol");
    setIsEmergencyDispatchOpen(true);
  };

  const handleTakeDispatchControl = () => {
    setDispatchSiteName("Phoenix Park Village 1");
    setDispatchAlertTitle("Priority 1 Resident SOS — Lot 204 (Mrs. Cynthia Forbes)");
    setIsEmergencyDispatchOpen(true);
  };

  const handleDispatchAlert = (alert: ILiveAlert) => {
    setDispatchSiteName(alert.siteName);
    setDispatchAlertTitle(`${alert.type} - ${alert.location}`);
    setIsEmergencyDispatchOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070e1e] text-slate-100 p-4 sm:p-6 lg:p-7 space-y-5">
      {/* 1. Header */}
      <CommandCentreHeader
        onOpenEmergencyDispatch={handleOpenEmergencyDispatch}
        onOpenTacticalMap={() => setIsTacticalMapOpen(true)}
      />

      {/* 2. Top Metric Statistics (8 Cards) */}
      <CommandCentreStats metrics={metrics} />

      {/* 3. Urgent SOS Alert Banner */}
      <UrgentAlertBanner onTakeDispatchControl={handleTakeDispatchControl} />

      {/* 4. Main 2-Column Operational Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column (Fleet status & Vigilance readiness) - 8 cols */}
        <div className="lg:col-span-8 space-y-5">
          <ContractedSitesFleet
            sites={sites}
            onDrillDown={handleDrillDown}
            onViewAllSites={() => {
              setSelectedSite(MOCK_SITE_DETAILS);
              setIsSiteModalOpen(true);
            }}
          />

          <VigilancePatrolReadiness metrics={metrics} />
        </div>

        {/* Right Column (Live Alert Queue & Shortcuts) - 4 cols */}
        <div className="lg:col-span-4 space-y-5">
          <LiveAlertQueue
            alerts={alerts}
            onDispatchAlert={handleDispatchAlert}
            onViewAllQueue={() => {
              setDispatchSiteName("Phoenix Park Village 1");
              setDispatchAlertTitle("Live Alert Escalation Queue");
              setIsEmergencyDispatchOpen(true);
            }}
          />

          <OperatorConsoleShortcuts />
        </div>
      </div>

      {/* Modals */}
      {/* 1. Site Drill Down Modal (Overview, Guards, Qualifications, Incidents, Standing Orders, Contract) */}
      <SiteDrillDownModal
        open={isSiteModalOpen}
        onClose={() => setIsSiteModalOpen(false)}
        site={selectedSite}
        onSelectGuard={handleSelectGuard}
        onViewOfficerDetails={handleViewOfficerDetails}
      />

      {/* 2. Officer Detail Modal (Overview, Qualifications, Device, Performance) */}
      <OfficerDetailModal
        open={isOfficerModalOpen}
        onClose={() => setIsOfficerModalOpen(false)}
        officer={selectedOfficer}
        onOpenTranscript={() => setIsTranscriptModalOpen(true)}
      />

      {/* 3. Official Regulatory Training Transcript Modal */}
      <OfficerTranscriptModal
        open={isTranscriptModalOpen}
        onClose={() => setIsTranscriptModalOpen(false)}
        transcript={selectedOfficer.transcript}
      />

      {/* 4. Emergency Dispatch Modal */}
      <EmergencyDispatchModal
        open={isEmergencyDispatchOpen}
        onClose={() => setIsEmergencyDispatchOpen(false)}
        defaultSiteName={dispatchSiteName}
        defaultAlertTitle={dispatchAlertTitle}
      />

      {/* 5. Tactical Map Modal */}
      <TacticalMapModal
        open={isTacticalMapOpen}
        onClose={() => setIsTacticalMapOpen(false)}
      />
    </div>
  );
};

export default CommandCentrePage;

