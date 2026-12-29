import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormDatePicker, FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { credentialSchema, CredentialFormValues } from "@/schemas/guardsPersonnel.schema";
import {
  useCreateGuardQualificationMutation,
  useGetGuardQualificationQuery,
  useUpdateGuardQualificationMutation,
} from "@/redux/features/guard/guardApi";
import { parseApiDate, toApiDate } from "@/utils/dateFormet";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { cn } from "@/lib/utils";

interface CredentialFormProps {
  guardId: number;
  /** Set to edit a saved credential; leave out to add a new one. */
  qualificationId?: number;
  onClose: () => void;
}

const LABEL = "text-[10px] font-bold text-slate-300 uppercase tracking-wider";
const INPUT =
  "h-9! py-0! px-3! rounded-lg! bg-[#0b1329]! border-[#18233c]! text-slate-200! text-xs! placeholder:text-slate-600!";

const FIELDS = [
  {
    name: "qualificationName",
    label: "Qualification Name",
    placeholder: "e.g. Tactical Combat Casualty Care, Crowd Control",
  },
  { name: "certifyingInstitution", label: "Certifying Institution", placeholder: "PSRA Training Academy" },
  { name: "certificateNumber", label: "Certificate Number", placeholder: "e.g. CERT-2026-9021" },
] as const;

const CredentialForm: React.FC<CredentialFormProps> = ({ guardId, qualificationId, onClose }) => {
  const isEdit = qualificationId !== undefined;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createQualification] = useCreateGuardQualificationMutation();
  const [updateQualification] = useUpdateGuardQualificationMutation();
  const { currentData, isError } = useGetGuardQualificationQuery(qualificationId ?? 0, { skip: !isEdit });
  const saved = currentData?.data;

  const form = useForm<CredentialFormValues>({
    resolver: zodResolver(credentialSchema),
    defaultValues: { qualificationName: "", certifyingInstitution: "", certificateNumber: "" },
  });

  useEffect(() => {
    if (!saved) return;
    form.reset({
      qualificationName: saved.qualification_name,
      certifyingInstitution: saved.certifying_institution ?? "",
      certificateNumber: saved.certificate_number ?? "",
      expiresAt: saved.expires_at ? parseApiDate(saved.expires_at) : undefined,
    });
  }, [saved, form]);

  const handleSave = async (values: CredentialFormValues) => {
    const body = {
      qualification_name: values.qualificationName,
      certifying_institution: values.certifyingInstitution,
      certificate_number: values.certificateNumber,
      expires_at: toApiDate(values.expiresAt),
    };
    const toast = { toastLoadingMessage: "Saving credential..." };
    setIsSubmitting(true);
    const res = isEdit
      ? await tryCatchWrapper(updateQualification, { params: { id: qualificationId }, body }, toast)
      : await tryCatchWrapper(createQualification, { body: { guard_id: guardId, ...body } }, toast);
    setIsSubmitting(false);
    if (res?.success) onClose();
  };

  return (
    <div className="bg-[#070e1e] border-2 border-cyan-500/40 rounded-xl p-4 shadow-lg animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#18233c]">
        <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
          {isEdit ? "Edit Training Credential" : "Record New Training Credential"}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="text-slate-400 hover:text-white p-1 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {isEdit && !saved ? (
        <div className="py-10 flex justify-center">
          {isError ? <p className="text-sm text-slate-300">Could not load this credential.</p> : <SpinLoader />}
        </div>
      ) : (
        <ReuseableForm form={form} onSubmit={handleSave} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            {FIELDS.map(({ name, label, placeholder }) => (
              <FormInput
                key={name}
                control={form.control}
                name={name}
                className="gap-1"
                label={<span className={LABEL}>{label}</span>}
                placeholder={placeholder}
                inputClassName={cn(INPUT, name === "certificateNumber" && "font-mono")}
              />
            ))}
            <FormDatePicker
              control={form.control}
              name="expiresAt"
              className="gap-1"
              label={<span className={LABEL}>Expiry / Renewal Date</span>}
              placeholder="MM/DD/YYYY"
              formatString="MM/dd/yyyy"
              showIcon={false}
              triggerClassName={cn(
                "h-9 px-3 rounded-lg bg-[#0b1329] border-[#18233c] text-xs shadow-none",
                form.watch("expiresAt") ? "text-slate-200" : "text-slate-600"
              )}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-3 rounded-lg"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isSubmitting}
              className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-4 rounded-lg shadow-sm"
            >
              {isEdit ? "Save Changes" : "Save Credential"}
            </Button>
          </div>
        </ReuseableForm>
      )}
    </div>
  );
};

export default CredentialForm;
