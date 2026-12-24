import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, parseISO } from "date-fns";
import { Calendar, Check } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox, FormSelect, SelectItem } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { assignShiftSchema, AssignShiftFormValues } from "@/schemas/rostersShifts.schema";
import { getShiftDates } from "@/utils/shiftDates";
import { cn } from "@/lib/utils";
import { IRosterShiftItem } from "@/types";
import { DUMMY_POSTS, DUMMY_ROSTER_GUARDS, SHIFT_TYPES, SITES } from "./mockData";
import { availabilityText, fatigueText, findConflict, guardLabel } from "./rosterChecks";
import { RS_CHECKBOX, RS_FIELD, RS_SELECT } from "./rosterStyles";
import { RosterDateField, RosterFacts, RosterLabel, RosterModal, RosterNotice } from "./shared/RosterUi";

interface AssignShiftModalProps {
  shift: IRosterShiftItem;
  onClose: () => void;
}

const AssignShiftModal: React.FC<AssignShiftModalProps> = ({ shift, onClose }) => {
  const form = useForm<AssignShiftFormValues>({
    resolver: zodResolver(assignShiftSchema),
    defaultValues: {
      site: shift.post.site,
      postId: shift.post._id,
      guardId: "",
      shiftType: shift.shiftType,
      startDate: parseISO(shift.date),
      skippedDays: [],
      notifyGuard: true,
    },
  });
  const { site, postId, guardId, shiftType, startDate, endDate, skippedDays } = form.watch();

  const sitePosts = DUMMY_POSTS.filter((item) => item.site === site);
  const post = sitePosts.find((item) => item._id === postId);
  const guard = DUMMY_ROSTER_GUARDS.find((item) => item._id === guardId);

  const rangeDates = getShiftDates(startDate, endDate);
  const dates = getShiftDates(startDate, endDate, skippedDays);
  const conflict = guard && post && dates.length > 0 ? findConflict(guard, post, dates, shiftType) : null;
  const fatigue = guard ? fatigueText(dates, shiftType) : null;

  React.useEffect(() => {
    if (post) return;
    const firstPost = DUMMY_POSTS.find((item) => item.site === site);
    if (firstPost) form.setValue("postId", firstPost._id);
  }, [post, site, form]);

  const toggleDay = (weekday: number) =>
    form.setValue(
      "skippedDays",
      skippedDays.includes(weekday) ? skippedDays.filter((day) => day !== weekday) : [...skippedDays, weekday],
      { shouldValidate: form.formState.isSubmitted }
    );

  const handleAssign = async () => {
    // TODO: send postId, guardId, shiftType, notifyGuard and `dates` (yyyy-MM-dd) to the bulk shift API once its contract is known.
    onClose();
  };

  return (
    <RosterModal
      icon={Calendar}
      title="Assign Officer to Post"
      description="Fill an open shift. The guard sees it under Assigned Sites / Posts after publish"
      onClose={onClose}
      onSubmit={form.handleSubmit(handleAssign)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel={
        <>
          <Check className="size-3.5" />
          Assign to Roster
        </>
      }
    >
      <ReuseableForm form={form} onSubmit={handleAssign} className="space-y-3">
        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="site"
            className={RS_FIELD}
            label={<RosterLabel text="Site" required />}
            triggerClassName={RS_SELECT}
          >
            {SITES.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </FormSelect>
          <FormSelect
            control={form.control}
            name="postId"
            className={RS_FIELD}
            label={<RosterLabel text="Post" required />}
            placeholder="Select post"
            triggerClassName={RS_SELECT}
          >
            {sitePosts.map((item) => (
              <SelectItem key={item._id} value={item._id}>
                {item.name}
              </SelectItem>
            ))}
          </FormSelect>
        </div>

        {post && (
          <RosterFacts
            items={[
              { label: "Post Type", value: post.postType },
              { label: "Post Role", value: post.postRole },
              { label: "Standing Orders", value: post.standingOrders },
              {
                label: "Arming",
                value: post.isArmed ? "Armed (PSRA Firearm)" : "Unarmed",
                className: post.isArmed ? "text-[#ffb52b]" : undefined,
              },
            ]}
          />
        )}

        <div className="grid grid-cols-1 items-start gap-x-3.5 gap-y-3 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="guardId"
            className={RS_FIELD}
            label={<RosterLabel text="Guard Officer" required />}
            placeholder="Select officer"
            triggerClassName={RS_SELECT}
          >
            {DUMMY_ROSTER_GUARDS.map((item) => (
              <SelectItem key={item._id} value={item._id}>
                {guardLabel(item)}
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
            {SHIFT_TYPES.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </FormSelect>
          <RosterDateField control={form.control} name="startDate" label="Start Date" required />
          <RosterDateField control={form.control} name="endDate" label="End Date" defaultMonth={startDate} />
        </div>

        {startDate && (
          <fieldset>
            <legend className="mb-1.5">
              <RosterLabel text="Repeat On" />
            </legend>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
              {Array.from({ length: 7 }, (_, i) => addDays(startDate, i)).map((day, i) => {
                const weekday = day.getDay();
                const inRange = i < rangeDates.length;
                const isOn = inRange && !skippedDays.includes(weekday);
                return (
                  <button
                    key={weekday}
                    type="button"
                    disabled={!inRange}
                    aria-pressed={isOn}
                    onClick={() => toggleDay(weekday)}
                    className={cn(
                      "h-[30px] rounded-md border text-xs font-medium transition-colors disabled:cursor-not-allowed",
                      isOn
                        ? "border-[#007991] bg-[#07465a] text-[#37d4ef]"
                        : "border-[#26354d] bg-[#05091b] text-slate-400 enabled:hover:text-white"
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

        {guard && dates.length > 0 && (
          <RosterNotice
            tone={conflict ? "error" : "success"}
            title={conflict ? "Officer Not Available" : "Availability Check Passed"}
          >
            {conflict ?? availabilityText(guard, dates)}
          </RosterNotice>
        )}
        {fatigue && (
          <RosterNotice tone="warning" title="Fatigue Rule">
            {fatigue}
          </RosterNotice>
        )}

        <FormCheckbox
          control={form.control}
          name="notifyGuard"
          className="gap-2"
          label={
            <span className="text-[13px] font-normal text-slate-300">
              Notify the guard in the Guard App when this roster is published
            </span>
          }
          checkboxClassName={RS_CHECKBOX}
        />
      </ReuseableForm>
    </RosterModal>
  );
};

export default AssignShiftModal;
