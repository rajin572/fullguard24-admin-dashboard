import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, X } from "lucide-react";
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
  amendTermsSchema,
  AmendTermsFormValues,
} from "@/schemas/clientsCommunities.schema";
import { IClientCommunityItem } from "@/types";
// import { useAmendClientTermsMutation } from "@/redux/features/clientsCommunities/clientsCommunitiesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AmendTermsModalProps {
  open: boolean;
  onClose: () => void;
  client: IClientCommunityItem | null;
  onSuccess?: (updated: AmendTermsFormValues) => void;
}

const AmendTermsModal: React.FC<AmendTermsModalProps> = ({
  open,
  onClose,
  client,
  onSuccess,
}) => {
  // Verified mutation hook prepared for real API
  // TODO: wire to useAmendClientTermsMutation once the endpoint exists.
  /*
  const [amendTermsTrigger] = useAmendClientTermsMutation();
  */

  const form = useForm<AmendTermsFormValues>({
    resolver: zodResolver(amendTermsSchema),
    defaultValues: {
      subscriptionTier: client?.subscriptionTier || "SOVEREIGN",
      monthlyContractRetainer: client?.monthlyRetainerRaw?.toString() || "4250000",
      guardsAllocated: client?.activeGuards?.toString() || "14",
      targetSlaCovenant: client?.slaComplianceRaw?.toString() || "99.4",
    },
  });

  useEffect(() => {
    if (client) {
      form.reset({
        subscriptionTier: client.subscriptionTier,
        monthlyContractRetainer: client.monthlyRetainerRaw?.toString() || "4250000",
        guardsAllocated: client.activeGuards.toString(),
        targetSlaCovenant: client.slaComplianceRaw?.toString() || "99.4",
      });
    }
  }, [client, form]);

  if (!client) return null;

  const handleSubmit = async (values: AmendTermsFormValues) => {
    /*
    const res = await tryCatchWrapper(
      amendTermsTrigger,
      { id: client._id, body: values },
      {
        toastLoadingMessage: "Amending client contract terms...",
        toastSuccessMessage: "Contract terms updated!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */
    toast.success(`Updated terms for ${client.communityName}!`);
    if (onSuccess) onSuccess(values);
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-md sm:max-w-lg"
      className="bg-[#070e1e] border border-cyan-800/80 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0">
              <Edit3 className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Amend Contract Terms
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {client.communityName} • Retainer & SLA adjustment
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
      <ReuseableForm<AmendTermsFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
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
            <SelectItem value="SOVEREIGN">SOVEREIGN</SelectItem>
            <SelectItem value="FORTRESS">FORTRESS</SelectItem>
            <SelectItem value="STANDARD VANGUARD">STANDARD VANGUARD</SelectItem>
          </FormSelect>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Monthly Contract Retainer (JMD)
          </label>
          <FormInput
            control={form.control}
            name="monthlyContractRetainer"
            placeholder="e.g. 4250000"
            inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
          />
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
              placeholder="99.4"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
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
            className="h-9 px-5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950/40"
          >
            Save Amendments
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AmendTermsModal;

