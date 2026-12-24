import React, { useMemo } from "react";
import dayjs from "dayjs";
import { ICommunityDetail } from "@/types";
import { useGetAdminIncidentsQuery } from "@/redux/features/liveOperations/liveOperationsApi";
import { formatDate, parseApiDate } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";
import BoundaryMap from "../shared/BoundaryMap";
import { SfStatCard } from "../shared/SitesFleetShared";
import { boundaryToPoints } from "../communityFormMapper";
import { antiSleepLabel } from "../sitesFleetOptions";
import { SF_CHIP, SF_PANEL, SF_TEXT_AMBER, SF_TEXT_CYAN, SF_TEXT_EMERALD } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface SiteOverviewTabProps {
  community: ICommunityDetail;
}

const PANEL = cn(SF_PANEL, "border-[#1d2b43] px-4 py-3.5");
const PANEL_TITLE = "text-sm font-semibold text-white uppercase tracking-wide mb-3";

const InfoRows: React.FC<{ rows: { label: string; value?: string | null }[] }> = ({ rows }) => (
  <div className="space-y-1">
    {rows.map((row) => (
      <div key={row.label} className="flex items-start justify-between gap-3 text-[13px]">
        <span className="text-slate-300 shrink-0">{row.label}:</span>
        <span className="font-semibold text-right text-white break-words min-w-0">{row.value || "—"}</span>
      </div>
    ))}
  </div>
);

const Chips: React.FC<{ title: string; items: string[] | null }> = ({ title, items }) => (
  <div>
    <h5 className="text-[11px] text-slate-300 mb-1.5">{title}</h5>
    <div className="flex flex-wrap gap-1.5">
      {items?.length
        ? items.map((item) => (
            <span key={item} className={cn(SF_CHIP, "px-2 py-1.5 text-xs")}>
              {item}
            </span>
          ))
        : "—"}
    </div>
  </div>
);

const contractTerm = (start: string | null, end: string | null) => {
  if (!start || !end) return "—";
  const months = dayjs(parseApiDate(end)).diff(parseApiDate(start), "month");
  if (months < 1) return "< 1 Month";
  if (months % 12 === 0) return `${months / 12} Year${months === 12 ? "" : "s"}`;
  return `${months} Month${months === 1 ? "" : "s"}`;
};

const SiteOverviewTab: React.FC<SiteOverviewTabProps> = ({ community }) => {
  const { data: incidentsData } = useGetAdminIncidentsQuery({ community_id: community.id, per_page: 1 });
  const counts = incidentsData?.data?.counts;
  const boundary = useMemo(() => boundaryToPoints(community.boundary_polygon), [community.boundary_polygon]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <SfStatCard
          label="Registered Lots"
          value={`${community.registered_lots_count ?? 0} / ${community.total_lots ?? "—"}`}
          valueClassName={SF_TEXT_EMERALD}
          description="Registered / maximum"
        />
        <SfStatCard
          label="Active Gatehouses"
          value={community.active_gatehouses?.length ?? 0}
          valueClassName={SF_TEXT_CYAN}
          description={`${community.phases?.length ?? 0} phases`}
        />
        <SfStatCard
          label="Open Incidents"
          value={counts ? counts.pending + counts.in_progress : "—"}
          valueClassName={SF_TEXT_AMBER}
          description={counts ? `${counts.all} recorded in total` : undefined}
        />
        <SfStatCard
          label="Contract Term"
          value={contractTerm(community.contract_start, community.contract_end)}
          valueClassName="text-white"
          description={community.contract_end ? `Ends ${formatDate(parseApiDate(community.contract_end))}` : undefined}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className={PANEL}>
          <h4 className={PANEL_TITLE}>Community Contacts</h4>
          <InfoRows
            rows={[
              { label: "Community Admin", value: personName(community.user) },
              { label: "Admin Email", value: community.user?.email },
              { label: "Admin Phone", value: community.user?.phone },
              { label: "Official Email", value: community.official_email },
              { label: "Office Phone", value: community.office_phone },
              { label: "Created By", value: personName(community.creator) },
            ]}
          />
        </div>

        <div className={PANEL}>
          <h4 className={PANEL_TITLE}>Site Profile</h4>
          <InfoRows
            rows={[
              { label: "Legal Entity", value: community.legal_entity_name },
              { label: "Classification", value: community.classification_type },
              { label: "Minimum Guard Arming", value: community.minimum_guard_arming },
              { label: "Anti-Sleep Challenge", value: antiSleepLabel(community.anti_sleep_time) },
              {
                label: "GPS Buffer",
                value: community.gps_buffer_meters != null ? `${community.gps_buffer_meters} m` : null,
              },
            ]}
          />
        </div>
      </div>

      <div className={cn(PANEL, "grid grid-cols-1 md:grid-cols-2 gap-3.5")}>
        <Chips title="Phases" items={community.phases} />
        <Chips title="Active Gatehouses / Barriers" items={community.active_gatehouses} />
      </div>

      <div className={PANEL}>
        <h4 className={PANEL_TITLE}>Community Boundary</h4>
        {boundary.length ? (
          <BoundaryMap value={boundary} />
        ) : (
          <p className="text-sm text-slate-400">No boundary has been set for this community.</p>
        )}
      </div>
    </div>
  );
};

export default SiteOverviewTab;
