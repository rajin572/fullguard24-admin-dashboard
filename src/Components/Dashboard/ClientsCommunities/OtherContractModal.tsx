import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileSignature, Plus, Calendar, UserCheck, FileText } from "lucide-react";
import { toast } from "sonner";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import {
  otherContractSchema,
  OtherContractFormValues,
} from "@/schemas/clientsCommunities.schema";
import { IClientCommunityItem, IOtherContractItem } from "@/types";
// import { useCreateOtherContractMutation } from "@/redux/features/clientsCommunities/clientsCommunitiesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface OtherContractModalProps {
  open: boolean;
  onClose: () => void;
  client: IClientCommunityItem | null;
  onSuccess?: (contract: IOtherContractItem) => void;
}

const OtherContractModal: React.FC<OtherContractModalProps> = ({
  open,
  onClose,
  client,
  onSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<"list" | "create">("list");

  // TODO: wire to useCreateOtherContractMutation once the endpoint exists.
  /*
  const [createOtherContractTrigger] = useCreateOtherContractMutation();
  */

  const form = useForm<OtherContractFormValues>({
    resolver: zodResolver(otherContractSchema),
    defaultValues: {
      contractTitle: "",
      category: "Armed Tactical Response",
      contractNumber: `FG-OCTR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      monthlyRetainerJmd: "650000",
      billingCycle: "Monthly",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      signatoryName: client?.contacts[0]?.name || "",
      signatoryRole: client?.contacts[0]?.role || "Executive Signatory",
      scopeDescription: "",
    },
  });

  if (!client) return null;

  const existingContracts: IOtherContractItem[] = client.otherContracts || [];

  const handleCreateContract = async (values: OtherContractFormValues) => {
    // Real API integration stub:
    /*
    const res = await tryCatchWrapper(
      createOtherContractTrigger,
      { id: client._id, body: values },
      {
        toastLoadingMessage: "Registering supplementary contract...",
        toastSuccessMessage: "Contract executed successfully!",
      }
    );
    if (res?.success) {
      onClose();
    }
    */

    const newContract: IOtherContractItem = {
      _id: `oct-${Date.now()}`,
      contractNumber: values.contractNumber,
      title: values.contractTitle,
      category: values.category,
      status: "Active",
      monthlyRetainerJmd: parseInt(values.monthlyRetainerJmd.replace(/\D/g, "")) || 650000,
      billingCycle: values.billingCycle as any,
      startDate: values.startDate,
      endDate: values.endDate,
      signatoryName: values.signatoryName,
      signatoryRole: values.signatoryRole,
      scopeDescription: values.scopeDescription,
      createdAt: new Date().toISOString(),
    };

    toast.success(`Supplementary contract "${values.contractTitle}" executed for ${client.communityName}!`);
    if (onSuccess) onSuccess(newContract);
    form.reset();
    setActiveTab("list");
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-3xl sm:max-w-3xl"
      className="bg-[#070e1e] border border-cyan-800/80 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
              <FileSignature className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Other Contracts & Service Addendums
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {client.communityName} • Supplementary riders, tactical agreements & specialized SLAs
              </p>
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-4 pt-1">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-[#18233c] pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("list")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === "list"
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40"
                  : "text-slate-400 hover:text-white hover:bg-[#0b1329]"
              }`}
            >
              Active Contracts ({existingContracts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("create")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === "create"
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40"
                  : "text-slate-400 hover:text-white hover:bg-[#0b1329]"
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Execute New Contract</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-cyan-400/80 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded">
            Tier: {client.subscriptionTier}
          </span>
        </div>

        {activeTab === "list" ? (
          <div className="space-y-3">
            {existingContracts.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-[#18233c] rounded-xl bg-[#0b1329]">
                <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-slate-300">No Supplementary Contracts Found</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  This client currently has no registered other contracts or specialized riders outside their primary subscription package.
                </p>
                <Button
                  type="button"
                  onClick={() => setActiveTab("create")}
                  className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-white text-xs h-8 px-4 rounded-lg font-semibold"
                >
                  <Plus className="w-3.5 h-3.5 mr-1.5" />
                  Add First Contract
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {existingContracts.map((contract) => (
                  <div
                    key={contract._id}
                    className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 hover:border-cyan-800/60 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#18233c]/80">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white tracking-tight">
                            {contract.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            {contract.status}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-cyan-400 block mt-0.5">
                          {contract.contractNumber} • {contract.category}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-white font-mono block">
                          ${contract.monthlyRetainerJmd.toLocaleString()} JMD
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {contract.billingCycle} billing cycle
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 text-xs">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>Term: {contract.startDate} to {contract.endDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <UserCheck className="w-3.5 h-3.5 text-slate-500" />
                        <span>Signatory: {contract.signatoryName} ({contract.signatoryRole})</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-2.5 bg-[#070e1e] p-2.5 rounded-lg border border-[#18233c]/60">
                      {contract.scopeDescription}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <ReuseableForm<OtherContractFormValues>
            form={form}
            onSubmit={handleCreateContract}
            className="space-y-4 pt-1"
          >
            <div>
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Contract Title / Agreement Name *
              </label>
              <FormInput
                control={form.control}
                name="contractTitle"
                placeholder="e.g. Tactical Rapid Armed Response Addendum"
                inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Contract Category *
                </label>
                <FormSelect
                  control={form.control}
                  name="category"
                  placeholder="Select category"
                  triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
                >
                  <SelectItem value="Armed Tactical Response">Armed Tactical Response</SelectItem>
                  <SelectItem value="K9 Interdiction Unit">K9 Interdiction Unit</SelectItem>
                  <SelectItem value="IoT & Hardware Maintenance">IoT & Hardware Maintenance</SelectItem>
                  <SelectItem value="Resident SOS App License">Resident SOS App License</SelectItem>
                  <SelectItem value="Special Duty Escort">Special Duty Escort</SelectItem>
                  <SelectItem value="Executive Close Protection">Executive Close Protection</SelectItem>
                  <SelectItem value="Community Event Security">Community Event Security</SelectItem>
                </FormSelect>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Contract Reference No. *
                </label>
                <FormInput
                  control={form.control}
                  name="contractNumber"
                  placeholder="e.g. FG-OCTR-2026-092"
                  inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Retainer / Value (JMD) *
                </label>
                <FormInput
                  control={form.control}
                  name="monthlyRetainerJmd"
                  placeholder="e.g. 650000"
                  inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Billing Cycle
                </label>
                <FormSelect
                  control={form.control}
                  name="billingCycle"
                  placeholder="Select billing cycle"
                  triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
                >
                  <SelectItem value="Monthly">Monthly</SelectItem>
                  <SelectItem value="Quarterly">Quarterly</SelectItem>
                  <SelectItem value="Annual">Annual</SelectItem>
                  <SelectItem value="Per Deployment">Per Deployment</SelectItem>
                </FormSelect>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Effective Start Date *
                </label>
                <FormInput
                  control={form.control}
                  name="startDate"
                  placeholder="YYYY-MM-DD"
                  inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Expiration Date *
                </label>
                <FormInput
                  control={form.control}
                  name="endDate"
                  placeholder="YYYY-MM-DD"
                  inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Authorized Signatory Name *
                </label>
                <FormInput
                  control={form.control}
                  name="signatoryName"
                  placeholder="e.g. Maj. Delroy Barrett"
                  inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Signatory Role / Office *
                </label>
                <FormInput
                  control={form.control}
                  name="signatoryRole"
                  placeholder="e.g. HOA Chairman / Managing Agent"
                  inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Scope Description & Special Covenants *
              </label>
              <FormTextarea
                control={form.control}
                name="scopeDescription"
                placeholder="Specify agreed emergency response times, patrol frequencies, gear allowances, and liability covenants..."
                rows={3}
                inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs rounded-lg"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#18233c]">
              <Button
                type="button"
                onClick={() => setActiveTab("list")}
                className="h-9 px-4 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
              >
                Back to Contracts
              </Button>

              <Button
                type="submit"
                className="h-9 px-5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950/40"
              >
                Execute Contract
              </Button>
            </div>
          </ReuseableForm>
        )}

        {/* Modal Footer (for List view) */}
        {activeTab === "list" && (
          <div className="flex items-center justify-end pt-3 border-t border-[#18233c]">
            <Button
              type="button"
              onClick={onClose}
              className="h-9 px-4 text-xs font-medium rounded-lg border border-[#18233c] bg-[#0b1329] text-slate-300 hover:text-white hover:bg-[#111e3f] shadow-none"
            >
              Close
            </Button>
          </div>
        )}
      </div>
    </ReusableModal>
  );
};

export default OtherContractModal;
