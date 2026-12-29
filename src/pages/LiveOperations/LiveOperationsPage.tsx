import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { toast } from "sonner";
import LiveOperationsHeader from "@/Components/Dashboard/LiveOperations/LiveOperationsHeader";
import PriorityAlertQueue, { QueueFilters, QueueTab } from "@/Components/Dashboard/LiveOperations/PriorityAlertQueue";
import TacticalGeofenceMap from "@/Components/Dashboard/LiveOperations/TacticalGeofenceMap";
import IncidentDetailPanel from "@/Components/Dashboard/LiveOperations/IncidentDetailPanel";
import SosDetailPanel from "@/Components/Dashboard/LiveOperations/SosDetailPanel";
import AssignGuardModal from "@/Components/Dashboard/LiveOperations/AssignGuardModal";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { incidentToAlert, sosToAlert } from "@/Components/Dashboard/LiveOperations/alertMappers";
import { personName } from "@/utils/personName";
import {
  IIncident,
  IPanicAlert,
  IPriorityAlert,
  TIncidentStatusFilter,
  TSosStatusFilter,
} from "@/types";
import {
  useAssignIncidentGuardMutation,
  useDispatchSosMutation,
  useGetAdminIncidentsQuery,
  useGetPanicAlertQuery,
  useGetPanicAlertsQuery,
  useResolveIncidentMutation,
  useResolveSosMutation,
} from "@/redux/features/liveOperations/liveOperationsApi";
import { AssignGuardFormValues } from "@/schemas/liveOperations.schema";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { cn } from "@/lib/utils";

const PER_PAGE = 12;
const POLL_MS = 30_000;
/** An open SOS is polled faster: the resident can move, mute or stop their audio at any moment. */
const OPEN_SOS_POLL_MS = 5_000;
const OVERVIEW_ARGS = { page: 1, per_page: PER_PAGE };

const INCIDENT_STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const SOS_STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "dispatched", label: "Dispatched" },
  { value: "resolved", label: "Resolved" },
  { value: "cancelled", label: "Cancelled" },
];

const EMPTY_ASSIGN_DEFAULTS: AssignGuardFormValues = {
  guardId: "",
  assignedUnit: "",
  assignedOfficer: "",
  assignedOfficerNumber: "",
  etaMinutes: "",
};

type AssignTarget = { mode: "incident"; incident: IIncident } | { mode: "sos"; sos: IPanicAlert };
type ResolveTarget = { mode: "incident" | "sos"; id: number; label: string };

const runLayoutTransition = (update: () => void) => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof document.startViewTransition !== "function" || reduceMotion) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
};

const isOpenSos = (sos: IPanicAlert) => sos.status === "active" || sos.status === "dispatched";

const LiveOperationsPage = () => {
  const [mapMode, setMapMode] = useState<"vector" | "satellite">("vector");
  const [tab, setTab] = useState<QueueTab>("ALL");
  const [selectedAlert, setSelectedAlert] = useState<IPriorityAlert | null>(null);

  const [incidentStatus, setIncidentStatus] = useState<TIncidentStatusFilter>("all");
  const [incidentSearch, setIncidentSearch] = useState("");
  const [incidentPage, setIncidentPage] = useState(1);
  const [sosStatus, setSosStatus] = useState<TSosStatusFilter>("all");
  const [sosPage, setSosPage] = useState(1);

  const [assignTarget, setAssignTarget] = useState<AssignTarget | null>(null);
  const [resolveTarget, setResolveTarget] = useState<ResolveTarget | null>(null);
  const [isResolving, setIsResolving] = useState(false);

  const sosOverview = useGetPanicAlertsQuery(OVERVIEW_ARGS, { pollingInterval: POLL_MS });
  const incidentOverview = useGetAdminIncidentsQuery(OVERVIEW_ARGS, { pollingInterval: POLL_MS });
  const sosTab = useGetPanicAlertsQuery(
    { page: sosPage, per_page: PER_PAGE, status: sosStatus === "all" ? undefined : sosStatus },
    { pollingInterval: POLL_MS, skip: tab !== "SOS" }
  );
  const incidentTab = useGetAdminIncidentsQuery(
    {
      page: incidentPage,
      per_page: PER_PAGE,
      status: incidentStatus === "all" ? undefined : incidentStatus,
      search: incidentSearch.trim() || undefined,
    },
    { pollingInterval: POLL_MS, skip: tab !== "INCIDENT" }
  );

  // Shares its cache entry with SosDetailPanel, so the panel, the map and the queue all follow this poll.
  const selectedSosId = selectedAlert?.sosId;
  const selectedSos = useGetPanicAlertQuery(selectedSosId ?? 0, {
    skip: !selectedSosId,
    pollingInterval: selectedAlert?.isClosed ? 0 : OPEN_SOS_POLL_MS,
  }).currentData?.data;

  const [assignIncidentGuard] = useAssignIncidentGuardMutation();
  const [dispatchSos] = useDispatchSosMutation();
  const [resolveIncident] = useResolveIncidentMutation();
  const [resolveSos] = useResolveSosMutation();

  const sosOverviewPage = sosOverview.currentData?.data;
  const incidentOverviewPage = incidentOverview.currentData?.data?.reports;
  const sosTabPage = sosTab.currentData?.data;
  const incidentTabPage = incidentTab.currentData?.data?.reports;

  // The API currently returns all-zero counts; only trust them when they cover the listed total.
  const rawCounts = incidentTab.currentData?.data?.counts ?? incidentOverview.currentData?.data?.counts;
  const incidentCounts =
    rawCounts && incidentOverviewPage && rawCounts.all >= incidentOverviewPage.total ? rawCounts : undefined;

  const sosById = new Map([...(sosOverviewPage?.data ?? []), ...(sosTabPage?.data ?? [])].map((s) => [s.id, s]));
  const incidentById = new Map(
    [...(incidentOverviewPage?.data ?? []), ...(incidentTabPage?.data ?? [])].map((i) => [i.id, i])
  );

  const queue = (() => {
    if (tab === "SOS") {
      return {
        alerts: (sosTabPage?.data ?? []).map(sosToAlert),
        total: sosTabPage?.total ?? 0,
        isLoading: sosTab.isFetching && !sosTab.currentData,
        isError: sosTab.isError && !sosTab.currentData,
        retry: () => void sosTab.refetch(),
      };
    }
    if (tab === "INCIDENT") {
      return {
        alerts: (incidentTabPage?.data ?? []).map(incidentToAlert),
        total: incidentTabPage?.total ?? 0,
        isLoading: incidentTab.isFetching && !incidentTab.currentData,
        isError: incidentTab.isError && !incidentTab.currentData,
        retry: () => void incidentTab.refetch(),
      };
    }
    return {
      alerts: [...(sosOverviewPage?.data ?? []).map(sosToAlert), ...(incidentOverviewPage?.data ?? []).map(incidentToAlert)],
      total: (sosOverviewPage?.total ?? 0) + (incidentOverviewPage?.total ?? 0),
      isLoading:
        (sosOverview.isFetching && !sosOverview.currentData) ||
        (incidentOverview.isFetching && !incidentOverview.currentData),
      isError: (sosOverview.isError && !sosOverview.currentData) || (incidentOverview.isError && !incidentOverview.currentData),
      retry: () => {
        void sosOverview.refetch();
        void incidentOverview.refetch();
      },
    };
  })();

  const filters: QueueFilters | undefined =
    tab === "SOS"
      ? {
          statusOptions: SOS_STATUS_OPTIONS,
          status: sosStatus,
          onStatusChange: (status) => {
            setSosStatus(status as TSosStatusFilter);
            setSosPage(1);
          },
          page: sosTabPage?.current_page ?? sosPage,
          lastPage: sosTabPage?.last_page ?? 1,
          onPageChange: setSosPage,
        }
      : tab === "INCIDENT"
        ? {
            statusOptions: INCIDENT_STATUS_OPTIONS,
            status: incidentStatus,
            onStatusChange: (status) => {
              setIncidentStatus(status as TIncidentStatusFilter);
              setIncidentPage(1);
            },
            counts: incidentCounts,
            onSearch: setIncidentSearch,
            page: incidentTabPage?.current_page ?? incidentPage,
            lastPage: incidentTabPage?.last_page ?? 1,
            onPageChange: setIncidentPage,
          }
        : undefined;

  const selectedSosAlert = selectedSos && sosToAlert(selectedSos);
  const alerts = selectedSosAlert
    ? queue.alerts.map((a) => (a._id === selectedSosAlert._id ? selectedSosAlert : a))
    : queue.alerts;
  const currentAlert = selectedAlert
    ? selectedSosAlert ?? alerts.find((a) => a._id === selectedAlert._id) ?? selectedAlert
    : null;
  // A status change can move the open alert out of the filtered queue; it must stay on the map.
  const mapAlerts =
    currentAlert && !alerts.some((a) => a._id === currentAlert._id) ? [currentAlert, ...alerts] : alerts;
  const isDetailOpen = !!currentAlert;
  const isMapOpen = !!currentAlert?.sosId;

  const openSosCount = (sosOverviewPage?.data ?? []).filter(isOpenSos).length;
  const openIncidentCount = incidentCounts
    ? incidentCounts.pending + incidentCounts.in_progress
    : (incidentOverviewPage?.data ?? []).filter((i) => i.status !== "completed").length;

  const assignDefaults = useMemo<AssignGuardFormValues>(() => {
    if (assignTarget?.mode === "incident") {
      const { incident } = assignTarget;
      return {
        guardId: incident.guard_id ? String(incident.guard_id) : "",
        assignedUnit: incident.assigned_unit ?? "",
        assignedOfficer: incident.assigned_officer ?? "",
        assignedOfficerNumber: incident.assigned_officer_number ?? "",
        etaMinutes: "",
      };
    }
    if (assignTarget?.mode === "sos") {
      const { sos } = assignTarget;
      return {
        guardId: sos.guard_id ? String(sos.guard_id) : "",
        assignedUnit: sos.patrol_unit ?? "",
        assignedOfficer: sos.responding_officer ?? "",
        assignedOfficerNumber: sos.patrol_phone ?? "",
        etaMinutes: sos.eta_minutes != null ? String(sos.eta_minutes) : "",
      };
    }
    return EMPTY_ASSIGN_DEFAULTS;
  }, [assignTarget]);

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

  const handleTabChange = (next: QueueTab) => {
    setTab(next);
    setIncidentSearch("");
    setIncidentPage(1);
    setSosPage(1);
  };

  const handleDispatchClick = (alert: IPriorityAlert) => {
    openAlert(alert);
    if (alert.type === "INCIDENT") {
      const incident = alert.incidentId ? incidentById.get(alert.incidentId) : undefined;
      if (incident) setAssignTarget({ mode: "incident", incident });
      return;
    }
    const sos = alert.sosId ? sosById.get(alert.sosId) : undefined;
    if (sos) setAssignTarget({ mode: "sos", sos });
  };

  const handleAssignSubmit = async (values: AssignGuardFormValues) => {
    if (!assignTarget) return false;
    if (assignTarget.mode === "incident") {
      const res = await tryCatchWrapper(
        assignIncidentGuard,
        {
          params: { id: assignTarget.incident.id },
          body: {
            guard_id: Number(values.guardId),
            assigned_unit: values.assignedUnit,
            assigned_officer: values.assignedOfficer,
            assigned_officer_number: values.assignedOfficerNumber,
          },
        },
        { toastLoadingMessage: "Assigning guard..." }
      );
      return !!res?.success;
    }
    const res = await tryCatchWrapper(
      dispatchSos,
      {
        params: { id: assignTarget.sos.id },
        body: {
          responding_officer: values.assignedOfficer,
          patrol_unit: values.assignedUnit,
          patrol_phone: values.assignedOfficerNumber,
          eta_minutes: Number(values.etaMinutes),
        },
      },
      { toastLoadingMessage: "Dispatching patrol unit..." }
    );
    return !!res?.success;
  };

  const handleResolveConfirm = async (target: ResolveTarget) => {
    const res = await tryCatchWrapper(
      target.mode === "incident" ? resolveIncident : resolveSos,
      { params: { id: target.id } },
      {
        toastLoadingMessage: target.mode === "incident" ? "Marking incident as completed..." : "Resolving SOS...",
        setLoading: setIsResolving,
      }
    );
    if (res?.success) setResolveTarget(null);
  };

  const assignModalCopy =
    assignTarget?.mode === "sos"
      ? {
          title: assignTarget.sos.dispatched_at ? "Update Dispatch" : "Dispatch Patrol Unit",
          subtitle: `${assignTarget.sos.alert_code} • ${personName(assignTarget.sos.user) || "Resident SOS"}`,
          submitLabel: assignTarget.sos.dispatched_at ? "Update Dispatch" : "Dispatch Unit",
        }
      : {
          title: "Assign Guard",
          subtitle: assignTarget ? `INC-${assignTarget.incident.id} • ${assignTarget.incident.classification}` : "",
          submitLabel: assignTarget?.incident.guard_id ? "Reassign Guard" : "Assign Guard",
        };

  return (
    <div className="min-h-screen bg-[#070e1e] text-slate-100 p-3 sm:p-5 lg:p-6 space-y-4">
      <LiveOperationsHeader
        activeIncidentsCount={openSosCount + openIncidentCount}
        mapMode={mapMode}
        setMapMode={setMapMode}
        showMapControls={isMapOpen}
        onSearchClick={() => toast.info("Geofence radar centered on Bernard Lodge sector")}
      />

      {/* Alert grid; opening an alert moves the queue left and reveals its details (SOS also gets the map) */}
      <div className={cn("grid gap-4 items-start", isDetailOpen && "grid-cols-1 lg:grid-cols-12")}>
        <div className={cn("flex flex-col", isDetailOpen && "lg:col-span-3")}>
          <PriorityAlertQueue
            alerts={alerts}
            totalCount={queue.total}
            tab={tab}
            onTabChange={handleTabChange}
            filters={filters}
            isLoading={queue.isLoading}
            isError={queue.isError}
            onRetry={queue.retry}
            selectedAlertId={currentAlert?._id ?? null}
            layout={isDetailOpen ? "list" : "grid"}
            onSelectAlert={openAlert}
            onDispatchClick={handleDispatchClick}
            onBackToGrid={handleBackToGrid}
          />
        </div>

        {currentAlert && (
          <>
            {isMapOpen && (
              <div className="lg:col-span-5 flex flex-col animate-in fade-in slide-in-from-right-8 duration-500 ease-out">
                <TacticalGeofenceMap
                  alerts={mapAlerts}
                  onSelectAlert={openAlert}
                  activeAlert={currentAlert}
                  mapMode={mapMode}
                  coordinatesGrid={currentAlert.gpsLabel ?? "No GPS coordinates for this alert"}
                />
              </div>
            )}

            <div
              className={cn(
                "space-y-4 animate-in fade-in slide-in-from-right-12 duration-700 ease-out",
                isMapOpen ? "lg:col-span-4" : "lg:col-span-9"
              )}
            >
              {currentAlert.type === "INCIDENT" && currentAlert.incidentId ? (
                <IncidentDetailPanel
                  key={`incident-${currentAlert.incidentId}`}
                  incidentId={currentAlert.incidentId}
                  onAssignGuard={(incident) => setAssignTarget({ mode: "incident", incident })}
                  onResolve={(incident) =>
                    setResolveTarget({
                      mode: "incident",
                      id: incident.id,
                      label: `INC-${incident.id} • ${incident.classification}`,
                    })
                  }
                />
              ) : currentAlert.sosId ? (
                <SosDetailPanel
                  key={`sos-${currentAlert.sosId}`}
                  sosId={currentAlert.sosId}
                  onDispatch={(sos) => setAssignTarget({ mode: "sos", sos })}
                  onResolve={(sos) =>
                    setResolveTarget({
                      mode: "sos",
                      id: sos.id,
                      label: `${sos.alert_code} • ${personName(sos.user) || "Resident SOS"}`,
                    })
                  }
                />
              ) : null}
            </div>
          </>
        )}
      </div>

      <AssignGuardModal
        key={assignTarget?.mode ?? "incident"}
        open={!!assignTarget}
        onClose={() => setAssignTarget(null)}
        mode={assignTarget?.mode ?? "incident"}
        title={assignModalCopy.title}
        subtitle={assignModalCopy.subtitle}
        defaults={assignDefaults}
        submitLabel={assignModalCopy.submitLabel}
        onSubmit={handleAssignSubmit}
      />

      <ConfirmModal<ResolveTarget>
        open={!!resolveTarget}
        onCancel={() => setResolveTarget(null)}
        currentRecord={resolveTarget}
        onConfirm={handleResolveConfirm}
        title={resolveTarget?.mode === "sos" ? "Mark SOS as resolved?" : "Mark incident as completed?"}
        description={resolveTarget ? `${resolveTarget.label} will be closed.` : undefined}
        confirmText={resolveTarget?.mode === "sos" ? "Mark as Resolved" : "Mark as Completed"}
        cancelText="Cancel"
        variant="success"
        iconPreset="accept"
        loading={isResolving}
      />
    </div>
  );
};

export default LiveOperationsPage;
