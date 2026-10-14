import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import SecurityVigilanceHeader, {
  SecurityVigilanceTabKey,
} from "@/Components/Dashboard/SecurityVigilance/SecurityVigilanceHeader";
import IncidentsTable from "@/Components/Dashboard/SecurityVigilance/Incidents/IncidentsTable";
import IncidentDetailsModal from "@/Components/Dashboard/SecurityVigilance/Incidents/IncidentDetailsModal";
import VigilanceStatsCards from "@/Components/Dashboard/SecurityVigilance/Vigilance/VigilanceStatsCards";
import VigilanceLogTable from "@/Components/Dashboard/SecurityVigilance/Vigilance/VigilanceLogTable";
import TriggerVigilanceModal from "@/Components/Dashboard/SecurityVigilance/Vigilance/TriggerVigilanceModal";
import PatrolToursGrid from "@/Components/Dashboard/SecurityVigilance/PatrolTours/PatrolToursGrid";
import PatrolTourDetailsModal from "@/Components/Dashboard/SecurityVigilance/PatrolTours/PatrolTourDetailsModal";
import StandingOrdersList from "@/Components/Dashboard/SecurityVigilance/StandingOrders/StandingOrdersList";
import DraftSopModal from "@/Components/Dashboard/SecurityVigilance/StandingOrders/DraftSopModal";
import {
  DUMMY_INCIDENTS,
  DUMMY_VIGILANCE_KPIS,
  DUMMY_VIGILANCE_LOGS,
  DUMMY_PATROL_TOURS,
  DUMMY_STANDING_ORDERS,
} from "@/Components/Dashboard/SecurityVigilance/mockData";
import {
  ISecurityIncidentItem,
  IPatrolTourItem,
  IStandingOrderItem,
} from "@/types";
// import {
//   useGetIncidentsQuery,
//   useGetVigilanceDataQuery,
//   useGetPatrolToursQuery,
//   useGetStandingOrdersQuery,
// } from "@/redux/features/securityVigilance/securityVigilanceApi";

const SecurityVigilancePage = () => {
  const [activeTab, setActiveTab] = useState<SecurityVigilanceTabKey>("incidents");

  // Modals state
  const [selectedIncident, setSelectedIncident] = useState<ISecurityIncidentItem | null>(null);
  const [isIncidentDetailsOpen, setIsIncidentDetailsOpen] = useState(false);

  const [isTriggerVigilanceOpen, setIsTriggerVigilanceOpen] = useState(false);

  const [selectedTour, setSelectedTour] = useState<IPatrolTourItem | null>(null);
  const [isTourDetailsOpen, setIsTourDetailsOpen] = useState(false);

  const [isDraftSopOpen, setIsDraftSopOpen] = useState(false);

  // Verified integration hooks prepared for real API
  // TODO: wire to useGetIncidentsQuery once the endpoint exists.
  /*
  const { data: incidentsData, isFetching: isFetchingIncidents } = useGetIncidentsQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const { data: vigilanceData, isFetching: isFetchingVigilance } = useGetVigilanceDataQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const { data: toursData, isFetching: isFetchingTours } = useGetPatrolToursQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );
  const { data: ordersData, isFetching: isFetchingOrders } = useGetStandingOrdersQuery(
    undefined,
    { refetchOnMountOrArgChange: true }
  );

  const incidents = incidentsData?.data?.data ?? DUMMY_INCIDENTS;
  const vigilanceKpis = vigilanceData?.data?.kpis ?? DUMMY_VIGILANCE_KPIS;
  const vigilanceLogs = vigilanceData?.data?.logs ?? DUMMY_VIGILANCE_LOGS;
  const patrolTours = toursData?.data?.data ?? DUMMY_PATROL_TOURS;
  const standingOrders = ordersData?.data?.data ?? DUMMY_STANDING_ORDERS;
  */

  // Design-only fallback data:
  const isFetching = false;
  const incidents = DUMMY_INCIDENTS;
  const vigilanceKpis = DUMMY_VIGILANCE_KPIS;
  const vigilanceLogs = DUMMY_VIGILANCE_LOGS;
  const patrolTours = DUMMY_PATROL_TOURS;
  const [standingOrders, setStandingOrders] = useState<IStandingOrderItem[]>(DUMMY_STANDING_ORDERS);

  const handleViewIncidentDetails = (incident: ISecurityIncidentItem) => {
    setSelectedIncident(incident);
    setIsIncidentDetailsOpen(true);
  };

  const handleSelectTour = (tour: IPatrolTourItem) => {
    setSelectedTour(tour);
    setIsTourDetailsOpen(true);
  };

  return (
    <PageWraper className="space-y-5 bg-[#030712] min-h-screen text-slate-100 p-4 md:p-6">
      {/* Header with 4 top tabs */}
      <SecurityVigilanceHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        incidentCount={incidents.length}
      />

      {isFetching ? (
        <div className="py-24 flex justify-center">
          <SpinLoader />
        </div>
      ) : (
        <>
          {/* Tab 1: Incidents */}
          {activeTab === "incidents" && (
            <div className="space-y-4">
              <IncidentsTable
                incidents={incidents}
                onViewDetails={handleViewIncidentDetails}
              />
            </div>
          )}

          {/* Tab 2: Vigilance Challenges */}
          {activeTab === "vigilance" && (
            <div className="space-y-5">
              <VigilanceStatsCards kpis={vigilanceKpis} />
              <VigilanceLogTable
                logs={vigilanceLogs}
                onDispatchCheck={() => setIsTriggerVigilanceOpen(true)}
              />
            </div>
          )}

          {/* Tab 3: Patrol Tours */}
          {activeTab === "tours" && (
            <div className="space-y-4">
              <PatrolToursGrid
                tours={patrolTours}
                onSelectTour={handleSelectTour}
              />
            </div>
          )}

          {/* Tab 4: Standing Orders */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              <StandingOrdersList
                orders={standingOrders}
                onDraftSop={() => setIsDraftSopOpen(true)}
              />
            </div>
          )}
        </>
      )}

      {/* Modals */}
      <IncidentDetailsModal
        open={isIncidentDetailsOpen}
        onClose={() => {
          setIsIncidentDetailsOpen(false);
          setSelectedIncident(null);
        }}
        incident={selectedIncident}
      />

      <TriggerVigilanceModal
        open={isTriggerVigilanceOpen}
        onClose={() => setIsTriggerVigilanceOpen(false)}
      />

      <PatrolTourDetailsModal
        open={isTourDetailsOpen}
        onClose={() => {
          setIsTourDetailsOpen(false);
          setSelectedTour(null);
        }}
        tour={selectedTour}
      />

      <DraftSopModal
        open={isDraftSopOpen}
        onClose={() => setIsDraftSopOpen(false)}
        onSuccess={(newSop) => {
          setStandingOrders((prev) => [
            ...prev,
            {
              _id: `sop-${Date.now()}`,
              code: newSop.sopCode,
              title: newSop.title,
              description: newSop.instructions,
              signedCount: 0,
              totalGuards: 14,
              category: newSop.category,
              reviewer: newSop.reviewer,
              version: newSop.version,
              instructions: newSop.instructions,
              requireDigitalSignature: newSop.requireDigitalSignature,
            },
          ]);
        }}
      />
    </PageWraper>
  );
};

export default SecurityVigilancePage;
