import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { useChangePasswordMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { updateOwnPasswordSchema, UpdateOwnPasswordFormValues } from "@/schemas/changePassword";

const inputClassName = "bg-[#0d162b]! border-white/10! text-white!";

interface ChangePasswordModalProps {
  open: boolean;
  onClose: () => void;
}

const ChangePasswordModal = ({ open, onClose }: ChangePasswordModalProps) => {
  const [changePassword] = useChangePasswordMutation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UpdateOwnPasswordFormValues>({
    resolver: zodResolver(updateOwnPasswordSchema),
    defaultValues: { currentPassword: "", password: "", confirmPassword: "" },
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const handleSubmit = async (values: UpdateOwnPasswordFormValues) => {
    const res = await tryCatchWrapper(
      changePassword,
      {
        body: {
          current_password: values.currentPassword,
          password: values.password,
          password_confirmation: values.confirmPassword,
        },
      },
      { toastLoadingMessage: "Updating password...", setLoading: setIsSubmitting }
    );
    if (res?.success) handleClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && handleClose()}
      maxWidth="max-w-md"
      className="bg-[#070e1e] border border-cyan-800/80 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6"
      title={
        <div className="flex items-center gap-3 px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/70 border border-cyan-800 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">Change Password</h2>
            <p className="text-xs text-slate-400 mt-0.5 font-normal">Update the password for your admin account</p>
          </div>
        </div>
      }
    >
      <ReuseableForm<UpdateOwnPasswordFormValues> form={form} onSubmit={handleSubmit} className="space-y-4">
        <FormPassword
          control={form.control}
          name="currentPassword"
          label="Current Password"
          placeholder="Enter current password"
          inputClassName={inputClassName}
        />
        <FormPassword
          control={form.control}
          name="password"
          label="New Password"
          placeholder="Enter new password"
          inputClassName={inputClassName}
        />
        <FormPassword
          control={form.control}
          name="confirmPassword"
          label="Confirm New Password"
          placeholder="Re-enter new password"
          inputClassName={inputClassName}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={handleClose} className="bg-transparent border-white/10 text-slate-300 hover:bg-white/5 hover:text-white">
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting} className="bg-[#00bcd4] text-[#04121f] hover:bg-[#00bcd4]/85 font-semibold">
            Update Password
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default ChangePasswordModal;
