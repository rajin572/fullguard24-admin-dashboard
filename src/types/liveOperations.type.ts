export interface IPriorityAlert {
  _id: string;
  eventCode: string;
  type: "RESIDENT SOS" | "INCIDENT";
  incidentId?: number;
  sosId?: number;
  isClosed?: boolean;
  assignedOfficer?: string;
  gpsLabel?: string;
  coordinates?: { lat: number; lng: number };
  siteName: string;
  location: string;
  description: string;
  status: string;
  timeAgo: string;
  severity: "critical" | "high" | "warning";
}
