import React from "react";
import { UseFormReturn } from "react-hook-form";
import { format } from "date-fns";
import { CalendarDays, Check, CircleCheck } from "lucide-react";
import {
  FormBase,
  FormDatePicker,
  FormInput,
  FormSelect,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { AddSiteCommunityFormValues } from "@/schemas/sitesFleet.schema";
import {
  ANTI_SLEEP_RATE_OPTIONS,
  COMMUNITY_CLASSIFICATION_OPTIONS,
  DEPLOYMENT_FEATURE_OPTIONS,
  FIELD_SUPERVISOR_OPTIONS,
  HEAD_OF_SECURITY_OPTIONS,
  JAMAICA_PARISH_OPTIONS,
  POST_ARMING_OPTIONS,
  SUBSCRIPTION_TIER_OPTIONS,
} from "../mockData";
import {
  SF_BADGE_CYAN,
  SF_PANEL,
  SF_WIZARD_INPUT,
  SF_WIZARD_LABEL,
  SF_WIZARD_SELECT,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

type WizardForm = UseFormReturn<AddSiteCommunityFormValues>;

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

const SelectOptions: React.FC<{ options: string[] }> = ({ options }) => (
  <>
    {options.map((opt) => (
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
        placeholder="e,g, Phoenix Park Village 1"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="legalEntityName"
        className={FIELD}
        label={<Label text="Client Legal Entity Name" required />}
        placeholder="e,g, Phoenix Park Village 1 Executive Ltd"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="siteIdentifier"
        className={FIELD}
        label={<Label text="Unique Site Identifier (ID)" required />}
        placeholder="e,g, site ppv3"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormSelect
        control={form.control}
        name="classification"
        className={FIELD}
        label={<Label text="Community Classification / Type" />}
        placeholder="Select classification"
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={COMMUNITY_CLASSIFICATION_OPTIONS} />
      </FormSelect>
      <FormSelect
        control={form.control}
        name="parish"
        className={FIELD}
        label={<Label text="Parish (Jamaica)" required />}
        placeholder="Select parish"
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={JAMAICA_PARISH_OPTIONS} />
      </FormSelect>
      <FormInput
        control={form.control}
        name="city"
        className={FIELD}
        label={<Label text="City / Town / Locality" />}
        placeholder="e,g, Spanish Town"
        inputClassName={SF_WIZARD_INPUT}
      />
    </div>

    <FormInput
      control={form.control}
      name="streetAddress"
      className={cn(FIELD, "pt-1")}
      label={<Label text="Physical Street Address" required />}
      placeholder="e,g, Phoenix Park Village 1 Main Road"
      inputClassName={SF_WIZARD_INPUT}
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3.5 gap-y-3 pt-2 items-start">
      <FormInput
        control={form.control}
        name="officialEmail"
        type="email"
        className={FIELD}
        label={<Label text="Community Official Email" required />}
        placeholder="e,g, example@gmail.com"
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
      <FormInput
        control={form.control}
        name="totalLots"
        className={FIELD}
        label={<Label text="Total Lots / Residential Units" required />}
        placeholder="e,g, 120"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormInput
        control={form.control}
        name="activeGatehouses"
        className={FIELD}
        label={<Label text="Active Gatehouses / Barriers" required />}
        placeholder="e,g, 2"
        inputClassName={SF_WIZARD_INPUT}
      />
    </div>

    <FormInput
      control={form.control}
      name="gatehouseDesignations"
      className={FIELD}
      label={<Label text="Gatehouse Designations & Channel Breakdown" />}
      placeholder="e,g, Gate 1 (Main Resident & Visitor), Gate 2 (Commercial / Contractor)"
      inputClassName={SF_WIZARD_INPUT}
    />

    <FormBase
      control={form.control}
      name="deploymentFeatures"
      className="gap-2"
      label={<Label text="Gatehouse Designations & Channel Breakdown" />}
    >
      {({ value, onChange }) => {
        const selected: string[] = value ?? [];
        const toggle = (feature: string) =>
          onChange(
            selected.includes(feature)
              ? selected.filter((f) => f !== feature)
              : [...selected, feature]
          );
        return (
          <div className="flex flex-wrap gap-2">
            {DEPLOYMENT_FEATURE_OPTIONS.map((feature) => {
              const isOn = selected.includes(feature);
              return (
                <button
                  key={feature}
                  type="button"
                  onClick={() => toggle(feature)}
                  aria-pressed={isOn}
                  className={cn(
                    "inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-sm border transition-colors",
                    isOn
                      ? "bg-[#063849] border-[#006d83] text-[#00bbd4]"
                      : "bg-[#272727] border-[#434343] text-slate-200 hover:border-[#5a5a5a]"
                  )}
                >
                  <Check className="w-3 h-3" />
                  {feature}
                </button>
              );
            })}
          </div>
        );
      }}
    </FormBase>
  </div>
);

// ---------------------------------------------------------------------
// Step 3: Admin Account
// ---------------------------------------------------------------------
export const StepAdminAccount: React.FC<StepProps> = ({ form }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3.5 gap-y-3 items-start">
    <FormInput
      control={form.control}
      name="adminFullName"
      className={FIELD}
      label={<Label text="Administrator Full Name" required />}
      placeholder="e,g, Jhon Doe"
      inputClassName={SF_WIZARD_INPUT}
    />
    <FormInput
      control={form.control}
      name="adminEmail"
      type="email"
      className={FIELD}
      label={<Label text="Administrator Email Address" required />}
      placeholder="example@gmail.com"
      inputClassName={SF_WIZARD_INPUT}
    />
    <FormInput
      control={form.control}
      name="adminPhone"
      type="tel"
      className={FIELD}
      label={<Label text="Mobile Phone" required />}
      placeholder="+1 555 654497"
      inputClassName={SF_WIZARD_INPUT}
    />
    <FormInput
      control={form.control}
      name="adminTempPassword"
      className={FIELD}
      label={<Label text="Initial Temporary Password" required />}
      placeholder="Kaielc#3584"
      inputClassName={SF_WIZARD_INPUT}
    />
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
      label={<Label text={label} />}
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
                <span className={cn(SF_BADGE_CYAN, "font-medium px-2 py-1")}>{tier.badge}</span>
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

    <h4 className="text-sm font-semibold text-white mt-8 mb-3">Contract Billing Terms</h4>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 items-start">
      <DateField form={form} name="contractStart" label="Contract Start" />
      <DateField form={form} name="contractEnd" label="Contract End" />
      <FormInput
        control={form.control}
        name="monthlyRetainer"
        className={FIELD}
        label={<Label text="Monthly Retainer (JMD)" />}
        placeholder="e,g, 15000"
        inputClassName={cn(SF_WIZARD_INPUT, "text-[#01a350]! font-semibold!")}
      />
      <FormInput
        control={form.control}
        name="slaTarget"
        className={FIELD}
        label={<Label text="Contract SLA Target (%)" />}
        placeholder="e,g, 98"
        inputClassName={SF_WIZARD_INPUT}
      />
    </div>
  </div>
);

// ---------------------------------------------------------------------
// Step 5: Security Fleet
// ---------------------------------------------------------------------
export const StepSecurityFleet: React.FC<StepProps> = ({ form }) => (
  <div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-start">
      <FormInput
        control={form.control}
        name="rosterGuardFleet"
        className={FIELD}
        label={<Label text="Roster Guard Fleet Required" required />}
        placeholder="e,g, 10"
        inputClassName={SF_WIZARD_INPUT}
      />
      <FormSelect
        control={form.control}
        name="headOfSecurity"
        className={FIELD}
        label={<Label text="Assigned Head of Security" required />}
        placeholder="Select head of security"
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={HEAD_OF_SECURITY_OPTIONS} />
      </FormSelect>
      <FormSelect
        control={form.control}
        name="fieldSupervisor"
        className={FIELD}
        label={<Label text="Operations Field Supervisor" />}
        placeholder="Select supervisor"
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={FIELD_SUPERVISOR_OPTIONS} />
      </FormSelect>
    </div>

    <h4 className="text-sm font-semibold text-white mt-6 mb-3">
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
        <SelectOptions options={POST_ARMING_OPTIONS} />
      </FormSelect>
      <FormSelect
        control={form.control}
        name="antiSleepChallengeRate"
        className={FIELD}
        label={<Label text="Night Anti-Sleep Challenge Rate" />}
        triggerClassName={SF_WIZARD_SELECT}
      >
        <SelectOptions options={ANTI_SLEEP_RATE_OPTIONS} />
      </FormSelect>
    </div>
  </div>
);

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

const fmtMonth = (d?: Date) => (d ? format(d, "MMMM yyyy") : "");

export const StepReviewLaunch: React.FC<StepProps> = ({ form }) => {
  const v = form.getValues();
  const tier = SUBSCRIPTION_TIER_OPTIONS.find((t) => t.value === v.tier);

  return (
    <div className={cn(SF_PANEL, "border-[#29384f] px-4 py-4")}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
        <ReviewSection
          title="Basic Identity"
          rows={[
            { label: "Name", value: v.communityName },
            { label: "Client Legal Entity Name", value: v.legalEntityName },
            { label: "Unique Site Identifier (ID) ", value: v.siteIdentifier },
            { label: "Community Classification / Type ", value: v.classification },
            { label: "Address ", value: [v.city, v.streetAddress].filter(Boolean).join(", ") },
            { label: "Community Official Email ", value: v.officialEmail },
            { label: "Gatehouse / Community Office Phone ", value: v.officePhone },
          ]}
        />
        <ReviewSection
          title="Site Details"
          rows={[
            { label: "Total Lots / Residential Units", value: v.totalLots },
            { label: "Active Gatehouses / Barriers", value: v.activeGatehouses },
            { label: "Gatehouse Designations & Channel Breakdown ", value: v.gatehouseDesignations },
            {
              label: "Gatehouse Designations & Channel Breakdown ",
              value: v.deploymentFeatures.length ? `${v.deploymentFeatures.join(", ")}.` : "",
            },
          ]}
        />
        <ReviewSection
          title="Admin Account"
          rows={[
            { label: "Administrator Name", value: v.adminFullName },
            { label: "Administrator Email Address", value: v.adminEmail },
            { label: "Mobile Phone ", value: v.adminPhone },
            { label: "Initial Temporary Credential ", value: v.adminTempPassword },
          ]}
        />
        <ReviewSection
          title="Plan & Contract"
          rows={[
            { label: "Tier", value: tier?.badge },
            {
              label: "Contact Timeline",
              value: v.contractStart && v.contractEnd ? `${fmtMonth(v.contractStart)} - ${fmtMonth(v.contractEnd)}` : "",
            },
            { label: "Monthly Retainer (JMD) ", value: v.monthlyRetainer },
            { label: "Contract SLA Target (%) ", value: v.slaTarget ? `${v.slaTarget}%` : "" },
          ]}
        />
        <ReviewSection
          title="Security Fleet"
          rows={[
            { label: "Roster Guard Fleet Required", value: v.rosterGuardFleet },
            { label: "Assigned Head of Security ", value: v.headOfSecurity },
            { label: "Operations Field Supervisor ", value: v.fieldSupervisor },
            { label: "Minimum Guard Post Arming ", value: v.minimumPostArming },
            { label: "Night Anti-Sleep Challenge Rate ", value: v.antiSleepChallengeRate },
          ]}
        />
      </div>
    </div>
  );
};

