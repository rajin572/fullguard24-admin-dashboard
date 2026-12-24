import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, FormTextarea, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { logOvertimeSchema, LogOvertimeFormValues } from "@/schemas/rostersShifts.schema";
import { SITES } from "./mockData";
import { RS_BTN_GREEN, RS_FIELD, RS_INPUT, RS_SELECT, RS_TEXTAREA } from "./rosterStyles";
import { RosterDateField, RosterLabel, RosterModal } from "./shared/RosterUi";
// import { useLogOvertimeMutation } from "@/redux/features/rostersShifts/rostersShiftsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const LogOvertimeModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  // const [logOvertime] = useLogOvertimeMutation();

  const form = useForm<LogOvertimeFormValues>({
    resolver: zodResolver(logOvertimeSchema),
    defaultValues: {
      guardOfficer: "",
      siteLocation: SITES[0],
      extraHoursAdded: "",
      scheduledShift: "",
      justificationIncidentId: "",
    },
  });

  const handleLog = async () => {
    // TODO: wire to useLogOvertimeMutation once the endpoint exists (take the form `values`).
    /*
    const res = await tryCatchWrapper(logOvertime, { body: values }, { toastLoadingMessage: "Logging extra hours..." });
    if (!res?.success) return;
    */
    onClose();
  };

  return (
    <RosterModal
      icon={Clock}
      iconClassName="border-[#04806a] bg-[#073d35] text-[#00d199]"
      title="Log Additional Duty / Overtime"
      description="Record extra hours to be reconciled with GPS shift logs"
      onClose={onClose}
      onSubmit={form.handleSubmit(handleLog)}
      submitClassName={RS_BTN_GREEN}
      submitLabel="Log Extra Hours"
    >
      <ReuseableForm form={form} onSubmit={handleLog} className="space-y-3">
        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="guardOfficer"
            className={RS_FIELD}
            label={<RosterLabel text="Guard Officer" required />}
            placeholder="e.g. Jerome Sterling"
            inputClassName={RS_INPUT}
          />
          <FormSelect
            control={form.control}
            name="siteLocation"
            className={RS_FIELD}
            label={<RosterLabel text="Site Location" />}
            triggerClassName={RS_SELECT}
          >
            {SITES.map((site) => (
              <SelectItem key={site} value={site}>
                {site}
              </SelectItem>
            ))}
          </FormSelect>
          <RosterDateField control={form.control} name="shiftDate" label="Shift Date" required />
          <FormInput
            control={form.control}
            name="extraHoursAdded"
            type="number"
            className={RS_FIELD}
            label={<RosterLabel text="Extra Hours Added" required />}
            placeholder="4"
            inputClassName={RS_INPUT}
          />
        </div>
        <FormInput
          control={form.control}
          name="scheduledShift"
          className={RS_FIELD}
          label={<RosterLabel text="Scheduled Shift" />}
          placeholder="e.g. Night Shift (18:00 - 06:00)"
          inputClassName={RS_INPUT}
        />
        <FormTextarea
          control={form.control}
          name="justificationIncidentId"
          className={RS_FIELD}
          label={<RosterLabel text="Justification / Incident ID" required />}
          placeholder="e.g. Emergency perimeter interlock hold & suspect apprehension escort"
          inputClassName={`${RS_TEXTAREA} min-h-[49px]!`}
        />
      </ReuseableForm>
    </RosterModal>
  );
};

export default LogOvertimeModal;
