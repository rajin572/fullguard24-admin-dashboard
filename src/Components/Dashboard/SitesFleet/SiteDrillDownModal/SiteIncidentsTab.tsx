import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleDot, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { FormInput, FormSelect, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { logFieldIncidentSchema, LogFieldIncidentFormValues } from "@/schemas/sitesFleet.schema";
import { ISiteIncidentItem, ISiteDetail } from "@/types";
import { SfInlineFormShell, SfSectionBanner, SfStatCard } from "../shared/SitesFleetShared";
import {
  SF_BADGE_AMBER,
  SF_BADGE_RED,
  SF_BTN_ORANGE,
  SF_BTN_SECONDARY,
  SF_FILTER_SELECT_TRIGGER,
  SF_INLINE_INPUT,
  SF_INLINE_LABEL,
  SF_INLINE_SELECT,
  SF_INLINE_TEXTAREA,
  SF_SELECT_CONTENT,
  SF_TEXT_AMBER,
  SF_TEXT_CYAN,
  SF_TEXT_EMERALD,
} from "../sitesFleetStyles";
import { SITE_OFFICER_OPTIONS } from "../mockData";
import { cn } from "@/lib/utils";
// import { useLogSiteIncidentMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteIncidentsTabProps {
  site: ISiteDetail;
}

const INCIDENT_CATEGORIES = ["Security Incident", "Suspicious Activity", "Access Violation", "Medical Emergency", "Fire / Hazard"];
const SEVERITIES = ["Critical", "High", "Medium", "Low"];
const RESPONSE_UNITS = [
  "Capt. Horatio Vance & Shift Sup. B. Taylor",
  "Officer Jerome Sterling (Armed Patrol Alpha)",
  "Gate Bravo Rapid Response Team",
];

const CATEGORY_FILTERS = [
  { value: "all", label: "All Categories" },
  { value: "Security", label: "Security" },
  { value: "Suspicious Activity", label: "Suspicious Activity" },
];

const SEVERITY_FILTERS = [
  { value: "all", label: "All Severities" },
  { value: "CRITICAL", label: "Critical" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
];

const EVIDENCE_GRADIENTS: Record<string, string> = {
  TRUCK: "from-[#8a5226] to-[#2d3b55]",
  CCTV: "from-[#7c8ea5] to-[#3a4a62]",
};

const severityBadge = (severity: ISiteIncidentItem["severity"]) =>
  severity === "CRITICAL" ? SF_BADGE_RED : SF_BADGE_AMBER;

const SiteIncidentsTab: React.FC<SiteIncidentsTabProps> = ({ site }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSeverity, setSelectedSeverity] = useState("all");

  // const [logIncidentMutation] = useLogSiteIncidentMutation();

  const defaultValues: LogFieldIncidentFormValues = {
    category: "Security Incident",
    severity: "Critical",
    siteLocation: site.name,
    specificPost: "",
    reportingOfficer: "off-2",
    assignedUnit: RESPONSE_UNITS[0],
    narrative: "",
  };

  const form = useForm<LogFieldIncidentFormValues>({
    resolver: zodResolver(logFieldIncidentSchema),
    defaultValues,
  });

  const closeForm = () => {
    setShowAddForm(false);
    form.reset(defaultValues);
  };

  const onSubmit = async (values: LogFieldIncidentFormValues) => {
    // TODO: wire to useLogSiteIncidentMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      logIncidentMutation,
      { siteId: site._id, body: values },
      {
        toastLoadingMessage: "Logging field incident...",
        toastSuccessMessage: "Incident record saved",
      }
    );
    if (res?.success) closeForm();
    */

    // Design-only fallback:
    toast.success(`${values.severity} ${values.category.toLowerCase()} logged for ${values.siteLocation}`);
    closeForm();
  };

  // Client-side filtering for the design build — swap for API query params later.
  const filteredIncidents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return site.incidents.filter((inc) => {
      const matchesSearch =
        !term ||
        inc.incidentCode.toLowerCase().includes(term) ||
        inc.narrative.toLowerCase().includes(term) ||
        inc.location.toLowerCase().includes(term);
      const matchesCategory = selectedCategory === "all" || inc.category === selectedCategory;
      const matchesSeverity = selectedSeverity === "all" || inc.severity === selectedSeverity;
      return matchesSearch && matchesCategory && matchesSeverity;
    });
  }, [site.incidents, searchTerm, selectedCategory, selectedSeverity]);

  const summary = site.incidentSummary;

  return (
    <div className="space-y-4">
      <SfSectionBanner
        icon={<CircleDot className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
        title="Site Incidents & Investigation Log"
        description={`Real-time security events, resident SOS escalations, and Daily Activity Reports for ${site.name}`}
        actions={
          <Button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className={cn(SF_BTN_ORANGE, "gap-1 border border-[#ff9d17]")}
          >
            <Plus className="w-3.5 h-3.5" />
            Log Field Incident
          </Button>
        }
      />

      {showAddForm && (
        <SfInlineFormShell title="Log New Field Incident" tone="orange" onClose={closeForm} className="pt-6">
          <ReuseableForm form={form} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-3.5 gap-y-4 items-start">
              <FormSelect
                control={form.control}
                name="category"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Incident Category</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                {INCIDENT_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </FormSelect>

              <FormSelect
                control={form.control}
                name="severity"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Severity</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                {SEVERITIES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </FormSelect>

              <FormSelect
                control={form.control}
                name="siteLocation"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Site Location</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                <SelectItem value={site.name}>{site.name}</SelectItem>
              </FormSelect>

              <FormInput
                control={form.control}
                name="specificPost"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Specific Post / Location</span>}
                placeholder="e.g. Commercial Entry Gate 2 Bravo"
                inputClassName={SF_INLINE_INPUT}
              />

              <FormSelect
                control={form.control}
                name="reportingOfficer"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Reporting Officer</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                {SITE_OFFICER_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </FormSelect>

              <FormSelect
                control={form.control}
                name="assignedUnit"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Assigned Response Unit</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                {RESPONSE_UNITS.map((u) => (
                  <SelectItem key={u} value={u}>
                    {u}
                  </SelectItem>
                ))}
              </FormSelect>
            </div>

            <FormTextarea
              control={form.control}
              name="narrative"
              className="gap-2 mt-4"
              label={<span className={SF_INLINE_LABEL}>Incident Narrative / Initial Field Report</span>}
              placeholder="Describe the event, immediate response, persons involved, and any evidence secured..."
              rows={3}
              inputClassName={SF_INLINE_TEXTAREA}
            />

            <div className="flex justify-end gap-2.5 mt-7">
              <Button type="button" onClick={closeForm} className={SF_BTN_SECONDARY}>
                Cancel
              </Button>
              <Button type="submit" className={SF_BTN_ORANGE}>
                Save Incident Record
              </Button>
            </div>
          </ReuseableForm>
        </SfInlineFormShell>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <SfStatCard label="Recorded Incidents" value={summary.recorded} valueClassName="text-white" className="pb-4" />
        <SfStatCard
          label="Under Investigation"
          value={summary.underInvestigation}
          valueClassName={SF_TEXT_AMBER}
          className="pb-4"
        />
        <SfStatCard
          label="Avg Response SLA"
          value={summary.avgResponseSla}
          valueClassName={SF_TEXT_EMERALD}
          className="pb-4"
        />
        <SfStatCard
          label="119 Police Dispatcher"
          value={summary.policeDispatcherLogged}
          valueClassName={SF_TEXT_CYAN}
          className="pb-4"
        />
      </div>

      {/* Filter row */}
      <div className="flex flex-col sm:flex-row gap-2">
        <ReuseSearchInput
          placeholder="Search incidents by keyword, ID, or location..."
          setSearch={setSearchTerm}
          debounceDelay={250}
          className="flex-1"
          inputClassName="!h-11 !bg-[#05091b] !border-[#26354e] !rounded-xl !text-sm !text-slate-200 placeholder:!text-slate-400 focus-visible:!ring-0 focus-visible:!border-[#08a4cb]"
        />
        <div className="grid grid-cols-2 gap-2 sm:w-[288px]">
          <ReuseFilterSelect
            options={CATEGORY_FILTERS}
            value={selectedCategory}
            onChange={setSelectedCategory}
            triggerClassName={SF_FILTER_SELECT_TRIGGER}
            contentClassName={SF_SELECT_CONTENT}
          />
          <ReuseFilterSelect
            options={SEVERITY_FILTERS}
            value={selectedSeverity}
            onChange={setSelectedSeverity}
            triggerClassName={SF_FILTER_SELECT_TRIGGER}
            contentClassName={SF_SELECT_CONTENT}
          />
        </div>
      </div>

      {/* Incident cards */}
      <div className="space-y-4">
        {filteredIncidents.length === 0 && (
          <div className="bg-[#030719] border border-[#26354d] rounded-xl py-8 text-center text-sm text-slate-400">
            No incidents match the current filters
          </div>
        )}

        {filteredIncidents.map((incident) => (
          <div key={incident._id} className="bg-[#030719] border border-[#26354d] rounded-xl px-4 pt-4 pb-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5 pb-1 border-b border-[#253249]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={cn("text-[15px] font-semibold", SF_TEXT_CYAN)}>{incident.incidentCode}</span>
                <span className="text-xs font-semibold text-white">{incident.category}</span>
                <span className={cn(severityBadge(incident.severity), "ml-1.5")}>{incident.severity}</span>
              </div>
              <p className="text-[13px] text-slate-300">
                Reported by: <span className="font-semibold text-white">{incident.reportedBy}</span> •{" "}
                {incident.timestamp}
              </p>
            </div>

            <p className="text-[13px] text-slate-200 mt-1 leading-relaxed">{incident.narrative}</p>

            {incident.audioTelemetry && (
              <div className="mt-3 bg-[#151f33] border border-[#263850] rounded-lg px-2.5 py-2.5">
                <div className={cn("flex items-center gap-1 text-[9px] font-bold uppercase", SF_TEXT_CYAN)}>
                  <span className="w-1 h-2 rounded-l-full bg-current" />
                  STT Audio Telemetry
                </div>
                <p className="mt-1 font-mono text-[10px] text-slate-100 leading-relaxed">
                  {incident.audioTelemetry}
                </p>
              </div>
            )}

            {incident.evidence && incident.evidence.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {incident.evidence.map((ev) => (
                  <div
                    key={ev._id}
                    className={cn(
                      "w-[60px] h-[39px] rounded-md overflow-hidden flex items-center justify-center bg-linear-to-br",
                      EVIDENCE_GRADIENTS[ev.label] ?? "from-[#5f7088] to-[#2a3850]"
                    )}
                  >
                    {ev.thumbnailUrl ? (
                      <img src={ev.thumbnailUrl} alt={ev.label} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[9px] font-medium text-white uppercase">{ev.label}</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mt-3 pt-3 border-t border-[#253249]">
              <p className="text-[9px] text-slate-300">
                Assigned Unit:<span className="font-semibold text-white">{incident.assignedUnit}</span>• Location:
                <span className={cn("font-semibold", SF_TEXT_CYAN)}>{incident.location}</span>
              </p>
              <div className="flex items-center gap-3.5 shrink-0">
                <span className="text-[9px] font-bold text-white uppercase bg-[#192439] px-2 py-1">
                  Status: {incident.status}
                </span>
                <span className={cn("text-[9px]", SF_TEXT_EMERALD)}>{incident.slaRemaining}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SiteIncidentsTab;
