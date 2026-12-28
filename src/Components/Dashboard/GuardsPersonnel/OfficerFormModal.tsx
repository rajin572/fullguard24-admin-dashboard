import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield, Upload } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormBase,
  FormDatePicker,
  FormInput,
  FormSelect,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { Checkbox } from "@/Components/ui/checkbox";
import { NO_SITE, OfficerFormValues, officerSchema } from "@/schemas/guardsPersonnel.schema";
import { useGetCommunitiesQuery } from "@/redux/features/sitesFleet/sitesFleetApi";
import {
  useAddGuardToCommunityMutation,
  useCreateGuardMutation,
  useLazyGetGuardsQuery,
  useUpdateGuardMutation,
} from "@/redux/features/guard/guardApi";
import { IGuard } from "@/types";
import {
  SF_BTN_CYAN_OUTLINE,
  SF_BTN_SECONDARY,
  SF_DIVIDER,
  SF_MODAL,
  SF_PANEL,
  SF_WIZARD_INPUT,
  SF_WIZARD_SELECT,
} from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import {
  ENDORSEMENT_OPTIONS,
  formToCreateRequest,
  formToUpdateRequest,
  officerToForm,
  OPERATIONAL_ROLE_OPTIONS,
  savedLockedFields,
} from "./officerFormMapper";
import { cn } from "@/lib/utils";

interface OfficerFormModalProps {
  onClose: () => void;
  /** Set to edit an officer; leave out to enrol a new one. */
  guard?: IGuard;
}

type TextField = Exclude<keyof OfficerFormValues, "psraExpiresAt" | "endorsements" | "faceImage">;

const FIELD = "gap-1.5";
const INPUT = cn(SF_WIZARD_INPUT, "text-[13px]! placeholder:text-slate-500!");
const SELECT = cn(SF_WIZARD_SELECT, "text-[13px]!");

const Label: React.FC<{ text: string; required?: boolean }> = ({ text, required }) => (
  <span className="text-[10px] font-semibold uppercase text-slate-400">
    {text}
    {required && <span className="text-[#ef4444] ml-0.5">*</span>}
  </span>
);

const OfficerFormModal: React.FC<OfficerFormModalProps> = ({ onClose, guard }) => {
  const isEdit = !!guard;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createGuard] = useCreateGuardMutation();
  const [updateGuard] = useUpdateGuardMutation();
  const [addGuardToCommunity] = useAddGuardToCommunityMutation();
  const [findGuards] = useLazyGetGuardsQuery();
  const { data: communitiesData } = useGetCommunitiesQuery(undefined, { skip: isEdit });
  const communities = communitiesData?.data ?? [];

  const savedFields = guard ? savedLockedFields(guard) : [];
  const form = useForm<OfficerFormValues>({
    resolver: zodResolver(officerSchema(isEdit ? "edit" : "enrol", savedFields)),
    defaultValues: officerToForm(guard),
    mode: "onTouched",
  });

  // Selects, the date and the photo never blur, so "onTouched" alone would leave their errors on screen.
  useEffect(() => {
    const subscription = form.watch((_values, { name }) => {
      if (name && form.getFieldState(name).error) form.trigger(name);
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const siteId = form.watch("siteId");
  const role = form.getValues("operationalRole");
  const roles = role && !OPERATIONAL_ROLE_OPTIONS.includes(role) ? [role, ...OPERATIONAL_ROLE_OPTIONS] : OPERATIONAL_ROLE_OPTIONS;
  const endorsementOptions = [...new Set([...ENDORSEMENT_OPTIONS, ...(guard?.endorsements ?? [])])];

  const findUserIdByEmail = async ({ firstName, email }: OfficerFormValues) => {
    const { data } = await findGuards({ search: firstName, per_page: 100 });
    return data?.data?.data.find(({ user }) => user?.email.toLowerCase() === email.toLowerCase())?.user_id;
  };

  const assignToSite = async (createdUserId: number | undefined, values: OfficerFormValues) => {
    const site = communities.find((community) => String(community.id) === values.siteId);
    if (!site) return;
    // The add guard response may come without the new guard's record.
    const userId = createdUserId ?? (await findUserIdByEmail(values));
    const res = userId
      ? await tryCatchWrapper(
          addGuardToCommunity,
          {
            body: {
              community_id: site.id,
              guard_id: userId,
              designation: values.operationalRole,
              assigned_tactical_post: values.tacticalPost,
            },
          },
          { showToast: false }
        )
      : null;
    if (!res?.success) {
      toast.error(`The officer was enrolled, but could not be assigned to ${site.name}. Add them from its Guards tab.`, {
        duration: 8000,
      });
    }
  };

  const handleSave = async (values: OfficerFormValues) => {
    setIsSubmitting(true);
    const res = guard
      ? await tryCatchWrapper(
          updateGuard,
          { params: { id: guard.id }, body: formToUpdateRequest(values) },
          { toastLoadingMessage: "Saving officer..." }
        )
      : await tryCatchWrapper(
          createGuard,
          { body: formToCreateRequest(values) },
          { toastLoadingMessage: "Enrolling officer..." }
        );
    if (res?.success && !guard) await assignToSite(res.data?.user_id, values);
    setIsSubmitting(false);
    if (res?.success) onClose();
  };

  const textField = (name: TextField, label: string, placeholder: string, required = false, type = "text") => (
    <FormInput
      control={form.control}
      name={name}
      type={type}
      className={FIELD}
      label={<Label text={label} required={required} />}
      placeholder={placeholder}
      inputClassName={INPUT}
    />
  );
  const isRequired = (field: (typeof savedFields)[number]) => !isEdit || savedFields.includes(field);

  return (
    <ReusableModal
      open
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-[calc(100%-2rem)] sm:max-w-[560px]"
      className={cn(SF_MODAL, "max-h-[92vh]")}
      headerClassName="gap-0 text-left px-6 pt-6"
      titleClassName="text-base font-normal"
      closeButtonClassName="top-7 right-6 text-slate-300 hover:text-white opacity-100 [&_svg]:size-5"
      bodyClassName="px-6 py-4"
      footerClassName="px-6 pb-4 pt-0"
      title={
        <div className={cn("flex items-center gap-3 border-b pb-4 pr-8", SF_DIVIDER)}>
          <span className="flex size-[38px] shrink-0 items-center justify-center rounded-lg border border-[#006d83] bg-[#073848] text-[#00bbd4]">
            <Shield className="size-4" />
          </span>
          <div>
            <h3 className="text-base font-semibold leading-tight text-white">
              {isEdit ? "Edit Security Officer" : "Enrol Tactical Security Officer"}
            </h3>
            <p className="mt-1 text-[11px] leading-tight text-slate-400">
              {isEdit
                ? "Update contact details, PSRA compliance and certified endorsements"
                : "Onboard guard into Gemini Secure workforce roster and PSRA compliance registry"}
            </p>
          </div>
        </div>
      }
      footer={
        <div className={cn("flex w-full items-center justify-end gap-2 border-t pt-3", SF_DIVIDER)}>
          <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
            Cancel
          </Button>
          <Button type="button" onClick={form.handleSubmit(handleSave)} disabled={isSubmitting} className={SF_BTN_CYAN_OUTLINE}>
            {isEdit ? "Save Changes" : "Complete Enrolment"}
          </Button>
        </div>
      }
    >
      <ReuseableForm form={form} onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          {textField("firstName", "First Name", "e.g. Delroy", true)}
          {textField("lastName", "Last Name", "e.g. Barrett", true)}
          {!isEdit && textField("email", "Email Address", "officer@example.com", true, "email")}
          {!isEdit && textField("password", "Initial Temporary Password", "At least 8 characters", true)}
          <FormSelect
            control={form.control}
            name="operationalRole"
            className={FIELD}
            label={<Label text="Operational Role" />}
            placeholder="Select role"
            triggerClassName={SELECT}
          >
            {roles.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </FormSelect>
          {textField("baseSalary", "Base Salary", "e.g. 120000", isRequired("baseSalary"))}
          {!isEdit && (
            <>
              <FormSelect
                control={form.control}
                name="siteId"
                className={FIELD}
                label={<Label text="Assigned Community Site" />}
                triggerClassName={SELECT}
              >
                <SelectItem value={NO_SITE}>Not assigned yet</SelectItem>
                {communities.map((community) => (
                  <SelectItem key={community.id} value={String(community.id)}>
                    {community.name}
                  </SelectItem>
                ))}
              </FormSelect>
              {textField("tacticalPost", "Assigned Tactical Post", "Main Gate Entrance 1", siteId !== NO_SITE)}
            </>
          )}
          {textField("psraNumber", "PSRA Registration No.", "PSRA-2026-", isRequired("psraNumber"))}
          <FormDatePicker
            control={form.control}
            name="psraExpiresAt"
            className={FIELD}
            label={<Label text="PSRA Expiration Date" required={isRequired("psraExpiresAt")} />}
            placeholder="MM/DD/YYYY"
            formatString="MM/dd/yyyy"
            showIcon={false}
            triggerClassName={cn(
              "h-[34px] px-3 rounded-md bg-[#05091b] border-[#2b3b54] text-[13px] shadow-none focus:border-[#08a4cb]",
              form.watch("psraExpiresAt") ? "text-slate-200" : "text-slate-500"
            )}
          />
          {textField("policeClearance", "Police Record Clearance", "JCF Clean Record")}
          {!isEdit && (
            <>
              {textField("deviceId", "Issued Handheld Asset ID", "FG-TERM-09")}
              {textField("deviceModel", "Handheld Model", "Galaxy S25")}
              {textField("deviceImei", "Handheld IMEI", "15 digits")}
            </>
          )}
          {textField("phone", "Mobile Contact", "+1 (876) 555-0199", isRequired("phone"), "tel")}
          {textField("emergencyContact", "Emergency Contact", "+1 (876) 555-0199", false, "tel")}
          <FormBase
            control={form.control}
            name="faceImage"
            className={cn(FIELD, "sm:col-span-2")}
            label={<Label text={guard?.face_verification_image ? "Replace Face Verification Photo" : "Face Verification Photo"} required={!isEdit} />}
          >
            {({ value, onChange, id }) => (
              <label
                htmlFor={id}
                className="flex h-[34px] cursor-pointer items-center gap-2 rounded-md border border-[#2b3b54] bg-[#05091b] px-3 text-[13px] focus-within:border-[#08a4cb]"
              >
                <Upload className="size-3.5 shrink-0 text-[#00bbd4]" />
                <span className={cn("truncate", value ? "text-slate-200" : "text-slate-500")}>
                  {value?.name ?? "Choose a clear photo of the officer's face"}
                </span>
                <input
                  id={id}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => e.target.files?.[0] && onChange(e.target.files[0])}
                />
              </label>
            )}
          </FormBase>
        </div>

        <div className={cn(SF_PANEL, "p-3")}>
          <p className="text-[13px] font-medium uppercase text-slate-400">
            Certified Endorsements &amp; Authorizations
          </p>
          <FormBase control={form.control} name="endorsements" className="mt-2.5">
            {({ value, onChange }) => (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {endorsementOptions.map((option) => (
                  <label
                    key={option}
                    className="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#1f2d46] bg-[#142036] px-2.5 text-[11px] font-semibold text-white"
                  >
                    <Checkbox
                      checked={value.includes(option)}
                      onCheckedChange={(checked) =>
                        onChange(checked ? [...value, option] : value.filter((item: string) => item !== option))
                      }
                      className="size-3.5 rounded-[2px] border-white bg-white shadow-none data-[state=checked]:border-[#0a84ff] data-[state=checked]:bg-[#0a84ff] data-[state=checked]:text-white [&_svg]:size-3"
                    />
                    {option}
                  </label>
                ))}
              </div>
            )}
          </FormBase>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default OfficerFormModal;
