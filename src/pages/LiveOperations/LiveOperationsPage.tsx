import { useState } from "react";
import { flushSync } from "react-dom";
import LiveOperationsHeader from "@/Components/Dashboard/LiveOperations/LiveOperationsHeader";
import PriorityAlertQueue from "@/Components/Dashboard/LiveOperations/PriorityAlertQueue";
import TacticalGeofenceMap from "@/Components/Dashboard/LiveOperations/TacticalGeofenceMap";
import ActiveIncidentDossier from "@/Components/Dashboard/LiveOperations/ActiveIncidentDossier";
import AvailableRespondersList from "@/Components/Dashboard/LiveOperations/AvailableRespondersList";
import DispatcherTacticalLog from "@/Components/Dashboard/LiveOperations/DispatcherTacticalLog";
import EmergencySignoffModal from "@/Components/Dashboard/LiveOperations/EmergencySignoffModal";
import DirectCallModal from "@/Components/Dashboard/LiveOperations/DirectCallModal";
import IncidentDetailPanel from "@/Components/Dashboard/LiveOperations/IncidentDetailPanel";
import AssignGuardModal from "@/Components/Dashboard/LiveOperations/AssignGuardModal";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { incidentToAlert } from "@/Components/Dashboard/LiveOperations/incidentAlert";
import { DUMMY_SOS_ALERTS, DUMMY_SOS_DOSSIER } from "@/Components/Dashboard/LiveOperations/mockData";
import {
  IDispatchLogEntry,
  IIncident,
  IIncidentDetail,
  IPriorityAlert,
  IQualifiedResponder,
  TIncidentStatusFilter,
} from "@/types";
import {
  useGetAdminIncidentsQuery,
  useResolveIncidentMutation,
} from "@/redux/features/liveOperations/liveOperationsApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const INCIDENTS_PER_PAGE = 12;
const QUEUE_POLL_MS = 30_000;

const runLayoutTransition = (update: () => void) => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof document.startViewTransition !== "function" || reduceMotion) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
};

const timestampNow = () =>
  new Date().toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

const LiveOperationsPage = () => {
  const [mapMode, setMapMode] = useState<"vector" | "satellite">("vector");
  const [selectedAlert, setSelectedAlert] = useState<IPriorityAlert | null>(null);

  const [incidentStatus, setIncidentStatus] = useState<TIncidentStatusFilter>("all");
  const [incidentSearch, setIncidentSearch] = useState("");
  const [incidentPage, setIncidentPage] = useState(1);

  const [assignTarget, setAssignTarget] = useState<IIncident | null>(null);
  const [resolveTarget, setResolveTarget] = useState<IIncidentDetail | null>(null);
  const [isResolving, setIsResolving] = useState(false);

  const {
    currentData: incidentsData,
    isFetching: isIncidentsFetching,
    isError: isIncidentsError,
    refetch: refetchIncidents,
  } = useGetAdminIncidentsQuery(
    {
      page: incidentPage,
      per_page: INCIDENTS_PER_PAGE,
      status: incidentStatus === "all" ? undefined : incidentStatus,
      search: incidentSearch.trim() || undefined,
    },
    { pollingInterval: QUEUE_POLL_MS, refetchOnMountOrArgChange: true }
  );
  const [resolveIncident] = useResolveIncidentMutation();

  const incidentReports = incidentsData?.data?.reports;
  const rawCounts = incidentsData?.data?.counts;
  // The API currently returns all-zero counts; only trust them when they cover the listed total.
  const incidentCounts =
    rawCounts && incidentReports && rawCounts.all >= incidentReports.total ? rawCounts : undefined;
  const incidentAlerts = (incidentReports?.data ?? []).map(incidentToAlert);

  // TODO: wire SOS alerts to the SOS list endpoint once it exists (Postman "get all sos list").
  const [sosAlerts, setSosAlerts] = useState<IPriorityAlert[]>(DUMMY_SOS_ALERTS);
  const [responders, setResponders] = useState<IQualifiedResponder[]>(DUMMY_SOS_DOSSIER.responders);
  const [logs, setLogs] = useState<IDispatchLogEntry[]>(DUMMY_SOS_DOSSIER.auditLogs);
  const [isSignoffModalOpen, setIsSignoffModalOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [activeResponderForCall, setActiveResponderForCall] = useState<IQualifiedResponder | null>(null);

  const alerts = [...sosAlerts, ...incidentAlerts];
  const currentAlert = selectedAlert
    ? alerts.find((a) => a._id === selectedAlert._id) ?? selectedAlert
    : null;
  const isDetailOpen = !!currentAlert;

  const activeSosCount = sosAlerts.filter((a) => a.status !== "Resolved").length;
  const openIncidentCount = incidentCounts
    ? incidentCounts.pending + incidentCounts.in_progress
    : incidentAlerts.filter((a) => !a.isClosed).length;
  const activeIncidentsCount = activeSosCount + openIncidentCount;

  const openAlert = (alert: IPriorityAlert) => {
    if (isDetailOpen) {
      setSelectedAlert(alert);
      return;
    }
    runLayoutTransition(() => setSelectedAlert(alert));
  };

  const handleBackToGrid = () => {
    runLayoutTransition(() => setSelectedAlert(null));
  };

  const handleDispatchClick = (alert: IPriorityAlert) => {
    openAlert(alert);
    if (alert.type === "INCIDENT") {
      const incident = incidentReports?.data.find((i) => i.id === alert.incidentId);
      if (incident) setAssignTarget(incident);
      return;
    }
    toast.info(`Dispatching tactical response unit for ${alert.eventCode}`);
  };

  const handleIncidentStatusChange = (status: TIncidentStatusFilter) => {
    setIncidentStatus(status);
    setIncidentPage(1);
  };

  const handleResolveConfirm = async (incident: IIncidentDetail) => {
    const res = await tryCatchWrapper(
      resolveIncident,
      { params: { id: incident.id } },
      { toastLoadingMessage: "Marking incident as completed...", setLoading: setIsResolving }
    );
    if (res?.success) setResolveTarget(null);
  };

  const handleAssignUnit = (responder: IQualifiedResponder) => {
    setResponders((prev) => prev.map((r) => (r._id === responder._id ? { ...r, isAssigned: true } : r)));
    setLogs((prev) => [
      ...prev,
      { id: `log-${Date.now()}`, timestamp: timestampNow(), message: `${responder.name} assigned as tactical backup unit` },
    ]);
    toast.success(`${responder.name} assigned as primary response unit`);
  };

  const handleDirectCall = (responder: IQualifiedResponder) => {
    setActiveResponderForCall(responder);
    setIsCallModalOpen(true);
  };

  const handleAddLog = (message: string) => {
    setLogs((prev) => [...prev, { id: `log-${Date.now()}`, timestamp: timestampNow(), message }]);
  };

  const handleSignoffSuccess = () => {
    setSosAlerts((prev) => prev.map((a) => (a._id === currentAlert?._id ? { ...a, status: "Resolved" } : a)));
    toast.success("Active emergency resolved and cleared from priority queue");
  };

  return (
    <div className="min-h-screen bg-[#070e1e] text-slate-100 p-3 sm:p-5 lg:p-6 space-y-4">
      <LiveOperationsHeader
        activeIncidentsCount={activeIncidentsCount}
        mapMode={mapMode}
        setMapMode={setMapMode}
        showMapControls={isDetailOpen}
        onSearchClick={() => toast.info("Geofence radar centered on Bernard Lodge sector")}
      />

      {/* Alert grid; opening an alert moves the queue left and reveals map + details */}
      <div className={cn("grid gap-4 items-start", isDetailOpen && "grid-cols-1 lg:grid-cols-12")}>
        <div className={cn("flex flex-col", isDetailOpen && "lg:col-span-3")}>
          <PriorityAlertQueue
            alerts={alerts}
            totalCount={sosAlerts.length + (incidentReports?.total ?? 0)}
            selectedAlertId={currentAlert?._id ?? null}
            layout={isDetailOpen ? "list" : "grid"}
            incident={{
              status: incidentStatus,
              onStatusChange: handleIncidentStatusChange,
              counts: incidentCounts,
              onSearch: setIncidentSearch,
              page: incidentReports?.current_page ?? incidentPage,
              lastPage: incidentReports?.last_page ?? 1,
              onPageChange: setIncidentPage,
              isLoading: isIncidentsFetching && !incidentsData,
              isError: isIncidentsError && !incidentsData,
              onRetry: refetchIncidents,
            }}
            onSelectAlert={openAlert}
            onDispatchClick={handleDispatchClick}
            onBackToGrid={handleBackToGrid}
          />
        </div>

        {currentAlert && (
          <>
            <div className="lg:col-span-5 flex flex-col animate-in fade-in slide-in-from-right-8 duration-500 ease-out">
              <TacticalGeofenceMap activeAlert={currentAlert} mapMode={mapMode} />
            </div>

            <div className="lg:col-span-4 space-y-4 animate-in fade-in slide-in-from-right-12 duration-700 ease-out">
              {currentAlert.type === "INCIDENT" && currentAlert.incidentId ? (
                <IncidentDetailPanel
                  incidentId={currentAlert.incidentId}
                  onAssignGuard={setAssignTarget}
                  onResolve={setResolveTarget}
                />
              ) : (
                <>
                  <ActiveIncidentDossier dossier={DUMMY_SOS_DOSSIER} />
                  <AvailableRespondersList
                    responders={responders}
                    onAssignUnit={handleAssignUnit}
                    onDirectCall={handleDirectCall}
                  />
                  <DispatcherTacticalLog
                    logs={logs}
                    onAddLog={handleAddLog}
                    onOpenSignoffModal={() => setIsSignoffModalOpen(true)}
                  />
                </>
              )}
            </div>
          </>
        )}
      </div>

      <AssignGuardModal open={!!assignTarget} onClose={() => setAssignTarget(null)} incident={assignTarget} />

      <ConfirmModal<IIncidentDetail>
        open={!!resolveTarget}
        onCancel={() => setResolveTarget(null)}
        currentRecord={resolveTarget}
        onConfirm={handleResolveConfirm}
        title="Mark incident as completed?"
        description={
          resolveTarget ? `INC-${resolveTarget.id} • ${resolveTarget.classification} will be closed.` : undefined
        }
        confirmText="Mark as Completed"
        cancelText="Cancel"
        variant="success"
        iconPreset="accept"
        loading={isResolving}
      />

      <EmergencySignoffModal
        open={isSignoffModalOpen}
        onClose={() => setIsSignoffModalOpen(false)}
        eventCode={DUMMY_SOS_DOSSIER.eventCode}
        onSignoffSuccess={handleSignoffSuccess}
      />

      <DirectCallModal
        open={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        responder={activeResponderForCall}
      />
    </div>
  );
};

export default LiveOperationsPage;
