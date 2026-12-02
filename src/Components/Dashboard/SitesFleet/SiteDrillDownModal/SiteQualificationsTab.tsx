import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FlaskConical, Plus, Check } from "lucide-react";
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
} from "@/schemas/sitesFleet.schema";
import { ISiteQualificationItem, ISiteDetail } from "@/types";
import {
  OfficerAvatar,
  SfInlineFormShell,
  SfSectionBanner,
  SfStatCard,
} from "../shared/SitesFleetShared";
import {
  SF_BADGE_AMBER,
  SF_BADGE_EMERALD_OUTLINE,
  SF_BTN_CYAN_OUTLINE,
  SF_BTN_SECONDARY,
  SF_INLINE_INPUT,
  SF_INLINE_LABEL,
  SF_INLINE_SELECT,
  SF_SELECT_CONTENT,
  SF_TEXT_CYAN,
  SF_TEXT_EMERALD,
  SF_TEXT_AMBER,
} from "../sitesFleetStyles";
import { SITE_OFFICER_OPTIONS } from "../mockData";
import { cn } from "@/lib/utils";
// import { useCreateSiteQualificationMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteQualificationsTabProps {
  site: ISiteDetail;
  onViewOfficerDetails: (officerId: string) => void;
}

const QUALIFICATION_FILTERS = [
  { value: "all", label: "All Qualifications" },
  { value: "armed", label: "Armed L4" },
  { value: "unarmed", label: "Unarmed" },
  { value: "firstAid", label: "First Aid Certified" },
];

const SiteQualificationsTab: React.FC<SiteQualificationsTabProps> = ({
  site,
  onViewOfficerDetails,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  // const [createQualificationMutation] = useCreateSiteQualificationMutation();

  const form = useForm<RecordFleetQualificationFormValues>({
    resolver: zodResolver(recordFleetQualificationSchema),
    defaultValues: {
      officerId: SITE_OFFICER_OPTIONS[0]?.value ?? "",
      qualificationName: "",
      certifyingInstitution: "PSRA Training Academy",
    },
  });

  const closeForm = () => {
    setShowAddForm(false);
    form.reset();
  };

  const onSubmit = async (values: RecordFleetQualificationFormValues) => {
    // TODO: wire to useCreateSiteQualificationMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      createQualificationMutation,
      { siteId: site._id, body: values },
      {
        toastLoadingMessage: "Recording qualification...",
        toastSuccessMessage: "Training credential saved to personnel file",
      }
    );
    if (res?.success) closeForm();
    */

    // Design-only fallback:
    toast.success(`"${values.qualificationName}" saved to personnel file`);
    closeForm();
  };

  // Client-side filtering for the design build — swap for API query params later.
  const filteredQualifications = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return site.qualifications.filter((item) => {
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.badgeNumber.toLowerCase().includes(term) ||
        item.psraNumber.toLowerCase().includes(term) ||
        item.verifiedSkills.some((s) => s.toLowerCase().includes(term));
      const matchesFilter =
        filterType === "all" ||
        (filterType === "armed" && item.armedStatus !== "Unarmed") ||
        (filterType === "unarmed" && item.armedStatus === "Unarmed") ||
        (filterType === "firstAid" && item.firstAidCertified);
      return matchesSearch && matchesFilter;
    });
  }, [site.qualifications, searchTerm, filterType]);

  const columns: Column<ISiteQualificationItem>[] = [
    {
      header: "Officer & ID",
      accessorKey: "name",
      width: 205,
      render: (_, row, idx) => (
        <div className="flex items-center gap-2.5">
          <OfficerAvatar initials={row.initials} avatarUrl={row.avatarUrl} size="sm" toneIndex={idx} />
          <div>
            <button
              type="button"
              onClick={() => onViewOfficerDetails(row.officerId)}
              className="text-left text-[13px] font-semibold text-white hover:text-[#00cde8] transition-colors leading-snug"
            >
              {row.name}
            </button>
            <p className="text-[11px] text-slate-300 mt-0.5">{row.badgeNumber}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Assigned Post",
      accessorKey: "assignedPost",
      width: 175,
      render: (val) => (
        <span className="text-[13px] font-semibold text-white leading-snug">{String(val)}</span>
      ),
    },
    {
      header: "PSRA Number & Expiry",
      accessorKey: "psraNumber",
      width: 140,
      render: (_, row) => (
        <div>
          <span className="block text-[13px] font-semibold text-white leading-snug break-words">
            {row.psraNumber}
          </span>
          <span className={cn("text-[11px]", SF_TEXT_EMERALD)}>{row.psraStatusText}</span>
        </div>
      ),
    },
    {
      header: "Armed Status",
      accessorKey: "armedStatus",
      width: 90,
      render: (val) =>
        String(val) === "Unarmed" ? (
          <span className="text-[13px] text-slate-200">Unarmed</span>
        ) : (
          <span className={SF_BADGE_AMBER}>{String(val)}</span>
        ),
    },
    {
      header: "First Aid",
      accessorKey: "firstAidCertified",
      width: 74,
      render: (val) =>
        val ? (
          <span className={SF_BADGE_EMERALD_OUTLINE}>Certified</span>
        ) : (
          <span className="text-[13px] text-slate-400">None</span>
        ),
    },
    {
      header: "Verified Skills",
      accessorKey: "verifiedSkills",
      width: 210,
      render: (_, row) => (
        <div className="flex flex-col items-start gap-1">
          {row.verifiedSkills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 text-[10px] text-slate-200 px-1.5 py-0.5 rounded bg-[#152135] border border-[#34445c]"
            >
              <Check className="w-2.5 h-2.5" />
              {skill}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: 70,
      render: (_, row) => (
        <Button
          type="button"
          onClick={() => onViewOfficerDetails(row.officerId)}
          className={cn(SF_BTN_CYAN_OUTLINE, "h-7 px-3 border-[#014f65]")}
        >
          Details
        </Button>
      ),
    },
  ];

  const summary = site.qualificationSummary;

  return (
    <div className="space-y-4">
      <SfSectionBanner
        icon={<FlaskConical className="w-3.5 h-3.5 text-white" />}
        title="Site Security Staff Qualifications & PSRA Compliance Matrix"
        description={`Active licensing, tactical combat proficiencies, and weapon accreditations for ${site.name} deployed fleet`}
        actions={
          <Button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}
          >
            <Plus className="w-3.5 h-3.5" />
            Record Qualification
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <SfStatCard
          label="PSRA Licensing Rate"
          value={summary.psraLicensingRate}
          valueClassName={SF_TEXT_EMERALD}
          description={summary.psraLicensingDesc}
          className="pb-4"
        />
        <SfStatCard
          label="Armed Tactical Level 4"
          value={summary.armedLevel4}
          valueClassName={SF_TEXT_AMBER}
          description={summary.armedLevel4Desc}
          className="pb-4"
        />
        <SfStatCard
          label="First Aid & CPR Trauma"
          value={summary.firstAidRate}
          valueClassName={SF_TEXT_CYAN}
          description={summary.firstAidDesc}
          className="pb-4"
        />
        <SfStatCard
          label="Site Tactical Induction"
          value={summary.tacticalInductionRate}
          valueClassName="text-white"
          description={summary.tacticalInductionDesc}
          className="pb-4"
        />
      </div>

      {showAddForm && (
        <SfInlineFormShell title="Record New Training Credential for Guard Fleet" onClose={closeForm}>
          <ReuseableForm form={form} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-start">
              <FormSelect
                control={form.control}
                name="officerId"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Select Officer</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                {SITE_OFFICER_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </FormSelect>

              <FormInput
                control={form.control}
                name="qualificationName"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Qualification / Certificate Name</span>}
                placeholder="e.g. Tactical Combat Casualty Care, Crowd Control"
                inputClassName={SF_INLINE_INPUT}
              />

              <FormInput
                control={form.control}
                name="certifyingInstitution"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Certifying Institution</span>}
                placeholder="PSRA Training Academy"
                inputClassName={SF_INLINE_INPUT}
              />
            </div>

            <div className="flex justify-end gap-2.5 mt-5">
              <Button type="button" onClick={closeForm} className={SF_BTN_SECONDARY}>
                Cancel
              </Button>
              <Button type="submit" className={SF_BTN_CYAN_OUTLINE}>
                Save to Personnel File
              </Button>
            </div>
          </ReuseableForm>
        </SfInlineFormShell>
      )}

      {/* Filter bar */}
      <div className="bg-[#05091b] border border-[#26354e] rounded-xl px-1 py-1.5 flex flex-col sm:flex-row sm:items-center gap-2">
        <ReuseSearchInput
          placeholder="Filter officers by name, ID, or qualification..."
          setSearch={setSearchTerm}
          debounceDelay={250}
          className="flex-1"
          inputClassName="!h-9 !bg-transparent !border-transparent !text-sm !text-slate-200 placeholder:!text-slate-400 focus-visible:!ring-0 !shadow-none"
        />
        <ReuseFilterSelect
          options={QUALIFICATION_FILTERS}
          value={filterType}
          onChange={setFilterType}
          className="sm:w-[150px] px-1 sm:px-0 sm:pr-1"
          triggerClassName="!h-[30px] !min-w-0 !w-full !bg-[#05091b] !border-[#34435c] !text-white !text-sm !rounded-lg !px-3"
          contentClassName={SF_SELECT_CONTENT}
        />
      </div>

      {/* Qualifications table */}
      <div className="bg-[#121c30] border border-[#26354d] rounded-xl overflow-hidden">
        <ReusableTable<ISiteQualificationItem>
          data={filteredQualifications}
          columns={columns}
          scroll={false}
          headerRowClassName="bg-[#121c30] hover:bg-[#121c30] border-b border-[#26354d]"
          rowClassName="bg-[#05091b] hover:bg-[#070d22] border-b border-[#26354d] last:border-b-0"
          containerClassName="overflow-x-auto [&_table]:min-w-[960px] [&_th]:text-[10px] [&_th]:font-medium [&_th]:text-slate-300 [&_th]:px-2 [&_th]:py-2.5 [&_th]:leading-tight [&_th]:whitespace-normal [&_td]:px-2 [&_td]:py-2.5"
        />
      </div>
    </div>
  );
};

export default SiteQualificationsTab;
