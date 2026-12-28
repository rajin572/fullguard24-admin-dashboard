import React from "react";
import { useFieldArray, UseFormReturn } from "react-hook-form";
import { format } from "date-fns";
import { CalendarDays, CircleCheck, Plus, X } from "lucide-react";
import {
  FormBase,
  FormDatePicker,
  FormInput,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import { CommunityFormValues } from "@/schemas/sitesFleet.schema";
import BoundaryMap from "../shared/BoundaryMap";
import GuardAssignmentFields from "../shared/GuardAssignmentFields";
import TagInput from "../shared/TagInput";
import {
  ANTI_SLEEP_TIME_OPTIONS,
  antiSleepLabel,
  COMMUNITY_CLASSIFICATION_OPTIONS,
  JAMAICA_PARISH_OPTIONS,
  POST_ARMING_OPTIONS,
  SUBSCRIPTION_TIER_OPTIONS,
} from "../sitesFleetOptions";
import {
  SF_BADGE_CYAN,
  SF_BTN_PRIMARY,
  SF_PANEL,
  SF_WIZARD_INPUT,
  SF_WIZARD_LABEL,
  SF_WIZARD_SELECT,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

type WizardForm = UseFormReturn<CommunityFormValues>;

interface StepProps {
  form: WizardForm;
}

// ---------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------
const Label: React.FC<{ text: string; required?: boolean }> = ({ text, required }) => (
  <span className={SF_WIZARD_LABEL}>
    {text}
    {required && <span className="text-[#ef4444] ml-0.5">*</span>}
  </span>
);

const FIELD = "gap-1.5";

/** `current` keeps a saved value selectable when it isn't one of our options. */
const SelectOptions: React.FC<{ options: string[]; current?: string }> = ({ options, current }) => (
  <>
    {(current && !options.includes(current) ? [current, ...options] : options).map((opt) => (
      <SelectItem key={opt} value={opt}>
        {opt}
      </SelectItem>
    ))}
  </>
);

// ---------------------------------------------------------------------
// Step 1: Basic Identity
// ---------------------------------------------------------------------
export const StepBasicIdentity: React.FC<StepProps> = ({ form }) => (
  <div className="space-y-3">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3.5 gap-y-3 items-start">
      <FormInput
        control={form.control}
        name="communityName"
        className={FIELD}
        label={<Label text="Community / Estate Name" required />}
        placeholder="e.g. Palm Grove Village 1"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="legalEntityName"
        className={FIELD}
        label={<Label text="Client Legal Entity Name" required />}
        placeholder="e.g. Palm Grove Village 1 Executive Ltd"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormSelect
        control={form.control}
        name="classification"
        className={FIELD}
        label={<Label text="Community Classification / Type" required />}
        placeholder="Select classification"
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={COMMUNITY_CLASSIFICATION_OPTIONS} current={form.getValues("classification")} />
      </FormSelect>
      <FormSelect
        control={form.control}
        name="parish"
        className={FIELD}
        label={<Label text="Parish (Jamaica)" required />}
        placeholder="Select parish"
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={JAMAICA_PARISH_OPTIONS} current={form.getValues("parish")} />
      </FormSelect>
      <FormInput
        control={form.control}
        name="city"
        className={FIELD}
        label={<Label text="City / Town / Locality" />}
        placeholder="e.g. Spanish Town"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="streetAddress"
        className={FIELD}
        label={<Label text="Physical Street Address" required />}
        placeholder="e.g. Palm Grove Village 1 Main Road"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="officialEmail"
        type="email"
        className={FIELD}
        label={<Label text="Community Official Email" required />}
        placeholder="e.g. example@gmail.com"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="officePhone"
        type="tel"
        className={FIELD}
        label={<Label text="Gatehouse / HOA Office Phone" required />}
        placeholder="+1 (876) 555-0199"
        inputClassName={SF_WIZARD_INPUT}
      />
    </div>
  </div>
);

// ---------------------------------------------------------------------
// Step 2: Site Details
// ---------------------------------------------------------------------
export const StepSiteDetails: React.FC<StepProps> = ({ form }) => (
  <div className="space-y-3.5">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3.5 gap-y-3 items-start">
      <FormBase
        control={form.control}
        name="phases"
        className={FIELD}
        label={<Label text="Input Phases" required />}
      >
        {({ value, onChange, id }) => (
          <TagInput id={id} value={value} onChange={onChange} placeholder="Type a phase and press Enter" />
        )}
      </FormBase>
      <FormInput
        control={form.control}
        name="totalLots"
        className={FIELD}
        label={<Label text="Total Lots / Residential Units (Maximum)" required />}
        placeholder="e.g. 250"
        inputClassName={SF_WIZARD_INPUT}
      />
    </div>

    <FormBase
      control={form.control}
      name="activeGatehouses"
      className={FIELD}
      label={<Label text="Active Gatehouses / Barriers" required />}
    >
      {({ value, onChange, id }) => (
        <TagInput
          id={id}
          value={value}
          onChange={onChange}
          placeholder="Type a gate and press Enter, e.g. Gate 1: Avenue Gate"
        />
      )}
    </FormBase>

    <FormBase
      control={form.control}
      name="boundary"
      className={FIELD}
      label={<Label text="Community Boundary" required />}
    >
      {({ value, onChange }) => <BoundaryMap value={value} onChange={onChange} />}
    </FormBase>
  </div>
);

// ---------------------------------------------------------------------
// Step 3: Admin Account
// ---------------------------------------------------------------------
export const StepAdminAccount: React.FC<StepProps & { isEdit: boolean }> = ({ form, isEdit }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3.5 gap-y-3 items-start">
    <FormInput
      control={form.control}
      name="adminFirstName"
      className={FIELD}
      label={<Label text="Administrator First Name" required />}
      placeholder="e.g. John"
      inputClassName={SF_WIZARD_INPUT}
    />
    <FormInput
      control={form.control}
      name="adminLastName"
      className={FIELD}
      label={<Label text="Administrator Last Name" required />}
      placeholder="e.g. Doe"
      inputClassName={SF_WIZARD_INPUT}
    />
    <FormInput
      control={form.control}
      name="adminEmail"
      type="email"
      className={FIELD}
      label={<Label text={isEdit ? "Administrator Email Address (cannot be changed here)" : "Administrator Email Address"} required={!isEdit} />}
      disabled={isEdit}
      placeholder="example@gmail.com"
      inputClassName={SF_WIZARD_INPUT}
    />
    <FormInput
      control={form.control}
      name="adminPhone"
      type="tel"
      className={FIELD}
      label={<Label text="Mobile Phone" required />}
      placeholder="+1 (876) 555-0142"
      inputClassName={SF_WIZARD_INPUT}
    />
    {!isEdit && (
      <FormInput
        control={form.control}
        name="adminPassword"
        className={FIELD}
        label={<Label text="Initial Temporary Password" required />}
        placeholder="At least 8 characters"
        inputClassName={SF_WIZARD_INPUT}
      />
    )}
  </div>
);

// ---------------------------------------------------------------------
// Step 4: Plan & Contract
// ---------------------------------------------------------------------
const DateField: React.FC<{ form: WizardForm; name: "contractStart" | "contractEnd"; label: string }> = ({
  form,
  name,
  label,
}) => (
  <div className="relative">
    <FormDatePicker
      control={form.control}
      name={name}
      className={FIELD}
      label={<Label text={label} required />}
      placeholder="DD-MMM-YYYY"
      formatString="dd-MMM-yyyy"
      showIcon={false}
      triggerClassName="h-[34px] px-3 pr-9 rounded-md bg-[#05091b] border-[#2b3b54] text-sm text-slate-200 shadow-none focus:border-[#08a4cb]"
    />
    <CalendarDays className="absolute right-3 top-[30px] w-4 h-4 text-slate-300 pointer-events-none" />
  </div>
);

export const StepPlanContract: React.FC<StepProps> = ({ form }) => (
  <div>
    <FormBase control={form.control} name="tier">
      {({ value, onChange }) => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5" role="radiogroup">
          {SUBSCRIPTION_TIER_OPTIONS.map((tier) => {
            const isSelected = value === tier.value;
            return (
              <button
                key={tier.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onChange(tier.value)}
                className={cn(
                  "relative text-left rounded-xl px-2.5 pt-2.5 pb-3 min-h-[106px] transition-colors",
                  isSelected ? "bg-[#0c5065]" : "bg-[#05091b] hover:bg-[#0a1226]"
                )}
              >
                <span className={cn(SF_BADGE_CYAN, "font-medium px-2 py-1")}>{tier.value}</span>
                {isSelected && (
                  <CircleCheck className="absolute right-2.5 top-2.5 w-5 h-5 text-[#0c5065] fill-[#00cee8]" />
                )}
                <span className="block text-sm font-semibold text-white uppercase mt-3 leading-[15px] pr-4">
                  {tier.title}
                </span>
                <span className="block text-xs font-semibold text-[#00bbd4] mt-2.5">{tier.price}</span>
              </button>
            );
          })}
        </div>
      )}
    </FormBase>

    <h4 className="text-sm font-semibold text-white mt-8 mb-3">Contract Term</h4>
    <div className="grid grid-cols-2 gap-3.5 items-start">
      <DateField form={form} name="contractStart" label="Contract Start" />
      <DateField form={form} name="contractEnd" label="Contract End" />
    </div>
  </div>
);

// ---------------------------------------------------------------------
// Step 5: Security Fleet
// ---------------------------------------------------------------------
export const EMPTY_GUARD_ROW = { guardId: "", designation: "", assignedGate: "" };

const GuardAssignments: React.FC<StepProps> = ({ form }) => {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "guards" });

  return (
    <div>
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-xs text-slate-300">
          Optional. Guards are assigned right after the community is created.
        </p>
        <Button type="button" onClick={() => append(EMPTY_GUARD_ROW)} className={cn(SF_BTN_PRIMARY, "gap-1 shrink-0")}>
          <Plus className="size-3.5" />
          Add Guard
        </Button>
      </div>

      <div className="space-y-3">
        {fields.map((row, index) => (
          <div key={row.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-3.5 items-start">
            <GuardAssignmentFields
              control={form.control}
              names={{
                guardId: `guards.${index}.guardId`,
                designation: `guards.${index}.designation`,
                assignedGate: `guards.${index}.assignedGate`,
              }}
              gates={form.getValues("activeGatehouses")}
            />
            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`Remove guard ${index + 1}`}
              className="md:mt-[26px] h-6 w-6 flex items-center justify-center rounded text-slate-400 hover:text-white hover:bg-white/5"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const StepSecurityFleet: React.FC<StepProps & { isEdit: boolean }> = ({ form, isEdit }) => {
  const antiSleepTime = form.getValues("antiSleepTime");
  const hasPreset = ANTI_SLEEP_TIME_OPTIONS.some((o) => o.value === antiSleepTime);

  return (
    <div>
      {!isEdit && <GuardAssignments form={form} />}

      <h4 className={cn("text-sm font-semibold text-white mb-3", !isEdit && "mt-6")}>
        Tactical Arming &amp; Anti-Sleep Liveness Parameters
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-start">
        <FormSelect
          control={form.control}
          name="minimumPostArming"
          className={FIELD}
          label={<Label text="Minimum Guard Post Arming" />}
          triggerClassName={SF_WIZARD_SELECT}
        >
          <SelectOptions options={POST_ARMING_OPTIONS} current={form.getValues("minimumPostArming")} />
        </FormSelect>
        <FormSelect
          control={form.control}
          name="antiSleepTime"
          className={FIELD}
          label={<Label text="Anti-Sleep Challenge Time Period" />}
          triggerClassName={SF_WIZARD_SELECT}
        >
          {!hasPreset && antiSleepTime && (
            <SelectItem value={antiSleepTime}>{antiSleepLabel(antiSleepTime)}</SelectItem>
          )}
          {ANTI_SLEEP_TIME_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </FormSelect>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------
// Step 6: Review & Launch
// ---------------------------------------------------------------------
const ReviewSection: React.FC<{ title: string; rows: { label: string; value: React.ReactNode }[] }> = ({
  title,
  rows,
}) => (
  <div>
    <h5 className="text-[13px] font-bold text-white uppercase underline underline-offset-2 mb-2">{title}</h5>
    <div className="space-y-2">
      {rows.map((row, idx) => (
        <p key={`${idx}-${row.label}`} className="text-[11px] text-slate-300 leading-snug">
          {row.label}: <span className="font-bold text-white">{row.value || "—"}</span>
        </p>
      ))}
    </div>
  </div>
);

const fmtDate = (d?: Date) => (d ? format(d, "dd MMM yyyy") : "");

export const StepReviewLaunch: React.FC<StepProps & { isEdit: boolean }> = ({ form, isEdit }) => {
  const v = form.getValues();

  return (
    <div className={cn(SF_PANEL, "border-[#29384f] px-4 py-4")}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
        <ReviewSection
          title="Basic Identity"
          rows={[
            { label: "Name", value: v.communityName },
            { label: "Client Legal Entity Name", value: v.legalEntityName },
            { label: "Community Classification / Type ", value: v.classification },
            { label: "Address ", value: [v.streetAddress, v.city, v.parish].filter(Boolean).join(", ") },
            { label: "Community Official Email ", value: v.officialEmail },
            { label: "Gatehouse / Community Office Phone ", value: v.officePhone },
          ]}
        />
        <ReviewSection
          title="Site Details"
          rows={[
            { label: "Phases", value: v.phases.join(", ") },
            { label: "Total Lots / Residential Units (Maximum)", value: v.totalLots },
            { label: "Active Gatehouses / Barriers", value: v.activeGatehouses.join(", ") },
            { label: "Community Boundary", value: `${v.boundary.length} points` },
          ]}
        />
        <ReviewSection
          title="Admin Account"
          rows={[
            { label: "Administrator Name", value: `${v.adminFirstName} ${v.adminLastName}` },
            { label: "Administrator Email Address", value: v.adminEmail },
            { label: "Mobile Phone", value: v.adminPhone },
            ...(isEdit ? [] : [{ label: "Initial Temporary Credential", value: v.adminPassword }]),
          ]}
        />
        <ReviewSection
          title="Plan & Contract"
          rows={[
            { label: "Tier", value: v.tier },
            {
              label: "Contract Timeline",
              value: v.contractStart && v.contractEnd ? `${fmtDate(v.contractStart)} - ${fmtDate(v.contractEnd)}` : "",
            },
          ]}
        />
        <ReviewSection
          title="Security Fleet"
          rows={[
            ...(isEdit ? [] : [{ label: "Guards", value: v.guards.filter((g) => g.guardId).length || "None yet" }]),
            { label: "Minimum Guard Post Arming", value: v.minimumPostArming },
            { label: "Anti-Sleep Challenge Time Period", value: antiSleepLabel(v.antiSleepTime) },
          ]}
        />
      </div>
    </div>
  );
};

