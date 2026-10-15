import { useState, useEffect } from "react";
import LiveOperationsHeader from "@/Components/Dashboard/LiveOperations/LiveOperationsHeader";
import PriorityAlertQueue from "@/Components/Dashboard/LiveOperations/PriorityAlertQueue";
import TacticalGeofenceMap from "@/Components/Dashboard/LiveOperations/TacticalGeofenceMap";
import ActiveIncidentDossier from "@/Components/Dashboard/LiveOperations/ActiveIncidentDossier";
import AvailableRespondersList from "@/Components/Dashboard/LiveOperations/AvailableRespondersList";
import DispatcherTacticalLog from "@/Components/Dashboard/LiveOperations/DispatcherTacticalLog";
import EmergencySignoffModal from "@/Components/Dashboard/LiveOperations/EmergencySignoffModal";
import DirectCallModal from "@/Components/Dashboard/LiveOperations/DirectCallModal";
import {
  DUMMY_PRIORITY_ALERTS,
  DUMMY_ACTIVE_INCIDENT,
  DUMMY_INCIDENTS_BY_ALERT_ID,
  DUMMY_LIVE_OPERATIONS_DATA,
} from "@/Components/Dashboard/LiveOperations/mockData";
import {
  IPriorityAlert,
  IQualifiedResponder,
  IDispatchLogEntry,
} from "@/types";
import { toast } from "sonner";
// import { useGetLiveOperationsDataQuery } from "@/redux/features/liveOperations/liveOperationsApi";

const LiveOperationsPage = () => {
  const [mapMode, setMapMode] = useState<"vector" | "satellite">("vector");
  const [selectedAlertId, setSelectedAlertId] = useState<string>("alt-1");
  const [isSignoffModalOpen, setIsSignoffModalOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [activeResponderForCall, setActiveResponderForCall] =
    useState<IQualifiedResponder | null>(null);

  const [alerts, setAlerts] = useState<IPriorityAlert[]>(DUMMY_PRIORITY_ALERTS);

  const currentAlert =
    alerts.find((a) => a._id === selectedAlertId) || alerts[0];

  const currentDossier =
    DUMMY_INCIDENTS_BY_ALERT_ID[selectedAlertId] || DUMMY_ACTIVE_INCIDENT;

  const [responders, setResponders] = useState<IQualifiedResponder[]>(
    currentDossier.responders
  );

  const [logs, setLogs] = useState<IDispatchLogEntry[]>(
    currentDossier.auditLogs
  );

  // Sync responders and logs when selected alert changes
  useEffect(() => {
    const nextDossier =
      DUMMY_INCIDENTS_BY_ALERT_ID[selectedAlertId] || DUMMY_ACTIVE_INCIDENT;
    setResponders(nextDossier.responders);
    setLogs(nextDossier.auditLogs);
  }, [selectedAlertId]);

  // Verified integration hook prepared for real API
  // TODO: wire to useGetLiveOperationsDataQuery once the endpoint exists.
  /*
  const { data: apiData } = useGetLiveOperationsDataQuery();
  const apiAlerts = apiData?.data?.alerts ?? DUMMY_PRIORITY_ALERTS;
  const apiDossier = apiData?.data?.activeIncident ?? DUMMY_ACTIVE_INCIDENT;
  const coordinatesGrid = apiData?.data?.coordinatesGrid ?? DUMMY_LIVE_OPERATIONS_DATA.coordinatesGrid;
  */

  const coordinatesGrid = DUMMY_LIVE_OPERATIONS_DATA.coordinatesGrid;

  const handleSelectAlert = (alert: IPriorityAlert) => {
    setSelectedAlertId(alert._id);
  };

  const handleDispatchClick = (alert: IPriorityAlert) => {
    setSelectedAlertId(alert._id);
    toast.info(`Dispatching tactical response unit for ${alert.eventCode}`);
  };

  const handleAssignUnit = (responder: IQualifiedResponder) => {
    setResponders((prev) =>
      prev.map((r) =>
        r._id === responder._id ? { ...r, isAssigned: true } : r
      )
    );
    const now = new Date();
    const timestamp = now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setLogs((prev) => [
      ...prev,
      {
        id: `log-${Date.now()}`,
        timestamp,
        message: `${responder.name} assigned as tactical backup unit`,
      },
    ]);
    toast.success(`${responder.name} assigned as primary response unit`);
  };

  const handleDirectCall = (responder: IQualifiedResponder) => {
    setActiveResponderForCall(responder);
    setIsCallModalOpen(true);
  };

  const handleAddLog = (message: string) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setLogs((prev) => [
      ...prev,
      {
        id: `log-${Date.now()}`,
        timestamp,
        message,
      },
    ]);
  };

  const handleSignoffSuccess = () => {
    setAlerts((prev) =>
      prev.map((a) =>
        a._id === selectedAlertId ? { ...a, status: "Resolved" } : a
      )
    );
    toast.success("Active emergency resolved and cleared from priority queue");
  };

  return (
    <div className="min-h-screen bg-[#070e1e] text-slate-100 p-3 sm:p-5 lg:p-6 space-y-4">
      {/* Top Header */}
      <LiveOperationsHeader
        activeIncidentsCount={alerts.filter((a) => a.status !== "Resolved").length}
        mapMode={mapMode}
        setMapMode={setMapMode}
        onSearchClick={() =>
          toast.info("Geofence radar centered on Bernard Lodge sector")
        }
      />

      {/* 3-Column Tactical Operations Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Column 1: Priority Alert Queue (Left: 3 cols) */}
        <div className="lg:col-span-3 xl:col-span-3 flex flex-col">
          <PriorityAlertQueue
            alerts={alerts}
            selectedAlertId={selectedAlertId}
            onSelectAlert={handleSelectAlert}
            onDispatchClick={handleDispatchClick}
          />
        </div>

        {/* Column 2: Tactical Geofence Map (Center: 5 cols) */}
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col">
          <TacticalGeofenceMap
            coordinatesGrid={coordinatesGrid}
            activeAlert={currentAlert}
            mapMode={mapMode}
          />
        </div>

        {/* Column 3: Incident Dossier & Dispatch Controls (Right: 4 cols) */}
        <div className="lg:col-span-4 xl:col-span-4 space-y-4">
          {/* Active Incident Dossier & Workflow */}
          <ActiveIncidentDossier dossier={currentDossier} />

          {/* Available Qualified Responders */}
          <AvailableRespondersList
            responders={responders}
            onAssignUnit={handleAssignUnit}
            onDirectCall={handleDirectCall}
          />

          {/* Dispatcher Tactical Log with Inline Form & Emergency Resolve CTA */}
          <DispatcherTacticalLog
            logs={logs}
            onAddLog={handleAddLog}
            onOpenSignoffModal={() => setIsSignoffModalOpen(true)}
          />
        </div>
      </div>

      {/* Emergency Verification & Sign-off Modal (Live Operations & Dispatch-1.png) */}
      <EmergencySignoffModal
        open={isSignoffModalOpen}
        onClose={() => setIsSignoffModalOpen(false)}
        eventCode={currentDossier.eventCode}
        onSignoffSuccess={handleSignoffSuccess}
      />

      {/* Tactical Direct Call Modal */}
      <DirectCallModal
        open={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        responder={activeResponderForCall}
      />
    </div>
  );
};

export default LiveOperationsPage;
