import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { WalkieTalkieIcon } from "@/Components/Shared/WalkieTalkieIcon";
import { SF_BTN_CYAN_OUTLINE, SF_PANEL } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { publishBroadcastSchema, PublishBroadcastFormValues } from "@/schemas/rostersShifts.schema";
import { cn } from "@/lib/utils";
import { RS_CHECKBOX } from "./rosterStyles";
import { RosterModal } from "./shared/RosterUi";
// import { usePublishRosterBroadcastMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PublishBroadcastModalProps {
  onClose: () => void;
  scheduledCount: number;
  unfilledCount: number;
  effectiveDate: string;
  terminalCount: number;
}

const CHANNELS = [
  { name: "encryptedFcmPush", label: "Encrypted FCM Terminal Push (High Priority)" },
  { name: "smsDispatchAlert", label: "SMS Dispatch Alert to Officer Mobile Devices" },
  { name: "shiftSupervisorDispatch", label: "Shift Supervisor Command Terminal Dispatch" },
] as const;

const postCount = (count: number) => `${count} ${count === 1 ? "Post" : "Posts"}`;

const PublishBroadcastModal: React.FC<PublishBroadcastModalProps> = ({
  onClose,
  scheduledCount,
  unfilledCount,
  effectiveDate,
  terminalCount,
}) => {
  // const [publishBroadcast] = usePublishRosterBroadcastMutation();

  const form = useForm<PublishBroadcastFormValues>({
    resolver: zodResolver(publishBroadcastSchema),
    defaultValues: { encryptedFcmPush: true, smsDispatchAlert: true, shiftSupervisorDispatch: true },
  });

  const handlePublish = async () => {
    // TODO: wire to usePublishRosterBroadcastMutation once the endpoint exists (take the form `values`).
    /*
    const res = await tryCatchWrapper(
      publishBroadcast,
      { body: { effectiveDate, ...values } },
      { toastLoadingMessage: "Publishing roster..." }
    );
    if (!res?.success) return;
    */
    onClose();
  };

  const summary = [
    { label: "Scheduled Posts", value: postCount(scheduledCount), className: "text-sm text-white" },
    { label: "Unfilled Exceptions", value: postCount(unfilledCount), className: "text-sm text-[#ffb52b]" },
    { label: "Effective Date", value: effectiveDate, className: "font-mono text-xs text-[#00d199]" },
    { label: "Target Handhelds", value: `${terminalCount} Online Terminals`, className: "font-mono text-xs text-[#00d199]" },
  ];

  return (
    <RosterModal
      icon={WalkieTalkieIcon}
      title="Publish Guard Roster Broadcast"
      description="Push verified duty schedule to field terminal fleet and supervisors"
      onClose={onClose}
      onSubmit={form.handleSubmit(handlePublish)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel={
        <>
          <Send className="size-3" />
          Execute Roster Broadcast
        </>
      }
    >
      <ReuseableForm form={form} onSubmit={handlePublish}>
        <dl className={cn(SF_PANEL, "grid grid-cols-2 gap-x-4 gap-y-3 p-3.5")}>
          {summary.map(({ label, value, className }) => (
            <div key={label}>
              <dt className="text-[11px] text-slate-400">{label}</dt>
              <dd className={cn("mt-1 font-semibold leading-tight", className)}>{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-[18px] text-[13px] font-medium uppercase text-slate-400">
          Notification &amp; Sync Protocol Channels
        </p>
        <div className="mt-2.5 space-y-2">
          {CHANNELS.map(({ name, label }) => (
            <div key={name} className={cn(SF_PANEL, "flex h-[42px] items-center rounded-lg px-2.5")}>
              <FormCheckbox
                control={form.control}
                name={name}
                className="flex-row-reverse items-center!"
                label={<span className="text-[11px] font-medium text-slate-400">{label}</span>}
                checkboxClassName={cn(
                  RS_CHECKBOX,
                  "size-5 rounded-xs data-[state=checked]:border-[#078fff] data-[state=checked]:bg-[#078fff] [&_svg]:size-3.5"
                )}
              />
            </div>
          ))}
        </div>
      </ReuseableForm>
    </RosterModal>
  );
};

export default PublishBroadcastModal;
