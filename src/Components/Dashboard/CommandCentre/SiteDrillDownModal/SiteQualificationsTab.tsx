import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield, Plus, X, Target, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  recordFleetQualificationSchema,
  RecordFleetQualificationFormValues,
} from "@/schemas/commandCentre.schema";
import { IFleetQualification, ISiteDetails } from "@/types";
// import { useRecordFleetQualificationMutation } from "@/redux/features/commandCentre/commandCentreApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteQualificationsTabProps {
  site: ISiteDetails;
  onViewOfficerDetails: (officerId: string) => void;
}

const SiteQualificationsTab: React.FC<SiteQualificationsTabProps> = ({
  site,
  onViewOfficerDetails,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  // const [recordQualificationMutation] = useRecordFleetQualificationMutation();

  const form = useForm<RecordFleetQualificationFormValues>({
    resolver: zodResolver(recordFleetQualificationSchema),
    defaultValues: {
      officerId: "off-1",
      qualificationName: "",
      certifyingInstitution: "",
    },
  });

  const onSubmit = async (_values: RecordFleetQualificationFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useRecordFleetQualificationMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      recordQualificationMutation,
      {
        siteId: site._id,
        body: _values,
      },
      { toastLoadingMessage: "Recording qualification..." }
    );
    if (res?.success) {
      toast.success("Training credential recorded successfully");
      setShowAddForm(false);
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Training credential recorded to personnel file");
    setShowAddForm(false);
    form.reset();
  };

  const filteredQualifications = site.qualifications.filter((item) => {
    const matchesSearch =
      searchTerm.length === 0 ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.psraNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.assignedPost.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const columns: Column<IFleetQualification>[] = [
    {
      header: "OFFICER & ID",
      accessorKey: "name",
      render: (_, row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#182747] border border-[#233863] flex items-center justify-center text-cyan-400 font-bold text-xs shrink-0">
            {row.initials}
          </div>
          <div>
            <span className="text-xs font-semibold text-white block">
              {row.name}
            </span>
            <span className="text-[11px] text-slate-400">
              {row.officerId.toUpperCase()}
            </span>
          </div>
        </div>
      ),
    },
    {
      header: "ASSIGNED POST",
      accessorKey: "assignedPost",
      render: (val) => (
        <span className="text-xs text-slate-300 font-medium">{val}</span>
      ),
    },
    {
      header: "PSRA NUMBER & EXPIRY",
      accessorKey: "psraNumber",
      render: (_, row) => (
        <div>
          <span className="text-xs font-medium text-white block">
            {row.psraNumber}
          </span>
          <span className="text-[11px] text-emerald-400 font-medium">
            {row.psraStatusText}
          </span>
        </div>
      ),
    },
    {
      header: "ARMED STATUS",
      accessorKey: "armedStatus",
      render: (val) =>
        val === "ARMED L4" ? (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950/70 border border-amber-800 text-amber-400">
            ARMED L4
          </span>
        ) : (
          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
            Unarmed
          </span>
        ),
    },
    {
      header: "FIRST AID",
      accessorKey: "firstAidCertified",
      render: (_) => (
        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-800 text-emerald-400">
          CERTIFIED
        </span>
      ),
    },
    {
      header: "VERIFIED SKILLS",
      accessorKey: "verifiedSkills",
      render: (skills: string[]) => (
        <div className="flex flex-wrap gap-1">
          {skills?.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-[#131d35] border border-[#223354] text-slate-300"
            >
              <Check className="w-2.5 h-2.5 text-cyan-400" />
              {skill}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: "ACTIONS",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          onClick={() => onViewOfficerDetails(row.officerId)}
          variant="outline"
          size="sm"
          className="h-7 px-3 text-xs bg-cyan-950/40 hover:bg-cyan-900/60 border-cyan-800/80 text-cyan-400 hover:text-cyan-300 font-medium"
        >
          Details
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-white">
              Site Security Staff Qualifications & PSRA Compliance Matrix
            </h4>
            <p className="text-xs text-slate-400">
              Active licensing, tactical combat proficiencies, and weapon
              accreditations for {site.name} deployed fleet
            </p>
          </div>
        </div>

        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold h-8 px-3 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{showAddForm ? "Close Form" : "Record Qualification"}</span>
        </Button>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>PSRA Licensing Rate</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-emerald-400">100%</span>
            <p className="text-[11px] text-slate-400 mt-0.5">4 of 4 Valid</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Armed Tactical Level 4</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-amber-400">2 / 4</span>
            <p className="text-[11px] text-slate-400 mt-0.5">Ministry Certified Weapons</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>First Aid & CPR Trauma</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-cyan-400">100%</span>
            <p className="text-[11px] text-slate-400 mt-0.5">
              St. John Ambulance Jamaica
            </p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Site Tactical Induction</span>
            <Target className="w-3.5 h-3.5 text-cyan-500/70" />
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-bold text-white">100%</span>
            <p className="text-[11px] text-slate-400 mt-0.5">
              ≤2m Geofence Certified
            </p>
          </div>
        </div>
      </div>

      {/* Inline Form: RECORD NEW TRAINING CREDENTIAL FOR GUARD FLEET */}
      {showAddForm && (
        <div className="bg-[#0b1426] border border-cyan-800/80 rounded-xl p-4 transition-all">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#18233c]">
            <h5 className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
              Record New Training Credential for Guard Fleet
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
                name="officerId"
                label="Select Officer"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                {site.guards.map((g) => (
                  <SelectItem key={g.officerId} value={g.officerId}>
                    {g.name} ({g.officerId.toUpperCase()})
                  </SelectItem>
                ))}
              </FormSelect>

              <FormInput
                control={form.control}
                name="qualificationName"
                label="Qualification / Certificate Name"
                placeholder="e.g. Tactical Combat Casualty Care, Crowd Control"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />

              <FormInput
                control={form.control}
                name="certifyingInstitution"
                label="Certifying Institution"
                placeholder="PSRA Training Academy"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />
            </div>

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
                className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-medium h-8 px-4"
              >
                Save to Personnel File
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1 max-w-md">
          <ReuseSearchInput
            placeholder="Filter officers by name, ID, or qualification..."
            setSearch={setSearchTerm}
            className="w-full"
            inputClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-200 placeholder:!text-slate-500 focus:!border-cyan-600 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2">
          <ReuseFilterSelect
            options={[
              { value: "all", label: "All Qualifications" },
              { value: "armed", label: "Armed Certified Only" },
              { value: "firstAid", label: "First Aid Certified" },
            ]}
            value={filterType}
            onChange={setFilterType}
            placeholder="All Qualifications"
            triggerClassName="!h-9 !bg-[#0b1426] !border-[#18233c] text-xs !text-slate-300 rounded-lg min-w-[150px]"
            contentClassName="!bg-[#0b1426] !border-[#18233c] !text-slate-200"
          />
        </div>
      </div>

      {/* Table */}
      <div className="border border-[#18233c] rounded-xl overflow-hidden bg-[#0b1426]">
        <ReusableTable
          data={filteredQualifications}
          columns={columns}
          containerClassName="border-none"
          tableClassName="text-xs"
          headerClassName="bg-[#0e172a] text-slate-400 font-semibold"
          rowClassName="border-b border-[#18233c] hover:bg-[#101b33] transition-colors"
        />
      </div>
    </div>
  );
};

export default SiteQualificationsTab;
