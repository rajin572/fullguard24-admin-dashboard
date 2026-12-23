import { IIncident, IPriorityAlert, TIncidentStatus } from "@/types";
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
