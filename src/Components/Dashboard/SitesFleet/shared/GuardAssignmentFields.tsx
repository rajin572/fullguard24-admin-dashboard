import { Control, FieldPath, FieldValues } from "react-hook-form";
import { FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";
import { guardName } from "@/utils/personName";
import { GUARD_DESIGNATION_OPTIONS } from "../sitesFleetOptions";
import { SF_WIZARD_LABEL, SF_WIZARD_SELECT } from "../sitesFleetStyles";

interface GuardAssignmentFieldsProps<T extends FieldValues> {
  control: Control<T>;
  names: Record<"guardId" | "designation" | "assignedGate", FieldPath<T>>;
  gates: string[];
  guardRequired?: boolean;
}

const Label = ({ text, required }: { text: string; required?: boolean }) => (
  <span className={SF_WIZARD_LABEL}>
    {text}
    {required && <span className="text-[#ef4444] ml-0.5">*</span>}
  </span>
);

/** Guard, designation and gate selects. The guard's value is the `user_id`, which the community API expects. */
const GuardAssignmentFields = <T extends FieldValues>({ control, names, gates, guardRequired }: GuardAssignmentFieldsProps<T>) => {
  const { data, isFetching } = useGetGuardsQuery({ per_page: 100 });
  const guards = data?.data?.data ?? [];
  const isGuardListReady = !isFetching && guards.length > 0;

  return (
    <>
      <FormSelect
        control={control}
        name={names.guardId}
        className="gap-1.5"
        label={<Label text="Select Guard" required={guardRequired} />}
        placeholder={isGuardListReady ? "Select a guard" : isFetching ? "Loading guards..." : "No guards found"}
        disabled={!isGuardListReady}
        triggerClassName={SF_WIZARD_SELECT}
      >
        {guards.map((guard) => (
          <SelectItem key={guard.id} value={String(guard.user_id)}>
            {guardName(guard)}
          </SelectItem>
        ))}
      </FormSelect>
      <FormSelect
        control={control}
        name={names.designation}
        className="gap-1.5"
        label={<Label text="Designation" required />}
        placeholder="Select a designation"
        triggerClassName={SF_WIZARD_SELECT}
      >
        {GUARD_DESIGNATION_OPTIONS.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </FormSelect>
      <FormSelect
        control={control}
        name={names.assignedGate}
        className="gap-1.5"
        label={<Label text="Assigned Gate" required />}
        placeholder="Select a gate"
        triggerClassName={SF_WIZARD_SELECT}
      >
        {gates.map((gate) => (
          <SelectItem key={gate} value={gate}>
            {gate}
          </SelectItem>
        ))}
      </FormSelect>
    </>
  );
};

export default GuardAssignmentFields;
