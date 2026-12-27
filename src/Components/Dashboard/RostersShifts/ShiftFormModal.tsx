import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, isSameDay, startOfDay } from "date-fns";
import { Calendar, Check } from "lucide-react";
import { toast } from "sonner";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { GUARD_DESIGNATION_OPTIONS } from "@/Components/Dashboard/SitesFleet/sitesFleetOptions";
import { NO_GUARD, shiftFormSchema, ShiftFormValues } from "@/schemas/rostersShifts.schema";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";
import {
  useCreateBulkShiftsMutation,
  useCreateShiftMutation,
  useUpdateShiftMutation,
} from "@/redux/features/rostersShifts/rostersShiftsApi";
import { getShiftDates } from "@/utils/shiftDates";
import { toApiDate } from "@/utils/dateFormet";
import { guardName } from "@/utils/personName";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { cn } from "@/lib/utils";
import { ICommunityListItem, IRosterShift } from "@/types";
import {
  fatigueText,
  isLongShift,
  officerName,
  POST_ROLE_OPTIONS,
  RosterSlot,
  SHIFT_TYPE_OPTIONS,
  shiftCount,
  shiftEnd,
  shiftStart,
} from "./rosterUtils";
import { RS_FIELD, RS_INPUT, RS_SELECT } from "./rosterStyles";
import { RosterDateField, RosterLabel, RosterModal, RosterNotice } from "./shared/RosterUi";

interface ShiftFormModalProps {
  community: ICommunityListItem;
  /** Omit to add a shift. */
  shift?: IRosterShift;
  /** Adds one shift in each of these empty slots of the same week, instead of asking for a post and dates. */
  slots?: RosterSlot[];
  /** Called with the slots that could not be filled. */
  onSlotsAdded?: (failed: RosterSlot[]) => void;
  /** Starting values, e.g. the post and day that were clicked. */
  initial?: Partial<ShiftFormValues>;
  /** Posts already used on the roster. */
  posts: string[];
  /** Approved overtime this shift has to be changed for. */
  overtimeNote?: string;
  onClose: () => void;
}

const TIME_INPUT = cn(RS_INPUT, "[color-scheme:dark]");

const withCurrent = (options: string[], current?: string | null) =>
  current && !options.includes(current) ? [current, ...options] : options;

const sortDays = (days: Date[]) => [...days].sort((a, b) => a.getTime() - b.getTime());

const groupSlots = (slots: RosterSlot[]) =>
  [...new Set(slots.map((slot) => slot.post))].map((post) => ({
    post,
    days: sortDays(slots.filter((slot) => slot.post === post).map((slot) => slot.day)),
  }));

const shiftToForm = (shift: IRosterShift): ShiftFormValues => ({
  post: shift.assigned_tactical_post ?? "",
  designation: shift.designation ?? "",
  postRole: shift.post_role ?? "",
  shiftType: shift.shift_type ?? "day",
  startTime: format(shiftStart(shift), "HH:mm"),
  endTime: format(shiftEnd(shift), "HH:mm"),
  startDate: startOfDay(shiftStart(shift)),
  endDate: isLongShift(shift) ? startOfDay(shiftEnd(shift)) : undefined,
  skippedDays: [],
  guardId: shift.user_id ? String(shift.user_id) : NO_GUARD,
  reason: "",
});

const ShiftFormModal: React.FC<ShiftFormModalProps> = ({
  community,
  shift,
  slots,
  onSlotsAdded,
  initial,
  posts,
  overtimeNote,
  onClose,
}) => {
  const isEdit = !!shift;
  const isLong = !!shift && isLongShift(shift);
  const currentGuardId = shift?.user_id ? String(shift.user_id) : undefined;

  const [createShift] = useCreateShiftMutation();
  const [createBulkShifts] = useCreateBulkShiftsMutation();
  const [updateShift] = useUpdateShiftMutation();
  const { data: guardsData, isFetching: isGuardsLoading } = useGetGuardsQuery({ per_page: 100 });
  const guards = guardsData?.data?.data ?? [];

  const form = useForm<ShiftFormValues>({
    resolver: zodResolver(shiftFormSchema({ isLongShift: isLong, currentGuardId })),
    defaultValues: {
      post: "",
      designation: "",
      postRole: "primary",
      shiftType: "day",
      startTime: SHIFT_TYPE_OPTIONS[0].startTime,
      endTime: SHIFT_TYPE_OPTIONS[0].endTime,
      skippedDays: [],
      guardId: NO_GUARD,
      reason: "",
      ...(shift && shiftToForm(shift)),
      ...(slots && { post: slots[0].post, startDate: slots[0].day }),
      ...initial,
    },
  });
  const { guardId, shiftType, startDate, endDate, startTime, endTime, skippedDays } = form.watch();

  const rangeDates = getShiftDates(startDate, endDate);
  const slotGroups = groupSlots(slots ?? []);
  const shiftTotal = slots?.length ?? getShiftDates(startDate, endDate, skippedDays).length;
  const dates = slots
    ? sortDays(slots.map((slot) => slot.day)).filter((day, i, days) => i === 0 || !isSameDay(day, days[i - 1]))
    : getShiftDates(startDate, endDate, skippedDays);
  const endsNextDay = !!startTime && !!endTime && endTime < startTime;
  const isOfficerChanged = !!currentGuardId && guardId !== NO_GUARD && guardId !== currentGuardId;
  const fatigue = !isEdit && guardId !== NO_GUARD && shiftType === "night" ? fatigueText(dates) : null;

  React.useEffect(() => {
    const subscription = form.watch((values, { name, type }) => {
      const option = name === "shiftType" && type === "change" && SHIFT_TYPE_OPTIONS.find((o) => o.value === values.shiftType);
      if (!option) return;
      form.setValue("startTime", option.startTime);
      form.setValue("endTime", option.endTime);
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const toggleDay = (weekday: number) => {
    const skipped = form.getValues("skippedDays");
    form.setValue(
      "skippedDays",
      skipped.includes(weekday) ? skipped.filter((day) => day !== weekday) : [...skipped, weekday],
      { shouldValidate: form.formState.isSubmitted }
    );
  };

  const handleSave = async (values: ShiftFormValues) => {
    const details = {
      designation: values.designation,
      assigned_tactical_post: values.post,
      post_role: values.postRole,
      shift_type: values.shiftType,
      shift_label: `${values.startTime} - ${values.endTime}`,
    };
    const userId = values.guardId === NO_GUARD ? undefined : Number(values.guardId);
    const timesFrom = (day: Date) => {
      const lastDay = isLong ? values.endDate! : values.endTime < values.startTime ? addDays(day, 1) : day;
      return {
        shift_starts_at: `${toApiDate(day)} ${values.startTime}:00`,
        shift_ends_at: `${toApiDate(lastDay)} ${values.endTime}:00`,
      };
    };

    if (shift) {
      const res = await tryCatchWrapper(
        updateShift,
        {
          params: { id: shift.id },
          body: {
            ...details,
            ...timesFrom(values.startDate),
            user_id: userId ?? "",
            reassign_reason: isOfficerChanged ? values.reason?.trim() : undefined,
          },
        },
        { toastLoadingMessage: "Saving shift..." }
      );
      if (res?.success) onClose();
      return;
    }

    const addShifts = (post: string, days: Date[], skipped: number[], showToast: boolean) => {
      const body = { ...details, assigned_tactical_post: post, community_id: community.id, user_id: userId };
      return days.length === 1
        ? tryCatchWrapper(
            createShift,
            { body: { ...body, ...timesFrom(days[0]) } },
            { showToast, toastLoadingMessage: "Adding shift..." }
          )
        : tryCatchWrapper(
            createBulkShifts,
            {
              body: {
                ...body,
                start_date: toApiDate(days[0]),
                end_date: toApiDate(days[days.length - 1]),
                start_time: values.startTime,
                end_time: values.endTime,
                off_days: skipped.map((weekday) =>
                  format(addDays(new Date(2023, 0, 1), weekday), "EEEE").toLowerCase()
                ),
              },
            },
            { showToast, toastLoadingMessage: `Adding ${days.length} shifts...` }
          );
    };

    if (!slots) {
      const res = await addShifts(
        values.post,
        getShiftDates(values.startDate, values.endDate, values.skippedDays),
        values.skippedDays,
        true
      );
      if (res?.success) onClose();
      return;
    }

    // The API adds shifts for one post at a time.
    const failed: RosterSlot[] = [];
    for (const { post, days } of slotGroups) {
      const skipped = getShiftDates(days[0], days[days.length - 1])
        .filter((day) => !days.some((item) => isSameDay(item, day)))
        .map((day) => day.getDay());
      const res = await addShifts(post, days, skipped, false);
      if (!res?.success) {
        failed.push(...days.map((day) => ({ post, day })));
        toast.error(`${post}: ${res?.message}`, { duration: 10000 });
      }
    }
    if (failed.length === slots.length) return;
    toast.success(`${shiftCount(slots.length - failed.length)} added.`);
    onSlotsAdded?.(failed);
    onClose();
  };

  return (
    <RosterModal
      icon={Calendar}
      title={isEdit ? "Edit Shift" : "Add Shift"}
      description={`${community.name}. ${isEdit ? "Change the post, times or officer" : slots ? "The same hours and officer for every selected slot" : "Leave the officer empty to fill the shift later"}`}
      onClose={onClose}
      onSubmit={form.handleSubmit(handleSave)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel={
        <>
          <Check className="size-3.5" />
          {isEdit ? "Save Changes" : shiftTotal > 1 ? `Add ${shiftTotal} Shifts` : "Add Shift"}
        </>
      }
    >
      <ReuseableForm form={form} onSubmit={handleSave} className="space-y-3">
        {overtimeNote && (
          <RosterNotice tone="success" title="Approved Overtime">
            {overtimeNote}
          </RosterNotice>
        )}

        {slots && (
          <ul className="max-h-40 space-y-1 overflow-y-auto rounded-lg border border-[#25344c] bg-[#0b1424] px-3 py-2.5 text-xs text-slate-300">
            {slotGroups.map(({ post, days }) => (
              <li key={post}>
                <span className="font-semibold text-white">{post}</span> ·{" "}
                {days.map((day) => format(day, "EEE, MMM d")).join(" · ")}
              </li>
            ))}
          </ul>
        )}

        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          {!slots && (
            <FormInput
              control={form.control}
              name="post"
              className={RS_FIELD}
              label={<RosterLabel text="Post" required />}
              placeholder="Choose or type a post"
              inputClassName={RS_INPUT}
              list="roster-posts"
            />
          )}
          <datalist id="roster-posts">
            {[...new Set([...(community.active_gatehouses ?? []), ...posts])].map((post) => (
              <option key={post} value={post} />
            ))}
          </datalist>
          <FormSelect
            control={form.control}
            name="designation"
            className={RS_FIELD}
            label={<RosterLabel text="Designation" required />}
            placeholder="Select designation"
            triggerClassName={RS_SELECT}
          >
            {withCurrent(GUARD_DESIGNATION_OPTIONS, shift?.designation).map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </FormSelect>
          <FormSelect
            control={form.control}
            name="postRole"
            className={RS_FIELD}
            label={<RosterLabel text="Post Role" required />}
            placeholder="Select role"
            triggerClassName={cn(RS_SELECT, "capitalize")}
          >
            {withCurrent(POST_ROLE_OPTIONS, shift?.post_role).map((option) => (
              <SelectItem key={option} value={option} className="capitalize">
                {option}
              </SelectItem>
            ))}
          </FormSelect>
          <FormSelect
            control={form.control}
            name="shiftType"
            className={RS_FIELD}
            label={<RosterLabel text="Shift Type" required />}
            triggerClassName={RS_SELECT}
          >
            {SHIFT_TYPE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={form.control}
            name="startTime"
            type="time"
            className={RS_FIELD}
            label={<RosterLabel text="Start Time" required />}
            inputClassName={TIME_INPUT}
          />
          <FormInput
            control={form.control}
            name="endTime"
            type="time"
            className={RS_FIELD}
            label={<RosterLabel text={endsNextDay && !isLong ? "End Time (next day)" : "End Time"} required />}
            inputClassName={TIME_INPUT}
          />
          {!slots && <RosterDateField control={form.control} name="startDate" label="Start Date" required />}
          {!slots && (!isEdit || isLong) && (
            <RosterDateField
              control={form.control}
              name="endDate"
              label={isLong ? "End Date" : "Repeat Until (Optional)"}
              required={isLong}
              defaultMonth={startDate}
            />
          )}
        </div>

        {!isEdit && rangeDates.length > 1 && (
          <fieldset>
            <legend className="mb-1.5">
              <RosterLabel text="Repeat On" />
            </legend>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
              {rangeDates.slice(0, 7).map((day) => {
                const weekday = day.getDay();
                const isOn = !skippedDays.includes(weekday);
                return (
                  <button
                    key={weekday}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => toggleDay(weekday)}
                    className={cn(
                      "h-[30px] rounded-md border text-xs font-medium transition-colors",
                      isOn
                        ? "border-[#007991] bg-[#07465a] text-[#37d4ef]"
                        : "border-[#26354d] bg-[#05091b] text-slate-400 hover:text-white"
                    )}
                  >
                    {format(day, rangeDates.length > 7 ? "EEE" : "EEE d")}
                  </button>
                );
              })}
            </div>
            {form.formState.errors.skippedDays && (
              <p className="mt-1.5 text-sm text-destructive">{form.formState.errors.skippedDays.message}</p>
            )}
          </fieldset>
        )}

        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="guardId"
            className={RS_FIELD}
            label={<RosterLabel text="Guard Officer (Optional)" />}
            placeholder={isGuardsLoading ? "Loading officers..." : "Select officer"}
            triggerClassName={RS_SELECT}
          >
            <SelectItem value={NO_GUARD}>Leave unfilled</SelectItem>
            {shift?.user_id && !guards.some((guard) => guard.user_id === shift.user_id) && (
              <SelectItem value={String(shift.user_id)}>{officerName(shift)}</SelectItem>
            )}
            {guards.map((guard) => (
              <SelectItem key={guard.id} value={String(guard.user_id)}>
                {guardName(guard)}
              </SelectItem>
            ))}
          </FormSelect>
          {isOfficerChanged && (
            <FormInput
              control={form.control}
              name="reason"
              className={RS_FIELD}
              label={<RosterLabel text="Reason for the Change" required />}
              placeholder="e.g. Sick"
              inputClassName={RS_INPUT}
            />
          )}
        </div>

        {fatigue && (
          <RosterNotice tone="warning" title="Fatigue Rule">
            {fatigue}
          </RosterNotice>
        )}
      </ReuseableForm>
    </RosterModal>
  );
};

export default ShiftFormModal;
