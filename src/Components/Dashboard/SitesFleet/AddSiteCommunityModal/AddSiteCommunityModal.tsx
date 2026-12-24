import React, { useEffect, useState } from "react";
import { useForm, FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { CommunityFormValues, createCommunitySchema, editCommunitySchema } from "@/schemas/sitesFleet.schema";
import {
  useCreateCommunityMutation,
  useGetCommunityQuery,
  useUpdateCommunityMutation,
} from "@/redux/features/sitesFleet/sitesFleetApi";
import { useAddGuardToCommunityMutation } from "@/redux/features/guard/guardApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { SfTabNav } from "../shared/SitesFleetShared";
import { SF_BADGE_CYAN, SF_BTN_PRIMARY, SF_BTN_SECONDARY, SF_DIVIDER, SF_MODAL } from "../sitesFleetStyles";
import {
  communityToForm,
  emptyCommunityForm,
  formToCommunityRequest,
  formToCreateRequest,
} from "../communityFormMapper";
import {
  StepAdminAccount,
  StepBasicIdentity,
  StepPlanContract,
  StepReviewLaunch,
  StepSecurityFleet,
  StepSiteDetails,
} from "./WizardSteps";
import { cn } from "@/lib/utils";

interface AddSiteCommunityModalProps {
  onClose: () => void;
  /** Set to edit an existing community; leave out to create one. */
  communityId?: number;
}

type FieldName = FieldPath<CommunityFormValues>;
type StepKey = "identity" | "site" | "admin" | "plan" | "fleet" | "review";

const ALL_STEPS: { key: StepKey; label: string; fields: FieldName[] }[] = [
  {
    key: "identity",
    label: "Basic Identity",
    fields: [
      "communityName",
      "legalEntityName",
      "classification",
      "parish",
      "city",
      "streetAddress",
      "officialEmail",
      "officePhone",
    ],
  },
  { key: "site", label: "Site Details", fields: ["phases", "totalLots", "activeGatehouses", "boundary"] },
  {
    key: "admin",
    label: "Admin Account",
    fields: ["adminFirstName", "adminLastName", "adminEmail", "adminPhone", "adminPassword"],
  },
  { key: "plan", label: "Plan & Contract", fields: ["tier", "contractStart", "contractEnd"] },
  { key: "fleet", label: "Security Fleet", fields: ["guards", "minimumPostArming", "antiSleepTime"] },
  { key: "review", label: "Review & Launch", fields: [] },
];

const EDIT_STEPS = ALL_STEPS.map((s) => (s.key === "review" ? { ...s, label: "Review & Save" } : s));

const AddSiteCommunityModal: React.FC<AddSiteCommunityModalProps> = ({ onClose, communityId }) => {
  const isEdit = communityId !== undefined;
  const steps = isEdit ? EDIT_STEPS : ALL_STEPS;
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReady, setIsReady] = useState(!isEdit);

  const [createCommunity] = useCreateCommunityMutation();
  const [updateCommunity] = useUpdateCommunityMutation();
  const [addGuardToCommunity] = useAddGuardToCommunityMutation();
  const { data, isFetching, isError } = useGetCommunityQuery(communityId ?? 0, {
    skip: !isEdit,
    refetchOnMountOrArgChange: true,
  });
  const community = data?.data;

  const form = useForm<CommunityFormValues>({
    resolver: zodResolver(isEdit ? editCommunitySchema : createCommunitySchema),
    defaultValues: emptyCommunityForm(),
    mode: "onTouched",
  });

  useEffect(() => {
    // Fill the form before the steps render: a select that mounts empty clears a saved value it has no option for.
    if (isReady || isFetching || isError || !community) return;
    form.reset(communityToForm(community));
    setIsReady(true);
  }, [isReady, isFetching, isError, community, form]);

  // Tags, selects and the map never blur, so "onTouched" alone would leave their errors on screen.
  useEffect(() => {
    const subscription = form.watch((_values, { name }) => {
      if (name && form.getFieldState(name).error) form.trigger(name);
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const isLastStep = step === steps.length - 1;
  const stepKey = steps[step].key;

  /** Validates every step from `from` up to (not including) `to`; stops at the first invalid one. */
  const validateThrough = async (from: number, to: number) => {
    for (let i = from; i < to; i++) {
      const ok = await form.trigger(steps[i].fields, { shouldFocus: true });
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

  const assignGuards = async (newCommunityId: number | undefined, values: CommunityFormValues) => {
    const rows = values.guards.filter((row) => row.guardId);
    let failed = 0;
    for (const row of rows) {
      const res = newCommunityId
        ? await tryCatchWrapper(
            addGuardToCommunity,
            {
              body: {
                community_id: newCommunityId,
                guard_id: Number(row.guardId),
                designation: row.designation,
                assigned_tactical_post: row.assignedGate,
              },
            },
            { showToast: false }
          )
        : null;
      if (!res?.success) failed++;
    }
    if (failed) {
      toast.error(
        `The community was created, but ${failed} of ${rows.length} guards could not be assigned. Add them from its Guards tab.`,
        { duration: 8000 }
      );
    }
  };

  const handleSave = async (values: CommunityFormValues) => {
    setIsSubmitting(true);
    const res = isEdit
      ? await tryCatchWrapper(
          updateCommunity,
          { params: { id: communityId }, body: formToCommunityRequest(values) },
          { toastLoadingMessage: "Saving community..." }
        )
      : await tryCatchWrapper(
          createCommunity,
          { body: formToCreateRequest(values) },
          { toastLoadingMessage: "Creating community and admin account..." }
        );
    if (res?.success && !isEdit) await assignGuards(res.data?.id, values);
    setIsSubmitting(false);
    if (res?.success) onClose();
  };

  const handlePrimary = async () => {
    if (!isLastStep) {
      await goToStep(step + 1);
      return;
    }
    await form.handleSubmit(handleSave, (errors) => {
      toast.error("Some details are missing. Please check the highlighted step.");
      const firstBad = steps.findIndex((s) => s.fields.some((f) => f in errors));
      if (firstBad >= 0) setStep(firstBad);
    })();
  };

  const tabOptions = steps.map((s, idx) => ({
    value: String(idx),
    label: idx === step ? `Step ${idx + 1}: ${s.label}` : s.label,
  }));

  return (
    <ReusableModal
      open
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
          <h3 className="text-lg font-semibold text-white mt-3 leading-tight">
            {isEdit ? "Edit Community & Operational Site" : "Add New Community & Operational Site"}
          </h3>
          <p className="text-sm text-slate-300 mt-1">
            {isEdit
              ? "Update the community's identity, boundary, gate barriers, plan, and guard post parameters."
              : "Configure complete tenant scope, initial Community Super Admin, gate barriers, guard posts, and contractual SLA parameters."}
          </p>
          <SfTabNav
            className="mt-4"
            options={tabOptions}
            value={String(step)}
            onChange={(v) => isReady && goToStep(Number(v))}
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
              Step {step + 1} of {steps.length}
            </span>
            <Button type="button" onClick={handlePrimary} disabled={isSubmitting || !isReady} className={SF_BTN_PRIMARY}>
              {isLastStep ? (isEdit ? "Save Changes" : "Create & Launch Community") : `Continue to Step ${step + 2}`}
            </Button>
          </div>
        </div>
      }
    >
      {isReady ? (
        <ReuseableForm form={form}>
          {stepKey === "identity" && <StepBasicIdentity form={form} />}
          {stepKey === "site" && <StepSiteDetails form={form} />}
          {stepKey === "admin" && <StepAdminAccount form={form} isEdit={isEdit} />}
          {stepKey === "plan" && <StepPlanContract form={form} />}
          {stepKey === "fleet" && <StepSecurityFleet form={form} isEdit={isEdit} />}
          {stepKey === "review" && <StepReviewLaunch form={form} isEdit={isEdit} />}
        </ReuseableForm>
      ) : (
        <div className="flex justify-center py-20">
          {isError && !isFetching ? <p className="text-sm text-slate-300">Could not load this community. Close and try again.</p> : <SpinLoader />}
        </div>
      )}
    </ReusableModal>
  );
};

export default AddSiteCommunityModal;
