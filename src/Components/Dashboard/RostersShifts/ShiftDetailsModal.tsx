import React from "react";
import { CalendarClock, Pencil, Trash2, UserMinus } from "lucide-react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { SF_BTN_CYAN_OUTLINE, SF_BTN_SECONDARY } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { useGetShiftQuery } from "@/redux/features/rostersShifts/rostersShiftsApi";
import { formetDateAndTime } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";
import { cn } from "@/lib/utils";
import { IRosterShift } from "@/types";
import { officerName, postName, shiftDaysText, shiftHours, shiftTypeLabel } from "./rosterUtils";
import { RosterDetails, RosterModal } from "./shared/RosterUi";
import ShiftStatusBadge from "./shared/ShiftStatusBadge";

export type ShiftAction = "assign" | "edit" | "unassign" | "delete";

interface ShiftDetailsModalProps {
  shiftId: number;
  onClose: () => void;
  onAction: (action: ShiftAction, shift: IRosterShift) => void;
}

const FOOTER_BUTTON = cn(SF_BTN_SECONDARY, "h-7 gap-1 px-2.5");

const ShiftDetailsModal: React.FC<ShiftDetailsModalProps> = ({ shiftId, onClose, onAction }) => {
  const { data, isFetching, isError } = useGetShiftQuery(shiftId, { refetchOnMountOrArgChange: true });
  const shift = data?.data;
  const isReady = !!shift && !isFetching;

  return (
    <RosterModal
      icon={CalendarClock}
      title="Shift Details"
      description={shift?.community?.name ?? "Loading shift..."}
      onClose={onClose}
      cancelLabel="Close"
      onSubmit={() => isReady && onAction("assign", shift)}
      submitClassName={SF_BTN_CYAN_OUTLINE}
      submitLabel={shift?.user_id ? "Reassign" : "Assign Officer"}
      footerStart={
        isReady && (
          <>
            <Button type="button" onClick={() => onAction("edit", shift)} className={FOOTER_BUTTON}>
              <Pencil className="size-3" />
              Edit
            </Button>
            {shift.user_id && (
              <Button type="button" onClick={() => onAction("unassign", shift)} className={FOOTER_BUTTON}>
                <UserMinus className="size-3" />
                Unassign
              </Button>
            )}
            <Button
              type="button"
              onClick={() => onAction("delete", shift)}
              className={cn(FOOTER_BUTTON, "text-[#ff5267] hover:text-[#ff5267]")}
            >
              <Trash2 className="size-3" />
              Delete
            </Button>
          </>
        )
      }
    >
      {isFetching ? (
        <div className="flex justify-center py-12">
          <SpinLoader />
        </div>
      ) : isError || !shift ? (
        <p className="py-12 text-center text-sm text-slate-300">Could not load this shift. Please try again.</p>
      ) : (
        <RosterDetails
          items={[
            { label: "Post", value: postName(shift) },
            { label: "Status", value: <ShiftStatusBadge shift={shift} /> },
            { label: "Officer", value: shift.user_id ? officerName(shift) : "Unfilled" },
            { label: "Designation", value: shift.designation },
            { label: "Date", value: shiftDaysText(shift) },
            { label: "Shift", value: `${shiftTypeLabel(shift)} · ${shiftHours(shift)}` },
            { label: "Post Role", value: <span className="capitalize">{shift.post_role}</span> },
            {
              label: "Assigned By",
              value: typeof shift.assigned_by === "object" ? personName(shift.assigned_by) : undefined,
            },
            ...(shift.checked_in_at ? [{ label: "Checked In At", value: formetDateAndTime(shift.checked_in_at) }] : []),
            ...(shift.assigned_at ? [{ label: "Assigned At", value: formetDateAndTime(shift.assigned_at) }] : []),
            ...(shift.reassigned_from_user
              ? [
                  { label: "Reassigned From", value: personName(shift.reassigned_from_user) },
                  { label: "Reassign Reason", value: shift.reassign_reason, wide: true },
                ]
              : []),
          ]}
        />
      )}
    </RosterModal>
  );
};

export default ShiftDetailsModal;
