import React, { useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameWeek,
  startOfMonth,
  startOfToday,
  startOfWeek,
} from "date-fns";
import { toast } from "sonner";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";
import {
  useBulkUnassignShiftsMutation,
  useDeleteShiftMutation,
  useGetRosterQuery,
  useUnassignShiftMutation,
} from "@/redux/features/rostersShifts/rostersShiftsApi";
import { ShiftFormValues } from "@/schemas/rostersShifts.schema";
import { toApiDate } from "@/utils/dateFormet";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { IBulkUnassignResponse, ICommunityListItem, IRosterShift } from "@/types";
import {
  coversDay,
  getNightStreaks,
  includesOvertime,
  isFocusShift,
  isLongShift,
  isSameSlot,
  isUnfilled,
  NIGHT_LIMIT,
  NO_POST,
  officerName,
  postName,
  ROSTER_WEEK,
  RosterFocus,
  RosterSelection,
  RosterSlot,
  shiftCount,
  shiftDaysText,
  shiftEnd,
  shiftHours,
  shiftStart,
  touchesOvertime,
} from "../rosterUtils";
import { RS_BTN_DARK, RS_CARD } from "../rosterStyles";
import { RosterNotice } from "../shared/RosterUi";
import AssignOfficerModal from "../AssignOfficerModal";
import ShiftDetailsModal, { ShiftAction } from "../ShiftDetailsModal";
import ShiftFormModal from "../ShiftFormModal";
import RosterFocusBanner from "./RosterFocusBanner";
import RosterGridTable from "./RosterGridTable";
import RosterMonthGrid from "./RosterMonthGrid";
import RosterSubheader, { RosterViewMode } from "./RosterSubheader";
import RosterWeekTable from "./RosterWeekTable";
import { cn } from "@/lib/utils";

interface RosterBoardProps {
  communities: ICommunityListItem[];
  community: ICommunityListItem;
  onCommunityChange: (id: number) => void;
  /** Set after a leave or overtime request is approved. Remount the board to jump to a new one. */
  focus: RosterFocus | null;
  onDismissFocus: () => void;
}

type OpenModal =
  | { type: "details"; shiftId: number }
  | { type: "assign"; shifts: IRosterShift[] }
  | { type: "form"; shift?: IRosterShift; slots?: RosterSlot[]; initial?: Partial<ShiftFormValues>; overtimeNote?: string }
  | { type: "unassign"; shifts: IRosterShift[] }
  | { type: "delete"; shifts: IRosterShift[] };

const EMPTY_SELECTION: RosterSelection = { ids: [], slots: [] };

/** Days loaded before the visible ones, to count nights in a row. */
const STREAK_LOOKBACK = 6;

const focusView = (focus: RosterFocus): RosterViewMode =>
  isSameWeek(focus.start, focus.end, ROSTER_WEEK) ? "week" : "month";

const RosterBoard: React.FC<RosterBoardProps> = ({ communities, community, onCommunityChange, focus, onDismissFocus }) => {
  const [viewMode, setViewMode] = useState<RosterViewMode>(focus ? focusView(focus) : "week");
  /** Any day inside the period on screen. */
  const [cursor, setCursor] = useState(focus?.start ?? startOfToday());
  const [selection, setSelection] = useState<RosterSelection | null>(null);
  const [modal, setModal] = useState<OpenModal | null>(null);

  const [unassignShift, { isLoading: isUnassigning }] = useUnassignShiftMutation();
  const [bulkUnassign, { isLoading: isBulkUnassigning }] = useBulkUnassignShiftsMutation();
  const [deleteShift, { isLoading: isDeleting }] = useDeleteShiftMutation();

  const days = useMemo(() => {
    if (viewMode === "day") return [cursor];
    const start = viewMode === "month" ? startOfMonth(cursor) : cursor;
    const end = viewMode === "month" ? endOfMonth(cursor) : cursor;
    return eachDayOfInterval({ start: startOfWeek(start, ROSTER_WEEK), end: endOfWeek(end, ROSTER_WEEK) });
  }, [cursor, viewMode]);

  const { currentData, isError } = useGetRosterQuery(
    {
      community_id: community.id,
      from: toApiDate(addDays(days[0], -STREAK_LOOKBACK)),
      to: toApiDate(days[days.length - 1]),
    },
    { refetchOnMountOrArgChange: true }
  );
  const { currentData: focusData } = useGetRosterQuery(
    {
      community_id: community.id,
      // A night shift that starts the day before still runs into the first day.
      from: toApiDate(addDays(focus?.start ?? cursor, -1)),
      to: toApiDate(focus?.end ?? cursor),
    },
    { skip: !focus, refetchOnMountOrArgChange: true }
  );
  const { data: guardsData } = useGetGuardsQuery({ per_page: 100 }, { skip: !focus });

  const { shifts, nightStreaks, posts } = useMemo(() => {
    const loaded = currentData?.data?.shifts ?? [];
    const visible = loaded
      .filter((shift) => days.some((day) => coversDay(shift, day)))
      .sort((a, b) => a.shift_starts_at.localeCompare(b.shift_starts_at));
    return {
      shifts: visible,
      nightStreaks: getNightStreaks(loaded),
      posts: [...new Set([...(community.active_gatehouses ?? []), ...visible.map(postName)])],
    };
  }, [currentData, days, community]);

  const unfilled = shifts.filter(isUnfilled);
  const fatigued = [
    ...new Set(shifts.filter((shift) => (nightStreaks.get(shift.id) ?? 0) >= NIGHT_LIMIT).map(officerName)),
  ];
  const selected = shifts.filter((shift) => selection?.ids.includes(shift.id));
  const slots = selection?.slots ?? [];

  const focusShifts = (focusData?.data?.shifts ?? []).filter((shift) => isFocusShift(shift, focus));
  const overtimeShift =
    focusShifts.find((shift) => focus?.overtime && touchesOvertime(shift, focus.overtime)) ?? focusShifts[0];
  const isOvertimeDone = focusShifts.some((shift) => focus?.overtime && includesOvertime(shift, focus.overtime));
  const openFocus = isOvertimeDone ? null : focus;
  const otherSites = communities.flatMap(({ id, name }) => {
    const guard = focus && guardsData?.data?.data.find((item) => item.user_id === focus.userId);
    const count = guard
      ? guard.shift_assignments.filter((shift) => shift.community_id === id && isFocusShift(shift, focus)).length
      : 0;
    return id !== community.id && count > 0 ? [{ id, name, count }] : [];
  });

  const period = {
    day: `${isSameDay(cursor, new Date()) ? "Today: " : ""}${format(cursor, "EEEE, MMMM d, yyyy")}`,
    week: `Week of ${format(days[0], "EEE, MMM d")} – ${format(days[days.length - 1], "EEE, MMM d, yyyy")}`,
    month: format(cursor, "MMMM yyyy"),
  }[viewMode];

  const closeModal = () => setModal(null);

  const changePeriod = (change: () => void) => {
    change();
    setSelection((current) => current && EMPTY_SELECTION);
  };

  const handleStep = (direction: 1 | -1) =>
    changePeriod(() =>
      setCursor((day) => (viewMode === "month" ? addMonths(day, direction) : addDays(day, direction * (viewMode === "week" ? 7 : 1))))
    );

  const toggleShift = (id: number) =>
    setSelection((current) => {
      const { ids, slots } = current ?? EMPTY_SELECTION;
      return { ids: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id], slots };
    });

  const toggleSlot = (slot: RosterSlot) =>
    setSelection((current) => {
      const { ids, slots } = current ?? EMPTY_SELECTION;
      const others = slots.filter((item) => !isSameSlot(item, slot));
      return { ids, slots: others.length < slots.length ? others : [...slots, slot] };
    });

  /** Extends the shift when the overtime runs on from it, or leads into it on the same day. */
  const openOvertimeUpdate = (shift: IRosterShift) => {
    const overtime = focus?.overtime;
    if (!overtime) return;
    const { startsAt, endsAt } = overtime;
    const canExtend = touchesOvertime(shift, overtime) && !isLongShift(shift);
    const initial: Partial<ShiftFormValues> = {
      ...(canExtend && endsAt > shiftEnd(shift) && { endTime: format(endsAt, "HH:mm") }),
      ...(canExtend &&
        startsAt < shiftStart(shift) &&
        isSameDay(startsAt, shiftStart(shift)) && { startTime: format(startsAt, "HH:mm") }),
    };
    setModal({
      type: "form",
      shift,
      initial,
      overtimeNote: `${overtime.hours} (${overtime.total}) on ${format(focus.start, "EEE, MMM d")}. ${Object.keys(initial).length ? "The hours below already include it. Check them and save." : "Change the hours below if they don't include it yet."}`,
    });
  };

  const openOvertimeShift = () =>
    focus?.overtime &&
    setModal({
      type: "form",
      initial: {
        startDate: focus.start,
        startTime: format(focus.overtime.startsAt, "HH:mm"),
        endTime: format(focus.overtime.endsAt, "HH:mm"),
        guardId: String(focus.userId),
      },
      overtimeNote: `${focus.officer}: ${focus.overtime.hours} (${focus.overtime.total}) on ${format(focus.start, "EEE, MMM d")}.`,
    });

  const handleShiftAction = (action: ShiftAction, shift: IRosterShift) => {
    if (action === "edit") {
      if (openFocus?.kind === "overtime" && isFocusShift(shift, openFocus)) openOvertimeUpdate(shift);
      else setModal({ type: "form", shift });
    } else {
      setModal({ type: action, shifts: [shift] });
    }
  };

  const handleUnassign = async (targets: IRosterShift[]) => {
    if (targets.length === 1) {
      const res = await tryCatchWrapper(
        unassignShift,
        { params: { id: targets[0].id } },
        { toastLoadingMessage: "Unassigning officer..." }
      );
      if (!res?.success) return;
    } else {
      const res = await tryCatchWrapper(
        bulkUnassign,
        { params: { shiftIds: targets.map((shift) => shift.id) } },
        { showToast: false }
      );
      if (!res?.success) {
        toast.error(res?.message);
        return;
      }
      // The backend answers 200 even when it skips shifts.
      const { unassigned_count: done, skipped_count: skipped } = (res as IBulkUnassignResponse).data;
      if (done > 0) toast.success(`${shiftCount(done)} unassigned.`);
      if (skipped > 0) {
        toast.warning(`${shiftCount(skipped)} not unassigned: the officer has already checked in.`, { duration: 10000 });
      }
    }
    setSelection(null);
    closeModal();
  };

  const handleDelete = async ([shift]: IRosterShift[]) => {
    const res = await tryCatchWrapper(
      deleteShift,
      { params: { id: shift.id } },
      { toastLoadingMessage: "Deleting shift..." }
    );
    if (res?.success) closeModal();
  };

  const targets = modal?.type === "unassign" || modal?.type === "delete" ? modal.shifts : null;
  const selectedAssigned = selected.filter((shift) => shift.user_id);

  return (
    <div className="space-y-2.5">
      <RosterSubheader
        communities={communities}
        communityId={community.id}
        onCommunityChange={(id) => changePeriod(() => onCommunityChange(id))}
        periodText={period}
        viewMode={viewMode}
        onViewModeChange={(mode) => {
          setViewMode(mode);
          setSelection(null);
        }}
        onStep={handleStep}
        onToday={() => changePeriod(() => setCursor(startOfToday()))}
        isSelecting={!!selection}
        onToggleSelecting={
          (viewMode === "week" ? posts : viewMode === "day" ? shifts : []).length > 0
            ? () => setSelection((current) => (current ? null : EMPTY_SELECTION))
            : undefined
        }
        onAddShift={() => setModal({ type: "form", initial: { startDate: viewMode === "day" ? cursor : undefined } })}
      />

      {focus && (
        <RosterFocusBanner
          focus={focus}
          community={community}
          shifts={focusShifts}
          isLoading={!focusData}
          isOvertimeDone={isOvertimeDone}
          otherSites={otherSites}
          onOpenSite={onCommunityChange}
          onUnassignAll={() => setModal({ type: "unassign", shifts: focusShifts })}
          onReassignAll={() => setModal({ type: "assign", shifts: focusShifts })}
          onUpdateShift={() => openOvertimeUpdate(overtimeShift)}
          onAddOvertimeShift={openOvertimeShift}
          onDismiss={onDismissFocus}
        />
      )}

      {(unfilled.length > 0 || fatigued.length > 0) && (
        <RosterNotice tone="warning" title="Fatigue & Staffing Alert" textClassName="text-[13px]">
          {[
            unfilled.length > 0 &&
              `${unfilled.length} ${unfilled.length === 1 ? "shift is" : "shifts are"} unfilled: ${[...new Set(unfilled.map(postName))].join(", ")}.`,
            fatigued.length > 0 && `${NIGHT_LIMIT} or more night shifts in a row: ${fatigued.join(", ")}.`,
          ]
            .filter(Boolean)
            .join(" ")}
        </RosterNotice>
      )}

      {selection && (
        <div className={cn(RS_CARD, "flex flex-wrap items-center gap-2 border-[#007991] px-3 py-2 text-[13px] text-slate-200")}>
          <span className="mr-auto font-medium">
            {selected.length + slots.length > 0
              ? `${[
                  selected.length > 0 && shiftCount(selected.length),
                  slots.length > 0 && `${slots.length} empty ${slots.length === 1 ? "slot" : "slots"}`,
                ]
                  .filter(Boolean)
                  .join(" and ")} selected`
              : viewMode === "week"
                ? "Select shifts to assign or unassign, or empty slots to add shifts"
                : "Select the shifts to change"}
          </span>
          {viewMode === "week" && (
            <Button
              type="button"
              disabled={!slots.length}
              onClick={() => setModal({ type: "form", slots })}
              className={RS_BTN_DARK}
            >
              Add {slots.length > 1 ? `${slots.length} Shifts` : "Shift"}
            </Button>
          )}
          <Button
            type="button"
            disabled={!selected.length}
            onClick={() => setModal({ type: "assign", shifts: selected })}
            className={RS_BTN_DARK}
          >
            Assign Officer
          </Button>
          <Button
            type="button"
            disabled={!selectedAssigned.length}
            onClick={() => setModal({ type: "unassign", shifts: selectedAssigned })}
            className={RS_BTN_DARK}
          >
            Unassign
          </Button>
        </div>
      )}

      {isError ? (
        <p className="py-20 text-center text-sm text-slate-300">Could not load the roster. Please try again.</p>
      ) : !currentData ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : viewMode === "day" ? (
        <RosterGridTable
          shifts={shifts}
          nightStreaks={nightStreaks}
          focus={openFocus}
          selectedIds={selection?.ids ?? null}
          onToggleShift={toggleShift}
          onOpenShift={(shift) => setModal({ type: "details", shiftId: shift.id })}
          onAssignShift={(shift) => setModal({ type: "assign", shifts: [shift] })}
        />
      ) : viewMode === "week" ? (
        <RosterWeekTable
          posts={posts}
          days={days}
          shifts={shifts}
          nightStreaks={nightStreaks}
          focus={openFocus}
          selection={selection}
          onToggleShift={toggleShift}
          onToggleSlot={toggleSlot}
          onOpenShift={(shift) => setModal({ type: "details", shiftId: shift.id })}
          onAddShift={({ post, day }) =>
            setModal({ type: "form", initial: { post: post === NO_POST ? "" : post, startDate: day } })
          }
        />
      ) : (
        <RosterMonthGrid
          days={days}
          month={cursor}
          shifts={shifts}
          focus={openFocus}
          onSelectDay={(day) => {
            setCursor(day);
            setViewMode("week");
          }}
        />
      )}

      {modal?.type === "details" && (
        <ShiftDetailsModal shiftId={modal.shiftId} onClose={closeModal} onAction={handleShiftAction} />
      )}
      {modal?.type === "assign" && (
        <AssignOfficerModal shifts={modal.shifts} onClose={closeModal} onAssigned={() => setSelection(null)} />
      )}
      {modal?.type === "form" && (
        <ShiftFormModal
          community={community}
          shift={modal.shift}
          slots={modal.slots}
          onSlotsAdded={(failed) => setSelection(failed.length ? { ids: [], slots: failed } : null)}
          initial={modal.initial}
          overtimeNote={modal.overtimeNote}
          posts={posts.filter((post) => post !== NO_POST)}
          onClose={closeModal}
        />
      )}

      <ConfirmModal<IRosterShift[]>
        open={!!targets}
        onCancel={closeModal}
        currentRecord={targets}
        onConfirm={modal?.type === "delete" ? handleDelete : handleUnassign}
        title={
          modal?.type === "delete" ? "Delete shift?" : targets?.length === 1 ? "Unassign officer?" : `Unassign ${targets?.length} shifts?`
        }
        description={
          targets?.length === 1
            ? `${postName(targets[0])}, ${shiftDaysText(targets[0])}, ${shiftHours(targets[0])}. ${modal?.type === "delete" ? "This can't be undone." : `${officerName(targets[0])} is removed and the shift becomes unfilled.`}`
            : "The officers are removed and the shifts become unfilled."
        }
        confirmText={modal?.type === "delete" ? "Delete" : "Unassign"}
        variant={modal?.type === "delete" ? "danger" : "warning"}
        iconPreset={modal?.type === "delete" ? "delete" : "cancel"}
        loading={isUnassigning || isBulkUnassigning || isDeleting}
      />
    </div>
  );
};

export default RosterBoard;
