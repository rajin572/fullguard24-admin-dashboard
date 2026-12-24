import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { OfficerDeviceFormValues, officerDeviceSchema } from "@/schemas/guardsPersonnel.schema";
import { useUpdateGuardDeviceMutation } from "@/redux/features/guard/guardApi";
import { IGuard } from "@/types";
import { formetDateAndTime } from "@/utils/dateFormet";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import {
  SF_BTN_CYAN_OUTLINE,
  SF_BTN_SECONDARY,
  SF_WIZARD_INPUT,
} from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { cn } from "@/lib/utils";

interface OfficerDeviceTabProps {
  guard: IGuard;
}

const FIELDS = [
  { name: "deviceModel", label: "Hardware Model", placeholder: "Galaxy S25", required: true },
  { name: "deviceId", label: "Device Asset ID", placeholder: "FG-TERM-09", required: true },
  { name: "deviceImei", label: "IMEI Number", placeholder: "15 digits", required: false },
] as const;

const DeviceForm: React.FC<OfficerDeviceTabProps & { onClose: () => void }> = ({ guard, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updateDevice] = useUpdateGuardDeviceMutation();
  const form = useForm<OfficerDeviceFormValues>({
    resolver: zodResolver(officerDeviceSchema),
    defaultValues: {
      deviceModel: guard.assigned_device_model ?? "",
      deviceId: guard.assigned_device_id ?? "",
      deviceImei: guard.assigned_device_imei ?? "",
    },
  });

  const handleSave = async (values: OfficerDeviceFormValues) => {
    setIsSubmitting(true);
    const res = await tryCatchWrapper(
      updateDevice,
      {
        params: { id: guard.id },
        body: {
          assigned_device_model: values.deviceModel,
          assigned_device_id: values.deviceId,
          assigned_device_imei: values.deviceImei,
        },
      },
      { toastLoadingMessage: "Saving device..." }
    );
    setIsSubmitting(false);
    if (res?.success) onClose();
  };

  return (
    <ReuseableForm form={form} onSubmit={handleSave} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
        {FIELDS.map(({ name, label, placeholder, required }) => (
          <FormInput
            key={name}
            control={form.control}
            name={name}
            className="gap-1.5"
            label={
              <span className="text-[11px] font-medium text-slate-400">
                {label}
                {required && <span className="text-[#ef4444] ml-0.5">*</span>}
              </span>
            }
            placeholder={placeholder}
            inputClassName={cn(SF_WIZARD_INPUT, "text-[13px]! placeholder:text-slate-500!")}
          />
        ))}
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className={SF_BTN_CYAN_OUTLINE}>
          Save Device
        </Button>
      </div>
    </ReuseableForm>
  );
};

const OfficerDeviceTab: React.FC<OfficerDeviceTabProps> = ({ guard }) => {
  const [isEditing, setIsEditing] = useState(false);
  const rows = [
    { label: "Hardware Model", value: guard.assigned_device_model },
    { label: "Device Asset ID", value: guard.assigned_device_id },
    { label: "IMEI Number", value: guard.assigned_device_imei },
    { label: "Issued On", value: guard.device_assigned_at && formetDateAndTime(guard.device_assigned_at) },
  ];

  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-sm font-bold text-white tracking-tight">Gemini Secure Issued Handheld Terminal</h4>
        {!isEditing && (
          <Button type="button" onClick={() => setIsEditing(true)} className={cn(SF_BTN_CYAN_OUTLINE, "gap-1.5 shrink-0")}>
            <Pencil className="size-3" />
            {guard.assigned_device_id ? "Update Device" : "Issue Device"}
          </Button>
        )}
      </div>

      {isEditing ? (
        <DeviceForm guard={guard} onClose={() => setIsEditing(false)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3.5 gap-x-6 text-xs">
          {rows.map(({ label, value }) => (
            <div key={label}>
              <span className="text-slate-400">{label}: </span>
              <span className="text-white font-semibold">{value || "—"}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OfficerDeviceTab;
