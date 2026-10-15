import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Plus, X, Radio, Target } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  logFieldIncidentSchema,
  LogFieldIncidentFormValues,
} from "@/schemas/sitesFleet.schema";
import { ISiteIncidentItem, ISiteDetail } from "@/types";
// import { useLogSiteIncidentMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteIncidentsTabProps {
  site: ISiteDetail;
}

const SiteIncidentsTab: React.FC<SiteIncidentsTabProps> = ({ site }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSeverity, setSelectedSeverity] = useState("all");

  // const [logIncidentMutation] = useLogSiteIncidentMutation();

  const form = useForm<LogFieldIncidentFormValues>({
    resolver: zodResolver(logFieldIncidentSchema),
    defaultValues: {
      category: "Security Incident",
      severity: "Critical",
      siteLocation: site.name,
      specificPost: "",
      reportingOfficer: "off-2",
      assignedUnit: "unit-1",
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
      toast.success("Incident logged successfully");
      setShowAddForm(false);
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Field incident logged to site record");
    setShowAddForm(false);
    form.reset();
  };

  const filteredIncidents = site.incidents.filter((inc) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      inc.incidentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.narrative.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#101b33] border border-[#1e2f52] text-amber-400 shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Site Incidents & Investigation Log
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Real-time security events, resident SOS escalations, and Daily Activity Reports for {site.name}
            </p>
          </div>
        </div>

        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          size="sm"
          className="h-8 text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium self-start sm:self-auto shrink-0 gap-1.5"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          Log Field Incident
        </Button>
      </div>

      {/* Inline Form with ReuseableForm */}
      {showAddForm && (
        <div className="bg-[#0d172c] border border-amber-600/70 rounded-xl p-4 shadow-xl animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1f2e4d]">
            <h4 className="text-xs font-bold text-amber-400 tracking-wider uppercase">
              Log New Field Incident
            </h4>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ReuseableForm form={form} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <FormSelect
                control={form.control}
                name="category"
                label={<span className="text-xs text-slate-300">Incident Category</span>}
              >
                <SelectItem value="Security Incident">Security Incident</SelectItem>
                <SelectItem value="Suspicious Activity">Suspicious Activity</SelectItem>
                <SelectItem value="Access Violation">Access Violation</SelectItem>
                <SelectItem value="Maintenance Breach">Maintenance Breach</SelectItem>
              </FormSelect>

              <FormSelect
                control={form.control}
                name="severity"
                label={<span className="text-xs text-slate-300">Severity</span>}
              >
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </FormSelect>

              <FormSelect
                control={form.control}
                name="siteLocation"
                label={<span className="text-xs text-slate-300">Site Location</span>}
              >
                <SelectItem value={site.name}>{site.name}</SelectItem>
              </FormSelect>

              <FormInput
                control={form.control}
                name="specificPost"
                label={<span className="text-xs text-slate-300">Specific Post / Location</span>}
                placeholder="e.g. Commercial Entry Gate 2 Bravo"
                className="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500"
              />

              <FormSelect
                control={form.control}
                name="reportingOfficer"
                label={<span className="text-xs text-slate-300">Reporting Officer</span>}
              >
                <SelectItem value="off-2">Officer Dave Campbell (FG-1052)</SelectItem>
                <SelectItem value="off-1">Officer Jerome Sterling (FG-1048)</SelectItem>
                <SelectItem value="off-3">Officer Beverley Taylor (FG-1065)</SelectItem>
                <SelectItem value="off-4">Officer Christopher Powell (FG-1077)</SelectItem>
              </FormSelect>

              <FormSelect
                control={form.control}
                name="assignedUnit"
                label={<span className="text-xs text-slate-300">Assigned Response Unit</span>}
              >
                <SelectItem value="unit-1">Capt. Horatio Vance & Shift Sup. B. Taylor</SelectItem>
                <SelectItem value="unit-2">Officer Jerome Sterling (Armed Patrol Alpha)</SelectItem>
              </FormSelect>
            </div>

            <div className="mt-3">
              <FormTextarea
                control={form.control}
                name="narrative"
                label={<span className="text-xs text-slate-300">Incident Narrative / Initial Field Report</span>}
                placeholder="Describe the event, immediate response, persons involved, and any evidence secured..."
                rows={3}
                className="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500"
              />
            </div>

            <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#1f2e4d]">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(false)}
                className="border-[#1f2e4d] bg-[#0b1426] text-slate-300 hover:bg-[#14213d] text-xs h-8"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-amber-600 hover:bg-amber-500 text-white text-xs h-8 font-medium"
              >
                Save Incident Record
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Recorded Incidents</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-white">2</span>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Under Investigation</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-amber-400">2</span>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Avg Response SLA</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-emerald-400">1m 48s</span>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>119 Police Dispatcher</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-cyan-400">1 Logged</span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="w-full sm:flex-1">
          <ReuseSearchInput
            placeholder="Search incidents by keyword, ID, or location..."
            setSearch={setSearchTerm}
            className="w-full"
            inputClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-200 placeholder:!text-slate-500 focus:!border-cyan-500 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <ReuseFilterSelect
            options={[
              { value: "all", label: "All Categories" },
              { value: "Security", label: "Security" },
              { value: "Suspicious", label: "Suspicious Activity" },
            ]}
            value={selectedCategory}
            onChange={setSelectedCategory}
            placeholder="All Categories"
            triggerClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-200 rounded-lg w-full sm:w-40"
            contentClassName="!bg-[#0b1426] !border-[#18233c] !text-slate-200"
          />

          <ReuseFilterSelect
            options={[
              { value: "all", label: "All Severities" },
              { value: "CRITICAL", label: "Critical" },
              { value: "HIGH", label: "High" },
            ]}
            value={selectedSeverity}
            onChange={setSelectedSeverity}
            placeholder="All Severities"
            triggerClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-200 rounded-lg w-full sm:w-40"
            contentClassName="!bg-[#0b1426] !border-[#18233c] !text-slate-200"
          />
        </div>
      </div>

      {/* Incident Cards */}
      <div className="space-y-3">
        {filteredIncidents.map((incident: ISiteIncidentItem) => (
          <div
            key={incident._id}
            className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-3"
          >
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2 border-b border-[#18233c]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white tracking-wider">
                  {incident.incidentCode}
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {incident.category}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wide ${incident.severity === "CRITICAL"
                      ? "bg-red-950/70 text-red-400 border border-red-800"
                      : "bg-amber-950/70 text-amber-400 border border-amber-800"
                    }`}
                >
                  {incident.severity}
                </span>
              </div>

              <div className="text-[11px] text-slate-400">
                Reported by: <span className="text-slate-300 font-medium">{incident.reportedBy}</span> • {incident.timestamp}
              </div>
            </div>

            {/* Narrative text */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {incident.narrative}
            </p>

            {/* STT Telemetry Audio Box */}
            {incident.audioTelemetry && (
              <div className="bg-[#071120] border border-cyan-900/60 rounded-lg p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-bold uppercase tracking-wider">
                  <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
                  STT AUDIO TELEMETRY
                </div>
                <p className="text-xs font-mono text-cyan-200/90 leading-relaxed">
                  {incident.audioTelemetry}
                </p>
              </div>
            )}

            {/* Tags */}
            {incident.tags && incident.tags.length > 0 && (
              <div className="flex gap-1.5">
                {incident.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-bold px-2.5 py-1 rounded bg-[#101b33] border border-[#1e2f52] text-slate-300 uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Footer row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#18233c] text-xs">
              <div className="text-slate-400 text-[11px]">
                Assigned Unit: <span className="text-slate-200 font-medium">{incident.assignedUnit}</span> • Location: <span className="text-cyan-400">{incident.location}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-[#1e2f52] text-slate-300 bg-[#071120]">
                  STATUS: {incident.status}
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

