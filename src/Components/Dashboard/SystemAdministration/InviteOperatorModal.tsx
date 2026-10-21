import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Users } from "lucide-react";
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
  inviteOperatorSchema,
  InviteOperatorFormValues,
} from "@/schemas/systemAdministration.schema";
import { IOperatorAccount, OperatorRole } from "@/types";
// import { useInviteOperatorMutation } from "@/redux/features/systemAdministration/systemAdministrationApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface InviteOperatorModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: (operator: IOperatorAccount) => void;
}

const InviteOperatorModal: React.FC<InviteOperatorModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  // Real API integration stub:
  // TODO: wire to useInviteOperatorMutation once the endpoint exists.
  /*
  const [inviteOperatorTrigger] = useInviteOperatorMutation();
  */

  const form = useForm<InviteOperatorFormValues>({
    resolver: zodResolver(inviteOperatorSchema),
    defaultValues: {
      fullName: "",
      corporateEmail: "",
      operatorRole: "Operations Manager",
      accessScope: "All Sites (Fleet-Wide)",
      assignedSite: "Phoenix Park Village 1",
    },
  });

  const handleSubmit = async (values: InviteOperatorFormValues) => {
    // Real API integration call (uncomment when live):
    /*
    const res = await tryCatchWrapper(
      inviteOperatorTrigger,
      { body: values },
      {
        toastLoadingMessage: "Issuing operator invitation...",
        toastSuccessMessage: "Operator invite issued successfully!",
      }
    );
    if (!res?.success) return;
    */

    const newOperator: IOperatorAccount = {
      _id: `op-${Date.now()}`,
      name: values.fullName,
      email: values.corporateEmail,
      role: values.operatorRole.toUpperCase() as OperatorRole,
      scope: values.accessScope.includes("Fleet") ? "All Sites" : "Assigned Sites",
      assignedSites: values.assignedSite,
      mfaStatus: "◎ Enforced",
      lastLogin: "Pending First Login",
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    };

    toast.success(`Operator invitation issued to ${values.corporateEmail}`);
    if (onSuccess) {
      onSuccess(newOperator);
    }
    form.reset();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-xl sm:max-w-xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-start justify-between px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-800/80 flex items-center justify-center text-cyan-400 shrink-0">
              <Users className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Invite Operator Account
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Provision Gemini Secure command centre staff credentials
              </p>
            </div>
          </div>
        </div>
      }
    >
      <ReuseableForm<InviteOperatorFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-2"
      >
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Full Legal Name
          </label>
          <FormInput
            control={form.control}
            name="fullName"
            placeholder="e.g. Inspector Devon Clarke"
            inputClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg placeholder:!text-slate-600 focus:!border-cyan-500"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Corporate Email Address
          </label>
          <FormInput
            control={form.control}
            name="corporateEmail"
            placeholder="e.g. dclarke@geminisecure.com.jm"
            inputClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg placeholder:!text-slate-600 focus:!border-cyan-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Operator Role
            </label>
            <FormSelect
              control={form.control}
              name="operatorRole"
              placeholder="Select role"
              triggerClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg focus:!border-cyan-500"
            >
              <SelectItem value="Operations Manager">Operations Manager</SelectItem>
              <SelectItem value="Super Admin">Super Admin</SelectItem>
              <SelectItem value="Director">Director</SelectItem>
              <SelectItem value="Head of Security">Head of Security</SelectItem>
              <SelectItem value="Dispatcher">Dispatcher</SelectItem>
              <SelectItem value="Accountant">Accountant</SelectItem>
              <SelectItem value="Admin Staff">Admin Staff</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Access Scope
            </label>
            <FormSelect
              control={form.control}
              name="accessScope"
              placeholder="Select scope"
              triggerClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg focus:!border-cyan-500"
            >
              <SelectItem value="All Sites (Fleet-Wide)">
                All Sites (Fleet-Wide)
              </SelectItem>
              <SelectItem value="Assigned Sites">Assigned Sites</SelectItem>
              <SelectItem value="Custom Scope">Custom Scope</SelectItem>
            </FormSelect>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Assigned Operational Site
          </label>
          <FormSelect
            control={form.control}
            name="assignedSite"
            placeholder="Select operational site"
            triggerClassName="!bg-[#040814] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg focus:!border-cyan-500"
          >
            <SelectItem value="Phoenix Park Village 1">Phoenix Park Village 1</SelectItem>
            <SelectItem value="St. Catherine Palms Estate">St. Catherine Palms Estate</SelectItem>
            <SelectItem value="Ocean Ridge Heights Estate">Ocean Ridge Heights Estate</SelectItem>
            <SelectItem value="All Contracted Sites">All Contracted Sites</SelectItem>
          </FormSelect>
        </div>

        {/* Security / 2FA Notice Box */}
        <div className="bg-[#040814] border border-[#14213d] rounded-xl p-3.5 flex items-center gap-2.5">
          <span className="text-xs text-slate-300 font-medium">
            ◎ Enforces Two-Factor Authentication (SMS / Authenticator App) upon first login.
          </span>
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
            className="h-9 px-5 text-xs font-bold rounded-lg bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] transition-colors shadow-md shadow-cyan-950/40"
          >
            Issue Operator Invite
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default InviteOperatorModal;

