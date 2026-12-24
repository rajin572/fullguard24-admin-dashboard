import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { addCredentialSchema, AddCredentialFormValues } from "@/schemas/guardsPersonnel.schema";

interface AddCredentialFormProps {
  onClose: () => void;
  onSubmit: (values: AddCredentialFormValues) => void;
}

// TODO: open from the Qualifications tab once the Guard Qualifications API is available.
const AddCredentialForm: React.FC<AddCredentialFormProps> = ({ onClose, onSubmit }) => {
  const form = useForm<AddCredentialFormValues>({
    resolver: zodResolver(addCredentialSchema),
    defaultValues: {
      qualificationName: "",
      certifyingInstitution: "",
      certificateNumber: "",
      expiryRenewalDate: "",
    },
  });

  return (
    <div className="bg-[#070e1e] border-2 border-cyan-500/40 rounded-xl p-4 shadow-lg animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#18233c]">
        <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
          RECORD NEW TRAINING CREDENTIAL
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <ReuseableForm<AddCredentialFormValues>
        form={form}
        onSubmit={onSubmit}
        className="space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Qualification Name
            </label>
            <FormInput
              control={form.control}
              name="qualificationName"
              placeholder="e.g. Tactical Combat Casualty Care, Crowd Control"
              inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Certifying Institution
            </label>
            <FormInput
              control={form.control}
              name="certifyingInstitution"
              placeholder="PSRA Training Academy"
              inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Certificate Number
            </label>
            <FormInput
              control={form.control}
              name="certificateNumber"
              placeholder="e.g. CERT-2026-9021"
              inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Expiry / Renewal Date
            </label>
            <FormInput
              control={form.control}
              name="expiryRenewalDate"
              placeholder="12/31/2027"
              inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg"
            />
          </div>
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
            className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-4 rounded-lg shadow-sm"
          >
            Save Credential
          </Button>
        </div>
      </ReuseableForm>
    </div>
  );
};

export default AddCredentialForm;
