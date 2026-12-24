import { IIncident, IPanicAlert, IPriorityAlert, TIncidentStatus, TSosStatus } from "@/types";
import { formatLastActive } from "@/utils/activityTime";

export const INCIDENT_STATUS_LABEL: Record<TIncidentStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

const severityByCategory: Record<string, IPriorityAlert["severity"]> = {
  critical: "critical",
  high: "critical",
  medium: "high",
};

export const incidentLocation = (incident: Pick<IIncident, "resident" | "location_details">) =>
  [incident.resident?.lot_number && `Lot ${incident.resident.lot_number}`, incident.location_details]
    .filter(Boolean)
    .join(" • ") || "Location not provided";

export const incidentToAlert = (incident: IIncident): IPriorityAlert => ({
  _id: `incident-${incident.id}`,
  eventCode: `INC-${incident.id}`,
  type: "INCIDENT",
  incidentId: incident.id,
  isClosed: incident.status === "completed",
  siteName: incident.classification,
  location: incidentLocation(incident),
  description: incident.details ?? "",
  status: INCIDENT_STATUS_LABEL[incident.status] ?? incident.status,
  timeAgo: formatLastActive(incident.created_at),
  severity: severityByCategory[incident.category?.toLowerCase()] ?? "warning",
  assignedOfficer:
    [incident.assigned_officer, incident.assigned_unit].filter(Boolean).join(" • ") || undefined,
});

export const SOS_STATUS_LABEL: Record<TSosStatus, string> = {
  active: "Active",
  dispatched: "Dispatched",
  resolved: "Resolved",
  cancelled: "Cancelled",
};

const sosSeverity: Partial<Record<TSosStatus, IPriorityAlert["severity"]>> = {
  active: "critical",
  dispatched: "high",
};

export const personName = (person?: { first_name: string; last_name: string } | null) =>
  [person?.first_name, person?.last_name].filter(Boolean).join(" ");

export const sosLot = (sos: Pick<IPanicAlert, "lot_number" | "resident">) =>
  sos.lot_number ?? sos.resident?.lot_number ?? null;

export const sosResponseSummary = (sos: IPanicAlert) =>
  [sos.responding_officer, sos.patrol_unit, sos.eta_minutes != null && `ETA ${sos.eta_minutes} min`]
    .filter(Boolean)
    .join(" • ");

export const gpsLabel = (latitude: number | null, longitude: number | null) =>
  latitude == null || longitude == null
    ? undefined
    : `${Math.abs(latitude).toFixed(4)}° ${latitude >= 0 ? "N" : "S"}, ${Math.abs(longitude).toFixed(4)}° ${longitude >= 0 ? "E" : "W"}`;

export const sosToAlert = (sos: IPanicAlert): IPriorityAlert => {
  const lot = sosLot(sos);
  const response = sosResponseSummary(sos);
  const isClosed = sos.status === "resolved" || sos.status === "cancelled";
  return {
    _id: `sos-${sos.id}`,
    eventCode: sos.alert_code,
    type: "RESIDENT SOS",
    sosId: sos.id,
    isClosed,
    siteName: personName(sos.user) || sos.alert_code,
    location: [lot && `Lot ${lot}`, sos.alert_code].filter(Boolean).join(" • "),
    description: response
      ? `Responding: ${response}`
      : isClosed
        ? `${SOS_STATUS_LABEL[sos.status]} without dispatch.`
        : `Awaiting dispatch.${sos.is_audio_streaming ? " Live audio available." : ""}`,
    status: SOS_STATUS_LABEL[sos.status] ?? sos.status,
    timeAgo: formatLastActive(sos.triggered_at),
    severity: sosSeverity[sos.status] ?? "warning",
    assignedOfficer: [sos.responding_officer, sos.patrol_unit].filter(Boolean).join(" • ") || undefined,
    gpsLabel: gpsLabel(sos.latitude, sos.longitude),
    coordinates:
      sos.latitude != null && sos.longitude != null ? { lat: sos.latitude, lng: sos.longitude } : undefined,
  };
};
