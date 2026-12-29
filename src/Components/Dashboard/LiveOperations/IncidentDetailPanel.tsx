import React from "react";
import { CheckCircle2, Mail, Paperclip, Phone, ShieldCheck, UserRound } from "lucide-react";
import { IIncidentDetail } from "@/types";
import { useGetIncidentDetailQuery } from "@/redux/features/liveOperations/liveOperationsApi";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { formatLastActive } from "@/utils/activityTime";
import { formetDateAndTime } from "@/utils/dateFormet";
import { cn } from "@/lib/utils";
import { personName } from "@/utils/personName";
import { INCIDENT_STATUS_LABEL, incidentLocation } from "./alertMappers";

interface IncidentDetailPanelProps {
  incidentId: number;
  onAssignGuard: (incident: IIncidentDetail) => void;
  onResolve: (incident: IIncidentDetail) => void;
}

const statusClassName: Record<string, string> = {
  pending: "text-amber-400",
  in_progress: "text-cyan-400",
  completed: "text-emerald-400",
};

const sectionTitle = "text-[10px] font-bold text-slate-400 uppercase tracking-wider";
const card = "bg-[#070e1e] border border-[#18233c] rounded-lg p-3";

const IncidentDetailPanel: React.FC<IncidentDetailPanelProps> = ({ incidentId, onAssignGuard, onResolve }) => {
  const { data, isFetching, isError, refetch } = useGetIncidentDetailQuery(incidentId);
  const incident = data?.data?.id === incidentId ? data.data : undefined;

  if (!incident) {
    return (
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-6 shadow-lg flex flex-col items-center justify-center gap-3 min-h-60 text-sm text-slate-400">
        {isFetching || !isError ? (
          <SpinLoader />
        ) : (
          <>
            <p>Couldn't load this incident.</p>
            <button type="button" onClick={() => refetch()} className="text-cyan-400 hover:text-cyan-300 font-semibold text-xs">
              Retry
            </button>
          </>
        )}
      </div>
    );
  }

  const isCompleted = incident.status === "completed";
  const isHighPriority = ["high", "critical"].includes(incident.category?.toLowerCase());
  const reporterName = personName(incident.user) || "Unknown reporter";
  const hasAssignment = !!(incident.assigned_officer || incident.assigned_unit || incident.guard_id);

  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-4 shadow-lg text-xs">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between pb-1.5 border-b border-[#18233c]">
          <span
            className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border",
              isHighPriority
                ? "bg-red-950/80 text-red-400 border-red-800"
                : "bg-amber-950/80 text-amber-400 border-amber-800"
            )}
          >
            Incident Report
          </span>
          <span className="font-mono text-cyan-400 font-bold text-xs tracking-wide">INC-{incident.id}</span>
        </div>

        <div className="mt-2.5">
          <h2 className="text-lg font-bold text-white tracking-tight">{incident.classification}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{incidentLocation(incident)}</p>
          {incident.community?.name && (
            <p className="text-[11px] text-slate-500 mt-0.5">{incident.community.name}</p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-[#18233c] text-[11px]">
          <div>
            <span className="text-slate-400 block text-[10px]">Reported</span>
            <span className="font-bold text-white" title={formetDateAndTime(incident.created_at)}>
              {formatLastActive(incident.created_at)}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Priority</span>
            <span className={cn("font-bold uppercase tracking-wider", isHighPriority ? "text-red-400" : "text-amber-400")}>
              {incident.category || "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Status</span>
            <span className={cn("font-bold uppercase tracking-wider", statusClassName[incident.status] ?? "text-white")}>
              {INCIDENT_STATUS_LABEL[incident.status] ?? incident.status}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 items-start xl:grid-cols-2">
        <div className="space-y-4">
          {/* Report */}
          <div className={cn(card, "space-y-2")}>
            <h4 className={sectionTitle}>Report</h4>
            <p className="text-slate-200 leading-relaxed whitespace-pre-line">{incident.details || "No details provided."}</p>

            {!!incident.attachments?.length && (
              <div className="pt-1">
                <p className="flex items-center gap-1 text-[10px] text-slate-400 mb-1.5">
                  <Paperclip className="w-3 h-3" /> {incident.attachments.length} attachment
                  {incident.attachments.length === 1 ? "" : "s"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {incident.attachments.map((url) => (
                    <a key={url} href={url} target="_blank" rel="noreferrer" className="block">
                      <img
                        src={url}
                        alt="Incident attachment"
                        className="w-16 h-16 object-cover rounded-md border border-[#1f2e4d] hover:border-cyan-600 transition-colors"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reporter */}
          <div className={cn(card, "space-y-1.5")}>
            <h4 className={sectionTitle}>Reported By</h4>
            <p className="flex items-center gap-1.5 text-slate-200 font-semibold">
              <UserRound className="w-3.5 h-3.5 text-slate-400" />
              {reporterName}
              {incident.resident?.lot_number && (
                <span className="text-slate-400 font-normal">• Lot {incident.resident.lot_number}</span>
              )}
            </p>
            {incident.user?.phone && (
              <a href={`tel:${incident.user.phone}`} className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 w-fit">
                <Phone className="w-3.5 h-3.5" /> {incident.user.phone}
              </a>
            )}
            {incident.user?.email && (
              <a href={`mailto:${incident.user.email}`} className="flex items-center gap-1.5 text-slate-300 hover:text-white w-fit">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> {incident.user.email}
              </a>
            )}
          </div>

          {/* Assignment + actions */}
          <div className={cn(card, "space-y-2.5")}>
            <h4 className={sectionTitle}>Response Unit</h4>
            {hasAssignment ? (
              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-slate-200 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  {incident.assigned_officer || "Officer not named"}
                  {incident.assigned_unit && <span className="text-slate-400 font-normal">• {incident.assigned_unit}</span>}
                </p>
                {incident.assigned_officer_number && (
                  <a
                    href={`tel:${incident.assigned_officer_number}`}
                    className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 w-fit"
                  >
                    <Phone className="w-3.5 h-3.5" /> {incident.assigned_officer_number}
                  </a>
                )}
              </div>
            ) : (
              <p className="text-slate-400">No guard assigned yet.</p>
            )}

            {!isCompleted && (
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onAssignGuard(incident)}
                  className="flex-1 py-1.5 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-md transition-colors"
                >
                  {hasAssignment ? "Reassign Guard" : "Assign Guard"}
                </button>
                <button
                  type="button"
                  onClick={() => onResolve(incident)}
                  className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mark as Completed
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-2">
          <h4 className={sectionTitle}>Activity Timeline</h4>
          <div className={cn(card, "space-y-2.5")}>
            {incident.logs.length === 0 && <p className="text-slate-400">No activity yet.</p>}
            {incident.logs.map((log, index) => (
              <div key={log.id} className="flex gap-2.5">
                <div className="flex flex-col items-center pt-1">
                  <span className={cn("w-2 h-2 rounded-full", index === incident.logs.length - 1 ? "bg-cyan-400" : "bg-slate-500")} />
                  {index < incident.logs.length - 1 && <span className="w-px flex-1 bg-[#1f2e4d] mt-1" />}
                </div>
                <div className="flex-1 min-w-0 pb-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-200 font-semibold">{log.title}</span>
                    <span className="font-mono text-[10px] text-slate-400 shrink-0" title={formetDateAndTime(log.occurred_at)}>
                      {formatLastActive(log.occurred_at)}
                    </span>
                  </div>
                  {(log.subtitle || log.actor) && (
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {[log.subtitle, personName(log.actor)].filter(Boolean).join(" • ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentDetailPanel;
