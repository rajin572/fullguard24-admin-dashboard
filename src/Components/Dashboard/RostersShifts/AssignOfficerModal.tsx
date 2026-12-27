import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { endOfWeek, format } from "date-fns";
import { UserCheck } from "lucide-react";
import { toast } from "sonner";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormSelect, FormTextarea, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { assignOfficerSchema, AssignOfficerFormValues } from "@/schemas/rostersShifts.schema";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";
import { useBulkAssignShiftsMutation, useGetRosterQuery } from "@/redux/features/rostersShifts/rostersShiftsApi";
import { parseSiteDateTime, toApiDate } from "@/utils/dateFormet";
import { guardName } from "@/utils/personName";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { IBulkAssignResponse, IRosterShift } from "@/types";
import { isLongShift, officerName, postName, ROSTER_WEEK, shiftCount, shiftDaysText, shiftHours, shiftStart, shiftTypeLabel } from "./rosterUtils";
import { RS_FIELD, RS_SELECT, RS_TEXTAREA } from "./rosterStyles";
import { RosterFacts, RosterLabel, RosterModal } from "./shared/RosterUi";

interface AssignOfficerModalProps {
  /** One or more shifts of the same site. */
  shifts: IRosterShift[];
  onClose: () => void;
  onAssigned?: () => void;
}

const REASONS = ["Approved leave", "Overtime", "Sick", "Fatigue or rest", "Missed check-in", "Other"];

/** The backend answers 200 even when it skips shifts, so the skipped ones are read from the result. */
const readResult = ({ data }: IBulkAssignResponse) => {
  const skipped = [...data.skipped_conflicts, ...data.skipped_leaves].map(
    (item) => `${format(parseSiteDateTime(item.shift_starts_at), "MMM d")}: ${item.reason}`
  );
  return { assigned: data.assigned_count, skippedCount: data.skipped_count, skippedText: skipped.join(" ") };
};

const AssignOfficerModal: React.FC<AssignOfficerModalProps> = ({ shifts, onClose, onAssigned }) => {
  const [first] = shifts;
  const single = shifts.length === 1 ? first : null;
  const isReassign = shifts.some((shift) => shift.user_id);
  const day = shiftStart(first);
  const weekEnd = endOfWeek(day, ROSTER_WEEK);

  const [bulkAssign] = useBulkAssignShiftsMutation();
  const { data: guardsData, isFetching: isGuardsLoading } = useGetGuardsQuery({ per_page: 100 });
  const { data: weekData } = useGetRosterQuery(
    { community_id: first.community_id, from: toApiDate(day), to: toApiDate(weekEnd) },
    { skip: !single || isLongShift(first) }
  );

  const hasSameOfficer = shifts.every((shift) => shift.user_id === first.user_id);
  const guards = (guardsData?.data?.data ?? []).filter((guard) => !hasSameOfficer || guard.user_id !== first.user_id);
  const weekShifts = (weekData?.data?.shifts ?? []).filter(
    (shift) =>
      shift.user_id === first.user_id &&
      postName(shift) === postName(first) &&
      shift.shift_type === first.shift_type &&
      !isLongShift(shift) &&
      shiftStart(shift) >= day
  );

  const form = useForm<AssignOfficerFormValues>({
    resolver: zodResolver(assignOfficerSchema(isReassign)),
    defaultValues: { guardId: "", applyTo: "shift", reason: "", note: "" },
  });

  const handleAssign = async ({ guardId, applyTo, reason, note }: AssignOfficerFormValues) => {
    const targets = applyTo === "week" ? weekShifts : shifts;
    const res = await tryCatchWrapper(
      bulkAssign,
      {
        body: {
          shift_ids: targets.map((shift) => shift.id),
          user_id: Number(guardId),
          reassign_reason: [reason, note?.trim()].filter(Boolean).join(": ") || undefined,
        },
      },
      { showToast: false }
    );
    if (!res?.success) {
      toast.error(res?.message);
      return;
    }

    const { assigned, skippedCount, skippedText } = readResult(res);
    if (assigned > 0) toast.success(`${shiftCount(assigned)} assigned.`);
    if (skippedCount > 0) toast.warning(`${shiftCount(skippedCount)} not assigned. ${skippedText}`, { duration: 10000 });
    if (assigned === 0) return;
    onAssigned?.();
    onClose();
  };

  return (
    <RosterModal
      icon={UserCheck}
      title={isReassign ? "Reassign Post" : "Assign Officer to Post"}
      description={
        single
          ? isReassign
            ? "Move this shift to another officer"
            : "Fill this open shift"
          : `Give ${shiftCount(shifts.length)} to one officer`
      }
      onClose={onClose}
      onSubmit={form.handleSubmit(handleAssign)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel={isReassign ? "Confirm Reassignment" : "Assign Officer"}
    >
      <ReuseableForm form={form} onSubmit={handleAssign} className="space-y-3">
        {single ? (
          <RosterFacts
            items={[
              { label: "Post", value: postName(single) },
              { label: "Shift", value: `${shiftDaysText(single)} · ${shiftTypeLabel(single)} ${shiftHours(single)}` },
              { label: "Currently Assigned", value: single.user_id ? officerName(single) : "Unfilled" },
            ]}
          />
        ) : (
          <ul className="max-h-40 space-y-1 overflow-y-auto rounded-lg border border-[#25344c] bg-[#0b1424] px-3 py-2.5 text-xs text-slate-300">
            {shifts.map((shift) => (
              <li key={shift.id}>
                <span className="font-semibold text-white">{postName(shift)}</span> · {shiftDaysText(shift)} ·{" "}
                {shiftHours(shift)} · {shift.user_id ? officerName(shift) : "Unfilled"}
              </li>
            ))}
          </ul>
        )}

        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="guardId"
            className={RS_FIELD}
            label={<RosterLabel text={isReassign ? "New Officer" : "Guard Officer"} required />}
            placeholder={isGuardsLoading ? "Loading officers..." : guards.length ? "Select officer" : "No other officers"}
            disabled={guards.length === 0}
            triggerClassName={RS_SELECT}
          >
            {guards.map((guard) => (
              <SelectItem key={guard.id} value={String(guard.user_id)}>
                {guardName(guard)}
              </SelectItem>
            ))}
          </FormSelect>
          {single && weekShifts.length > 1 && (
            <FormSelect
              control={form.control}
              name="applyTo"
              className={RS_FIELD}
              label={<RosterLabel text="Apply To" required />}
              triggerClassName={RS_SELECT}
            >
              <SelectItem value="shift">This shift only ({format(day, "EEE, MMM d")})</SelectItem>
              <SelectItem value="week">
                Rest of the week ({shiftCount(weekShifts.length)}, to {format(weekEnd, "EEE, MMM d")})
              </SelectItem>
            </FormSelect>
          )}
          {isReassign && (
            <FormSelect
              control={form.control}
              name="reason"
              className={RS_FIELD}
              label={<RosterLabel text="Reason" required />}
              placeholder="Select reason"
              triggerClassName={RS_SELECT}
            >
              {REASONS.map((reason) => (
                <SelectItem key={reason} value={reason}>
                  {reason}
                </SelectItem>
              ))}
            </FormSelect>
          )}
        </div>

        {isReassign && (
          <FormTextarea
            control={form.control}
            name="note"
            className={RS_FIELD}
            label={<RosterLabel text="Note (Optional)" />}
            placeholder="Saved with the reason"
            inputClassName={`${RS_TEXTAREA} min-h-[58px]!`}
          />
        )}
      </ReuseableForm>
    </RosterModal>
  );
};

export default AssignOfficerModal;
