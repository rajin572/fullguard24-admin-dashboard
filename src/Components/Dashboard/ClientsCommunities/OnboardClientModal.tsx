import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  onboardClientSchema,
  OnboardClientFormValues,
} from "@/schemas/clientsCommunities.schema";
// import { useOnboardClientCommunityMutation } from "@/redux/features/clientsCommunities/clientsCommunitiesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface OnboardClientModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: (values: OnboardClientFormValues) => void;
}

const OnboardClientModal: React.FC<OnboardClientModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useOnboardClientCommunityMutation once the endpoint exists.
  /*
  const [onboardClientTrigger] = useOnboardClientCommunityMutation();
  */

  const form = useForm<OnboardClientFormValues>({
    resolver: zodResolver(onboardClientSchema),
    defaultValues: {
      communityName: "",
      legalEntity: "",
      subscriptionTier: "Sovereign ($4.0M+ JMD/mo)",
      monthlyContractRetainer: "3800000",
      guardsAllocated: "14",
      targetSlaCovenant: "99",
      contactName: "",
      contactRole: "President, Executive Committee",
      contactPhone: "+1 (876) 555-0100",
      contactEmail: "",
    },
  });

  const handleSubmit = async (values: OnboardClientFormValues) => {
    /*
    const res = await tryCatchWrapper(
      onboardClientTrigger,
      { body: values },
      {
        toastLoadingMessage: "Onboarding client community account...",
        toastSuccessMessage: "Community onboarded successfully!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(`Client community "${values.communityName}" successfully onboarded!`);
    if (onSuccess) onSuccess(values);
    form.reset();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-indigo-500/30 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
              <Building2 className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Onboard New Client Community
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Establish corporate security contract & Community tenant account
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
      <ReuseableForm<OnboardClientFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Community Name *
          </label>
          <FormInput
            control={form.control}
            name="communityName"
            placeholder="e.g. Drax Hall Country Club"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Client Legal Entity (Community / Proprietors Strata) *
          </label>
          <FormInput
            control={form.control}
            name="legalEntity"
            placeholder="e.g. Proprietors Strata Plan No. 892"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Subscription Tier
            </label>
            <FormSelect
              control={form.control}
              name="subscriptionTier"
              placeholder="Select subscription tier"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Sovereign ($4.0M+ JMD/mo)">
                Sovereign ($4.0M+ JMD/mo)
              </SelectItem>
              <SelectItem value="Fortress ($2.0M - $3.9M JMD/mo)">
                Fortress ($2.0M - $3.9M JMD/mo)
              </SelectItem>
              <SelectItem value="Standard Vanguard">
                Standard Vanguard
              </SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Monthly Contract Retainer (JMD)
            </label>
            <FormInput
              control={form.control}
              name="monthlyContractRetainer"
              placeholder="3800000"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Guards Allocated
            </label>
            <FormInput
              control={form.control}
              name="guardsAllocated"
              placeholder="14"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Target SLA Covenant (%)
            </label>
            <FormInput
              control={form.control}
              name="targetSlaCovenant"
              placeholder="99"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
            />
          </div>
        </div>

        {/* Executive Council Liaison Contact Card */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            EXECUTIVE COUNCIL LIAISON CONTACT
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormInput
              control={form.control}
              name="contactName"
              placeholder="Contact Name"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-9 rounded-lg"
            />
            <FormInput
              control={form.control}
              name="contactRole"
              placeholder="e.g. President, Executive Committee"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-9 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormInput
              control={form.control}
              name="contactPhone"
              placeholder="+1 (876) 555-0100"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-9 rounded-lg font-mono"
            />
            <FormInput
              control={form.control}
              name="contactEmail"
              placeholder="Email Address"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-9 rounded-lg"
            />
          </div>
        </div>

        {/* Actions */}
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
            className="h-9 px-5 text-xs font-semibold rounded-lg bg-[#6366f1] hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow-md shadow-indigo-950/40"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            Execute Onboarding
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default OnboardClientModal;

