import React from "react";
import { CalendarCheck2, Pencil, Plus, UserMinus, UserPlus, X } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { ICommunityListItem, IRosterShift } from "@/types";
import { periodText, RosterFocus, shiftCount } from "../rosterUtils";
import { RS_BTN_DARK } from "../rosterStyles";
import { cn } from "@/lib/utils";

interface RosterFocusBannerProps {
  focus: RosterFocus;
  community: ICommunityListItem;
  /** The officer's shifts at this site in the request's dates. */
  shifts: IRosterShift[];
  isLoading: boolean;
  /** One of the shifts already covers the approved overtime. */
  isOvertimeDone: boolean;
  /** Other sites where the officer also has shifts in these dates. */
  otherSites: { id: number; name: string; count: number }[];
  onOpenSite: (id: number) => void;
  onUnassignAll: () => void;
  onReassignAll: () => void;
  onUpdateShift: () => void;
  onAddOvertimeShift: () => void;
  onDismiss: () => void;
}

const BUTTON = cn(RS_BTN_DARK, "gap-1");

const RosterFocusBanner: React.FC<RosterFocusBannerProps> = ({
  focus,
  community,
  shifts,
  isLoading,
  isOvertimeDone,
  otherSites,
  onOpenSite,
  onUnassignAll,
  onReassignAll,
  onUpdateShift,
  onAddOvertimeShift,
  onDismiss,
}) => {
  const isLeave = focus.kind === "leave";
  const needsAction = isLoading || (isLeave ? shifts.length > 0 : !isOvertimeDone);
  const dates = periodText(focus.start, focus.end);

  const title = isLeave
    ? `${focus.officer} is on approved leave: ${dates}`
    : `Overtime approved for ${focus.officer}: ${dates}, ${focus.overtime?.hours} (${focus.overtime?.total})`;

  const message = isLoading
    ? "Checking the roster..."
    : isLeave
      ? shifts.length
        ? `${shiftCount(shifts.length)} at ${community.name} ${shifts.length === 1 ? "is" : "are"} still assigned to this officer. Unassign or reassign the outlined ${shifts.length === 1 ? "shift" : "shifts"} so the post is covered.`
        : `No shifts to unassign at ${community.name}.`
      : isOvertimeDone
        ? `Their roster at ${community.name} includes these hours.`
        : shifts.length
        ? "Their shift on this day is outlined. Update its hours, or add a separate shift for the overtime."
        : `They have no shift at ${community.name} on this day. Add one for the overtime.`;

  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border px-3.5 py-3",
        needsAction ? "border-[#ffb52b]/70 bg-[#251810]" : "border-[#0c8a68] bg-[#062a22]"
      )}
    >
      <div className="flex items-start gap-3">
        <CalendarCheck2 className={cn("mt-0.5 size-4 shrink-0", needsAction ? "text-[#ffb52b]" : "text-[#00df9e]")} />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-white">{title}</p>
          <p className="mt-1 text-[13px] leading-snug text-slate-300">{message}</p>
          <div className="mt-2.5 flex flex-wrap gap-2 empty:hidden">
            {isLeave && shifts.length > 0 && (
              <>
                <Button type="button" onClick={onUnassignAll} className={BUTTON}>
                  <UserMinus className="size-3.5" />
                  Unassign {shifts.length > 1 ? `All ${shifts.length}` : "Shift"}
                </Button>
                <Button type="button" onClick={onReassignAll} className={BUTTON}>
                  <UserPlus className="size-3.5" />
                  Reassign to Another Officer
                </Button>
              </>
            )}
            {!isLeave && !isLoading && !isOvertimeDone && (
              <>
                {shifts.length > 0 && (
                  <Button type="button" onClick={onUpdateShift} className={BUTTON}>
                    <Pencil className="size-3.5" />
                    Update Shift
                  </Button>
                )}
                <Button type="button" onClick={onAddOvertimeShift} className={BUTTON}>
                  <Plus className="size-3.5" />
                  Add Overtime Shift
                </Button>
              </>
            )}
            {otherSites.map((site) => (
              <Button key={site.id} type="button" onClick={() => onOpenSite(site.id)} className={BUTTON}>
                Also {shiftCount(site.count)} at {site.name}
              </Button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss this message"
          className="text-slate-400 transition-colors hover:text-white"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default RosterFocusBanner;
