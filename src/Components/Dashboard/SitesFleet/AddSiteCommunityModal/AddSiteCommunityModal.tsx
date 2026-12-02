import React, { useEffect, useState } from "react";
import { useForm, FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { Button } from "@/Components/ui/button";
import { addSiteCommunitySchema, AddSiteCommunityFormValues } from "@/schemas/sitesFleet.schema";
import { ICreateSiteCommunityPayload, ISiteItem } from "@/types";
import { SfTabNav } from "../shared/SitesFleetShared";
import { SF_BADGE_CYAN, SF_BTN_PRIMARY, SF_BTN_SECONDARY, SF_DIVIDER, SF_MODAL } from "../sitesFleetStyles";
import {
  StepAdminAccount,
  StepBasicIdentity,
  StepPlanContract,
  StepReviewLaunch,
  StepSecurityFleet,
  StepSiteDetails,
} from "./WizardSteps";
import { cn } from "@/lib/utils";
// import { useCreateSiteCommunityMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AddSiteCommunityModalProps {
  open: boolean;
  onClose: () => void;
  /** Design-only hook so the page can show the new row until the list API is wired. */
  onCreated?: (site: ISiteItem) => void;
}

type FieldName = FieldPath<AddSiteCommunityFormValues>;

const STEPS: { label: string; fields: FieldName[] }[] = [
  {
    label: "Basic Identity",
    fields: [
      "communityName",
      "legalEntityName",
      "siteIdentifier",
      "classification",
      "parish",
      "city",
      "streetAddress",
      "officialEmail",
      "officePhone",
    ],
  },
  { label: "Site Details", fields: ["totalLots", "activeGatehouses", "gatehouseDesignations", "deploymentFeatures"] },
  { label: "Admin Account", fields: ["adminFullName", "adminEmail", "adminPhone", "adminTempPassword"] },
  { label: "Plan & Contract", fields: ["tier", "contractStart", "contractEnd", "monthlyRetainer", "slaTarget"] },
  {
    label: "Security Fleet",
    fields: ["rosterGuardFleet", "headOfSecurity", "fieldSupervisor", "minimumPostArming", "antiSleepChallengeRate"],
  },
  { label: "Review & Launch", fields: [] },
];

const DEFAULT_VALUES: AddSiteCommunityFormValues = {
  communityName: "",
  legalEntityName: "",
  siteIdentifier: "",
  classification: "Gated Residential Estate",
  parish: "St. Catherine",
  city: "Spanish Town",
  streetAddress: "",
  officialEmail: "",
  officePhone: "+1 (876) 555-0199",
  totalLots: "120",
  activeGatehouses: "2",
  gatehouseDesignations: "Gate 1 (Main Resident & Visitor), Gate 2 (Commercial / Contractor)",
  deploymentFeatures: ["Armed Perimeter", "Dual Gate", "NFC Patrol Matrix", "Solar Perimeter"],
  adminFullName: "",
  adminEmail: "",
  adminPhone: "",
  adminTempPassword: "",
  tier: "SENTINEL",
  contractStart: new Date(2026, 10, 1),
  contractEnd: new Date(2030, 10, 1),
  monthlyRetainer: "15000",
  slaTarget: "98",
  rosterGuardFleet: "10",
  headOfSecurity: "Captain Anthony Bailey",
  fieldSupervisor: "Sgt. Jhon Doe",
  minimumPostArming: "Armed Tactical (PSRA Firearm)",
  antiSleepChallengeRate: "Every 25 Mins (Standard Security)",
};

/** Maps the flat wizard form into the nested API payload. */
const toPayload = (v: AddSiteCommunityFormValues): ICreateSiteCommunityPayload => ({
  basicIdentity: {
    communityName: v.communityName,
    legalEntityName: v.legalEntityName,
    siteIdentifier: v.siteIdentifier,
    classification: v.classification,
    parish: v.parish,
    city: v.city,
    streetAddress: v.streetAddress,
    officialEmail: v.officialEmail,
    officePhone: v.officePhone,
  },
  siteDetails: {
    totalLots: Number(v.totalLots),
    activeGatehouses: Number(v.activeGatehouses),
    gatehouseDesignations: v.gatehouseDesignations,
    deploymentFeatures: v.deploymentFeatures,
  },
  adminAccount: {
    fullName: v.adminFullName,
    email: v.adminEmail,
    phone: v.adminPhone,
    temporaryPassword: v.adminTempPassword,
  },
  planContract: {
    tier: v.tier,
    contractStart: format(v.contractStart, "yyyy-MM-dd"),
    contractEnd: format(v.contractEnd, "yyyy-MM-dd"),
    monthlyRetainer: Number(v.monthlyRetainer),
    slaTarget: Number(v.slaTarget),
  },
  securityFleet: {
    rosterGuardFleet: Number(v.rosterGuardFleet),
    headOfSecurity: v.headOfSecurity,
    fieldSupervisor: v.fieldSupervisor,
    minimumPostArming: v.minimumPostArming,
    antiSleepChallengeRate: v.antiSleepChallengeRate,
  },
});

const AddSiteCommunityModal: React.FC<AddSiteCommunityModalProps> = ({ open, onClose, onCreated }) => {
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // const [createSiteCommunity] = useCreateSiteCommunityMutation();

  const form = useForm<AddSiteCommunityFormValues>({
    resolver: zodResolver(addSiteCommunitySchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  useEffect(() => {
    if (open) {
      setStep(0);
      form.reset(DEFAULT_VALUES);
    }
  }, [open, form]);

  const isLastStep = step === STEPS.length - 1;

  /** Validates every step from `from` up to (not including) `to`; stops at the first invalid one. */
  const validateThrough = async (from: number, to: number) => {
    for (let i = from; i < to; i++) {
      const ok = await form.trigger(STEPS[i].fields, { shouldFocus: true });
      if (!ok) {
        setStep(i);
        return false;
      }
    }
    return true;
  };

  const goToStep = async (target: number) => {
    if (target <= step) {
      setStep(target);
      return;
    }
    if (await validateThrough(step, target)) setStep(target);
  };

  const handleCreate = async (values: AddSiteCommunityFormValues) => {
    const payload = toPayload(values);
    setIsSubmitting(true);

    // TODO: wire to useCreateSiteCommunityMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      createSiteCommunity,
      { body: payload },
      {
        toastLoadingMessage: "Provisioning community, admin account and guard posts...",
        toastSuccessMessage: `${values.communityName} created & launched`,
      }
    );
    setIsSubmitting(false);
    if (res?.success) onClose();
    return;
    */

    // Design-only fallback:
    onCreated?.({
      _id: `site-${Date.now()}`,
      name: payload.basicIdentity.communityName,
      address: [payload.basicIdentity.streetAddress, payload.basicIdentity.city, payload.basicIdentity.parish]
        .filter(Boolean)
        .join(", "),
      tier: payload.planContract.tier,
      guardsActive: 0,
      guardsRequired: payload.securityFleet.rosterGuardFleet,
      gatesCount: payload.siteDetails.activeGatehouses,
      slaScore: `${payload.planContract.slaTarget}%`,
      openIncidentsCount: 0,
      headOfSecurity: payload.securityFleet.headOfSecurity,
      contractStatus: "PENDING",
    });
    toast.success(`${values.communityName} created & launched`);
    setIsSubmitting(false);
    onClose();
  };

  const handlePrimary = async () => {
    if (isLastStep) {
      await form.handleSubmit(handleCreate, () => {
        toast.error("Some details are missing — please review the highlighted step");
        // Jump back to the first step that has an error
        const errors = form.formState.errors;
        const firstBad = STEPS.findIndex((s) => s.fields.some((f) => f in errors));
        if (firstBad >= 0) setStep(firstBad);
      })();
      return;
    }
    await goToStep(step + 1);
  };

  const tabOptions = STEPS.map((s, idx) => ({
    value: String(idx),
    label: idx === step ? `Step ${idx + 1}: ${s.label}` : s.label,
  }));

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-[calc(100%-2rem)] sm:max-w-[896px]"
      className={cn(SF_MODAL, "max-h-[92vh]")}
      headerClassName="gap-0 text-left"
      titleClassName="text-base font-normal"
      closeButtonClassName="top-7 right-9 text-slate-300 hover:text-white opacity-100 [&_svg]:size-5"
      bodyClassName="px-5 sm:px-[26px] py-4"
      footerClassName="px-5 sm:px-[26px] pb-6 pt-0"
      title={
        <div className="px-5 sm:px-[26px] pt-6">
          <span className={cn(SF_BADGE_CYAN, "font-medium px-2.5 py-1")}>Gemini Secure Command Centre</span>
          <h3 className="text-lg font-semibold text-white mt-3 leading-tight">Add New Community &amp; Operational Site</h3>
          <p className="text-sm text-slate-300 mt-1">
            Configure complete tenant scope, initial Community Super Admin, gate barriers, guard posts, and
            contractual SLA parameters.
          </p>
          <SfTabNav
            className="mt-4"
            options={tabOptions}
            value={String(step)}
            onChange={(v) => goToStep(Number(v))}
          />
        </div>
      }
      footer={
        <div className={cn("w-full flex items-center justify-between gap-3 border-t pt-3", SF_DIVIDER)}>
          <Button
            type="button"
            onClick={step === 0 ? onClose : () => setStep((s) => s - 1)}
            className={SF_BTN_SECONDARY}
          >
            {step === 0 ? "Cancel" : "Previous Step"}
          </Button>
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-slate-300 hidden sm:inline">
              Step {step + 1} of {STEPS.length}
            </span>
            <Button type="button" onClick={handlePrimary} disabled={isSubmitting} className={SF_BTN_PRIMARY}>
              {isLastStep ? "Create & Launch Community" : `Continue to Step ${step + 2}`}
            </Button>
          </div>
        </div>
      }
    >
      <ReuseableForm form={form}>
        {step === 0 && <StepBasicIdentity form={form} />}
        {step === 1 && <StepSiteDetails form={form} />}
        {step === 2 && <StepAdminAccount form={form} />}
        {step === 3 && <StepPlanContract form={form} />}
        {step === 4 && <StepSecurityFleet form={form} />}
        {step === 5 && <StepReviewLaunch form={form} />}
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AddSiteCommunityModal;
