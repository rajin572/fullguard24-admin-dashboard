import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { IGuard, IIncident } from "@/types";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";
import { useAssignIncidentGuardMutation } from "@/redux/features/liveOperations/liveOperationsApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { assignGuardSchema, AssignGuardFormValues } from "@/schemas/liveOperations.schema";

interface AssignGuardModalProps {
  open: boolean;
  onClose: () => void;
  incident: IIncident | null;
}

const fieldClassName = "!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg";
const labelClassName = "text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1";

const guardName = (guard: IGuard) =>
  guard.name || [guard.user?.first_name, guard.user?.last_name].filter(Boolean).join(" ") || `Guard #${guard.id}`;

const AssignGuardModal: React.FC<AssignGuardModalProps> = ({ open, onClose, incident }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assignGuard] = useAssignIncidentGuardMutation();
  const { data: guardsData, isFetching: isGuardsLoading } = useGetGuardsQuery(
    { per_page: 100 },
    { skip: !open }
  );
  const guards = guardsData?.data?.data ?? [];

  const form = useForm<AssignGuardFormValues>({
    resolver: zodResolver(assignGuardSchema),
    defaultValues: { guardId: "", assignedUnit: "", assignedOfficer: "", assignedOfficerNumber: "" },
  });

  useEffect(() => {
    if (!open || !incident) return;
    form.reset({
      guardId: incident.guard_id ? String(incident.guard_id) : "",
      assignedUnit: incident.assigned_unit ?? "",
      assignedOfficer: incident.assigned_officer ?? "",
      assignedOfficerNumber: incident.assigned_officer_number ?? "",
    });
  }, [open, incident, form]);

  useEffect(() => {
    const subscription = form.watch((values, { name, type }) => {
      if (name !== "guardId" || type !== "change") return;
      const guard = guards.find((g) => String(g.id) === values.guardId);
      if (!guard) return;
      form.setValue("assignedOfficer", guardName(guard), { shouldValidate: true });
      if (guard.user?.phone) {
        form.setValue("assignedOfficerNumber", guard.user.phone, { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [form, guards]);

  const handleSubmit = async (values: AssignGuardFormValues) => {
    if (!incident) return;
    const res = await tryCatchWrapper(
      assignGuard,
      {
        params: { id: incident.id },
        body: {
          guard_id: Number(values.guardId),
          assigned_unit: values.assignedUnit,
          assigned_officer: values.assignedOfficer,
          assigned_officer_number: values.assignedOfficerNumber,
        },
      },
      { toastLoadingMessage: "Assigning guard...", setLoading: setIsSubmitting }
    );
    if (res?.success) onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-md sm:max-w-lg"
      className="bg-[#070e1e] border border-cyan-800/80 text-white p-0 gap-0 overflow-hidden shadow-2xl"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3 px-6 pt-5 pb-3 border-b border-[#18233c] pr-12">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/70 border border-cyan-800 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">Assign Guard</h2>
            <p className="text-xs text-slate-400 mt-0.5 font-normal">
              {incident ? `INC-${incident.id} • ${incident.classification}` : ""}
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<AssignGuardFormValues> form={form} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClassName}>Guard</label>
          <FormSelect
            control={form.control}
            name="guardId"
            placeholder={isGuardsLoading ? "Loading guards..." : guards.length ? "Select a guard" : "No guards found"}
            disabled={isGuardsLoading || guards.length === 0}
            triggerClassName={fieldClassName}
          >
            {guards.map((guard) => (
              <SelectItem key={guard.id} value={String(guard.id)}>
                {guardName(guard)}
                {guard.user?.email ? ` • ${guard.user.email}` : ""}
              </SelectItem>
            ))}
          </FormSelect>
        </div>

        <div>
          <label className={labelClassName}>Unit</label>
          <FormInput control={form.control} name="assignedUnit" placeholder="e.g. Unit 10" inputClassName={fieldClassName} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClassName}>Officer Name</label>
            <FormInput control={form.control} name="assignedOfficer" placeholder="Officer on duty" inputClassName={fieldClassName} />
          </div>
          <div>
            <label className={labelClassName}>Officer Phone</label>
            <FormInput
              control={form.control}
              name="assignedOfficerNumber"
              placeholder="e.g. 01755805553"
              inputClassName={`${fieldClassName} font-mono`}
            />
          </div>
        </div>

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
            disabled={isSubmitting}
            className="h-9 px-5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-950/40"
          >
            {incident?.guard_id ? "Reassign Guard" : "Assign Guard"}
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default AssignGuardModal;
