import React, { useMemo, useState } from "react";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { INCIDENT_STATUS_LABEL } from "@/Components/Dashboard/LiveOperations/alertMappers";
import { useGetAdminIncidentsQuery } from "@/redux/features/liveOperations/liveOperationsApi";
import { IIncident } from "@/types";
import { formetDateAndTime } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";
import { SfStatCard } from "../shared/SitesFleetShared";
import {
  SF_BADGE_AMBER,
  SF_BADGE_CYAN,
  SF_BADGE_RED,
  SF_FILTER_SELECT_TRIGGER,
  SF_PANEL,
  SF_SELECT_CONTENT,
  SF_TEXT_AMBER,
  SF_TEXT_CYAN,
  SF_TEXT_EMERALD,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteIncidentsTabProps {
  communityId: number;
}

const PAGE_SIZE = 100;

// The API calls the severity `category` and the kind of incident `classification`.
const SEVERITY_FILTERS = [
  { value: "all", label: "All Severities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const SEVERITY_BADGE: Record<string, string> = {
  critical: SF_BADGE_RED,
  high: SF_BADGE_RED,
  medium: SF_BADGE_AMBER,
};

const reporterLabel = (incident: IIncident) =>
  [personName(incident.user) || "Unknown", incident.resident?.lot_number && `(Lot ${incident.resident.lot_number})`]
    .filter(Boolean)
    .join(" ");

const SiteIncidentsTab: React.FC<SiteIncidentsTabProps> = ({ communityId }) => {
  const [search, setSearch] = useState("");
  const [classification, setClassification] = useState("all");
  const [severity, setSeverity] = useState("all");

  const { data, isFetching, isError } = useGetAdminIncidentsQuery(
    { community_id: communityId, per_page: PAGE_SIZE, search: search.trim() || undefined },
    { refetchOnMountOrArgChange: true }
  );
  // The cards describe the whole site, so they don't follow the search box.
  const { data: overview } = useGetAdminIncidentsQuery({ community_id: communityId, per_page: 1 });
  const counts = overview?.data?.counts;
  const total = data?.data?.reports?.total ?? 0;
  const incidents = useMemo(() => data?.data?.reports?.data ?? [], [data]);

  const classificationFilters = useMemo(
    () => [
      { value: "all", label: "All Categories" },
      ...[...new Set([...incidents.map((i) => i.classification), ...(classification === "all" ? [] : [classification])])]
        .sort()
        .map((c) => ({ value: c, label: c })),
    ],
    [incidents, classification]
  );

  // The API can only search, so category and severity are filtered here.
  const visible = incidents.filter(
    (i) =>
      (classification === "all" || i.classification === classification) &&
      (severity === "all" || i.category?.toLowerCase() === severity)
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SfStatCard label="Resolved" value={counts?.completed ?? "—"} valueClassName={SF_TEXT_EMERALD} className="pb-4" />
        <SfStatCard label="Recorded Incidents" value={counts?.all ?? "—"} valueClassName="text-white" className="pb-4" />
        <SfStatCard
          label="Under Investigation"
          value={counts?.in_progress ?? "—"}
          valueClassName={SF_TEXT_AMBER}
          className="pb-4"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <ReuseSearchInput
          placeholder="Search incidents..."
          setSearch={setSearch}
          className="flex-1"
          inputClassName="!h-11 !bg-[#05091b] !border-[#26354e] !rounded-xl !text-sm !text-slate-200 placeholder:!text-slate-400 focus-visible:!ring-0 focus-visible:!border-[#08a4cb]"
        />
        <div className="grid grid-cols-2 gap-2 sm:w-[320px]">
          <ReuseFilterSelect
            options={classificationFilters}
            value={classification}
            onChange={setClassification}
            triggerClassName={SF_FILTER_SELECT_TRIGGER}
            contentClassName={SF_SELECT_CONTENT}
          />
          <ReuseFilterSelect
            options={SEVERITY_FILTERS}
            value={severity}
            onChange={setSeverity}
            triggerClassName={SF_FILTER_SELECT_TRIGGER}
            contentClassName={SF_SELECT_CONTENT}
          />
        </div>
      </div>

      {total > incidents.length && !isFetching && (
        <p className="text-xs text-slate-400">
          Showing the latest {incidents.length} of {total} incidents. Search to find older ones.
        </p>
      )}

      {isFetching ? (
        <div className="py-16 flex justify-center">
          <SpinLoader />
        </div>
      ) : isError || !visible.length ? (
        <div className={cn(SF_PANEL, "py-8 text-center text-sm text-slate-400")}>
          {isError
            ? "Could not load incidents. Please try again."
            : incidents.length || search
              ? "No incidents match the current filters."
              : "No incidents recorded for this community."}
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((incident) => (
            <div key={incident.id} className={cn(SF_PANEL, "px-4 pt-4 pb-3")}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5 pb-1.5 border-b border-[#253249]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cn("text-[15px] font-semibold", SF_TEXT_CYAN)}>INC-{incident.id}</span>
                  <span className="text-xs font-semibold text-white">{incident.classification}</span>
                  {incident.category && (
                    <span className={cn(SEVERITY_BADGE[incident.category.toLowerCase()] ?? SF_BADGE_CYAN, "ml-1.5")}>
                      {incident.category}
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-slate-300">
                  Reported by: <span className="font-semibold text-white">{reporterLabel(incident)}</span> •{" "}
                  {formetDateAndTime(incident.created_at)}
                </p>
              </div>

              <p className="text-[13px] text-slate-200 mt-2 leading-relaxed whitespace-pre-line">
                {incident.details || "No details provided."}
              </p>

              {!!incident.attachments?.length && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {incident.attachments.map((url) => (
                    <a key={url} href={url} target="_blank" rel="noreferrer">
                      <img
                        src={url}
                        alt="Incident attachment"
                        className="w-[60px] h-[39px] rounded-md object-cover border border-[#26354d]"
                      />
                    </a>
                  ))}
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mt-3 pt-3 border-t border-[#253249] text-[11px]">
                <p className="text-slate-300 min-w-0">
                  Assigned Unit:{" "}
                  <span className="font-semibold text-white">
                    {[incident.assigned_officer, incident.assigned_unit].filter(Boolean).join(" • ") || "Not assigned"}
                  </span>{" "}
                  • Location:{" "}
                  <span className={cn("font-semibold", SF_TEXT_CYAN)}>{incident.location_details || "Not provided"}</span>
                </p>
                <span className="shrink-0 self-start text-[9px] font-bold text-white uppercase bg-[#192439] px-2 py-1">
                  Status: {INCIDENT_STATUS_LABEL[incident.status] ?? incident.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SiteIncidentsTab;
