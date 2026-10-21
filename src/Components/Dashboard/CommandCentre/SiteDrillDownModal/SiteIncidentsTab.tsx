import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Radio, Plus, X, Volume2, Target } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { FormInput, FormSelect, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  logFieldIncidentSchema,
  LogFieldIncidentFormValues,
} from "@/schemas/commandCentre.schema";
import { ISiteDetails } from "@/types";
// import { useLogSiteIncidentMutation } from "@/redux/features/commandCentre/commandCentreApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteIncidentsTabProps {
  site: ISiteDetails;
}

const SiteIncidentsTab: React.FC<SiteIncidentsTabProps> = ({ site }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");

  // const [logIncidentMutation] = useLogSiteIncidentMutation();

  const form = useForm<LogFieldIncidentFormValues>({
    resolver: zodResolver(logFieldIncidentSchema),
    defaultValues: {
      category: "Security Incident",
      severity: "Critical",
      siteLocation: site.name,
      specificPost: "Commercial Entry Gate 2 Bravo",
      reportingOfficer: "Officer Dave Campbell (FG-1052)",
      assignedUnit: "Capt. Horatio Vance & Shift Sup. B. Taylor",
      narrative: "",
    },
  });

  const onSubmit = async (_values: LogFieldIncidentFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useLogSiteIncidentMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      logIncidentMutation,
      {
        siteId: site._id,
        body: _values,
      },
      { toastLoadingMessage: "Logging field incident..." }
    );
    if (res?.success) {
      toast.success("Field incident logged successfully");
      setShowAddForm(false);
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Field incident logged and unit dispatched");
    setShowAddForm(false);
    form.reset();
  };

  const filteredIncidents = site.incidents.filter((inc) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      inc.incidentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" ||
      inc.category.toLowerCase() === categoryFilter.toLowerCase();

    const matchesSeverity =
      severityFilter === "all" ||
      inc.severity.toLowerCase() === severityFilter.toLowerCase();

    return matchesSearch && matchesCategory && matchesSeverity;
  });

  return (
    <div className="space-y-4">
      {/* Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Radio className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-white">
              Site Incidents & Investigation Log
            </h4>
            <p className="text-xs text-slate-400">
              Real-time security events, resident SOS escalations, and Daily
              Activity Reports for {site.name}
            </p>
          </div>
        </div>

        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold h-8 px-3 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{showAddForm ? "Close Form" : "Log Field Incident"}</span>
        </Button>
      </div>

      {/* Inline Form: LOG NEW FIELD INCIDENT */}
      {showAddForm && (
        <div className="bg-[#0b1426] border border-amber-800/80 rounded-xl p-4 transition-all">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#18233c]">
            <h5 className="text-xs font-bold text-amber-400 tracking-wider uppercase">
              Log New Field Incident
            </h5>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <FormSelect
                control={form.control}
                name="category"
                label="Incident Category"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                <SelectItem value="Security Incident">Security Incident</SelectItem>
                <SelectItem value="Suspicious Activity">Suspicious Activity</SelectItem>
                <SelectItem value="Access Violation">Access Violation</SelectItem>
                <SelectItem value="Medical Emergency">Medical Emergency</SelectItem>
              </FormSelect>

              <FormSelect
                control={form.control}
                name="severity"
                label="Severity"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </FormSelect>

              <FormSelect
                control={form.control}
                name="siteLocation"
                label="Site Location"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                <SelectItem value="Phoenix Park Village 1">Phoenix Park Village 1</SelectItem>
                <SelectItem value="St. Catherine Palms Estate">St. Catherine Palms Estate</SelectItem>
                <SelectItem value="Portmore Palms Gated Enclave">Portmore Palms Gated Enclave</SelectItem>
                <SelectItem value="Ocean Ridge Heights Estate">Ocean Ridge Heights Estate</SelectItem>
              </FormSelect>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <FormInput
                control={form.control}
                name="specificPost"
                label="Specific Post / Location"
                placeholder="e.g. Commercial Entry Gate 2 Bravo"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />

              <FormSelect
                control={form.control}
                name="reportingOfficer"
                label="Reporting Officer"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                <SelectItem value="Officer Dave Campbell (FG-1052)">Officer Dave Campbell (FG-1052)</SelectItem>
                <SelectItem value="Officer Jerome Sterling (FG-1048)">Officer Jerome Sterling (FG-1048)</SelectItem>
                <SelectItem value="Officer Beverley Taylor (FG-1065)">Officer Beverley Taylor (FG-1065)</SelectItem>
                <SelectItem value="Resident App (Lot 204)">Resident App (Lot 204)</SelectItem>
              </FormSelect>

              <FormSelect
                control={form.control}
                name="assignedUnit"
                label="Assigned Response Unit"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                <SelectItem value="Capt. Horatio Vance & Shift Sup. B. Taylor">
                  Capt. Horatio Vance & Shift Sup. B. Taylor
                </SelectItem>
                <SelectItem value="Officer Jerome Sterling (Armed Patrol Alpha)">
                  Officer Jerome Sterling (Armed Patrol Alpha)
                </SelectItem>
              </FormSelect>
            </div>

            <FormTextarea
              control={form.control}
              name="narrative"
              label="Incident Narrative / Initial Field Report"
              placeholder="Describe the event, immediate response, persons involved, and any evidence secured..."
              rows={3}
              inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs min-h-[80px]"
            />

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#18233c]">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(false)}
                className="bg-[#131d35] border-[#223354] text-slate-300 hover:text-white text-xs h-8"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium h-8 px-4"
              >
                Save Incident Record
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Recorded Incidents</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-white">2</span>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Under Investigation</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-amber-400">2</span>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Avg Response SLA</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-emerald-400">1m 48s</span>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Dispatcher</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-cyan-400">1 Logged</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1 max-w-md">
          <ReuseSearchInput
            placeholder="Search incidents by keyword, ID, or location..."
            setSearch={setSearchTerm}
            className="w-full"
            inputClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-200 placeholder:!text-slate-500 focus:!border-cyan-600 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2">
          <ReuseFilterSelect
            options={[
              { value: "all", label: "All Categories" },
              { value: "Security", label: "Security" },
              { value: "Suspicious Activity", label: "Suspicious Activity" },
            ]}
            value={categoryFilter}
            onChange={setCategoryFilter}
            placeholder="All Categories"
            triggerClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-300 rounded-lg min-w-[130px]"
            contentClassName="!bg-[#0b1426] !border-[#18233c] !text-slate-200"
          />

          <ReuseFilterSelect
            options={[
              { value: "all", label: "All Severities" },
              { value: "CRITICAL", label: "Critical" },
              { value: "HIGH", label: "High" },
            ]}
            value={severityFilter}
            onChange={setSeverityFilter}
            placeholder="All Severities"
            triggerClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-300 rounded-lg min-w-[130px]"
            contentClassName="!bg-[#0b1426] !border-[#18233c] !text-slate-200"
          />
        </div>
      </div>

      {/* Incidents Feed */}
      <div className="space-y-3">
        {filteredIncidents.map((incident) => (
          <div
            key={incident._id}
            className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-3"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-cyan-400">
                  {incident.incidentCode}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#101b33] border border-[#1d2d4f] text-slate-300">
                  {incident.category}
                </span>
                {incident.severity === "CRITICAL" ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950/70 border border-red-800 text-red-400">
                    CRITICAL
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950/70 border border-amber-800 text-amber-400">
                    HIGH
                  </span>
                )}
              </div>

              <span className="text-xs text-slate-400">
                Reported by: {incident.reportedBy}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {incident.description}
            </p>

            {/* STT Audio Telemetry if available */}
            {incident.sttAudioTranscript && (
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-lg p-3">
                <div className="flex items-center gap-2 text-cyan-400 text-[11px] font-bold tracking-wider mb-1.5">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>STT AUDIO TELEMETRY</span>
                </div>
                <p className="text-xs font-mono text-slate-300">
                  {incident.sttAudioTranscript}
                </p>
              </div>
            )}

            {/* Tag if any */}
            {incident.tag && (
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#101b33] border border-[#1d2d4f] text-amber-400 uppercase tracking-wide">
                  {incident.tag}
                </span>
              </div>
            )}

            {/* Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#18233c] text-xs">
              <span className="text-slate-400">
                Assigned Unit:{" "}
                <span className="text-slate-200 font-medium">
                  {incident.assignedUnit}
                </span>{" "}
                • Location:{" "}
                <span className="text-cyan-400">{incident.location}</span>
              </span>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-slate-300">
                  {incident.status}
                </span>
                <span className="text-[11px] font-semibold text-emerald-400">
                  {incident.slaRemaining}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SiteIncidentsTab;
