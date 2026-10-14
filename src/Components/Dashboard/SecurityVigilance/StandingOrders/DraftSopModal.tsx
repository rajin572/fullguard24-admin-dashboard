import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, CheckCircle2, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  SelectItem,
  FormTextarea,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  draftSopSchema,
  DraftSopFormValues,
} from "@/schemas/securityVigilance.schema";
// import { useCreateStandingOrderMutation } from "@/redux/features/securityVigilance/securityVigilanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface DraftSopModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: (sop: DraftSopFormValues) => void;
}

const DraftSopModal: React.FC<DraftSopModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useCreateStandingOrderMutation once the endpoint exists.
  /*
  const [createSopTrigger] = useCreateStandingOrderMutation();
  */

  const [requireSignature, setRequireSignature] = useState(true);

  const form = useForm<DraftSopFormValues>({
    resolver: zodResolver(draftSopSchema),
    defaultValues: {
      sopCode: "SOP-2026-NEW-01",
      category: "Access Control",
      title: "Emergency Heavy Freight Access & Contractor Protocol",
      version: "v1.0",
      reviewer: "Capt. H. Vance (Head of Security)",
      instructions:
        "Clearly state what guards must enforce, what documentation is required, and who has sign-off authority...",
      requireDigitalSignature: true,
    },
  });

  const handleSubmit = async (values: DraftSopFormValues) => {
    /*
    const res = await tryCatchWrapper(
      createSopTrigger,
      { body: { ...values, requireDigitalSignature: requireSignature } },
      {
        toastLoadingMessage: "Publishing and broadcasting SOP...",
        toastSuccessMessage: "Standard Operating Procedure published!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(`Published & broadcast SOP: ${values.sopCode} - ${values.title}`);
    if (onSuccess) onSuccess({ ...values, requireDigitalSignature: requireSignature });
    form.reset();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-cyan-800/60 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
              <FileText className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Draft Standard Operating Procedure
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Push version-controlled post standing order to guard smartphones
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      }
    >
      <ReuseableForm<DraftSopFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              SOP Identification Code
            </label>
            <FormInput
              control={form.control}
              name="sopCode"
              placeholder="e.g. SOP-2026-NEW-01"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Category
            </label>
            <FormSelect
              control={form.control}
              name="category"
              placeholder="Select category"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Access Control">Access Control</SelectItem>
              <SelectItem value="Emergency Escalation">Emergency Escalation</SelectItem>
              <SelectItem value="Patrol Protocol">Patrol Protocol</SelectItem>
              <SelectItem value="Visitor Clearance">Visitor Clearance</SelectItem>
            </FormSelect>
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Standing Order Title
          </label>
          <FormInput
            control={form.control}
            name="title"
            placeholder="e.g. Emergency Heavy Freight Access & Contractor Protocol"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Version
            </label>
            <FormInput
              control={form.control}
              name="version"
              placeholder="v1.0"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Legal Reviewer
            </label>
            <FormInput
              control={form.control}
              name="reviewer"
              placeholder="Capt. H. Vance (Head of Security)"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Operational Instructions & Rules of Engagement
          </label>
          <FormTextarea
            control={form.control}
            name="instructions"
            placeholder="Clearly state what guards must enforce, what documentation is required, and who has sign-off authority..."
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs rounded-lg min-h-[90px]"
          />
        </div>

        {/* Digital Signature requirement notice */}
        <div
          onClick={() => setRequireSignature(!requireSignature)}
          className="cursor-pointer bg-[#0b1329] border border-[#18233c] hover:border-cyan-800/60 transition-colors rounded-xl p-3 flex items-center gap-2.5"
        >
          <div
            className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${requireSignature
              ? "bg-cyan-500 text-[#070e1e]"
              : "border border-slate-600 bg-transparent"
              }`}
          >
            {requireSignature && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
          </div>
          <span className="text-xs text-slate-300 select-none">
            Requires digital touch signature from all on-duty officers before shift handover
          </span>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#18233c]">
          <Button
            type="button"
            onClick={onClose}
            className="h-9 px-4 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            className="h-9 px-5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950/40"
          >
            Publish & Broadcast SOP
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default DraftSopModal;

