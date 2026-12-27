import React, { useState } from "react";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { useGetGuardsQuery } from "@/redux/features/guard/guardApi";
import {
  useGetLeaveRequestQuery,
  useGetLeaveRequestsQuery,
  useReviewLeaveRequestMutation,
} from "@/redux/features/rostersShifts/rostersShiftsApi";
import { ILeaveRequest } from "@/types";
import { parseApiDate } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { overlapsDays, periodText, RosterFocus } from "../rosterUtils";
import { RS_TEXT, RS_TITLE } from "../rosterStyles";
import { ApprovalBadge } from "../shared/ApprovalBadge";
import { RequestActions, RequestBoard, RequestFilter, REQUESTS_PER_PAGE } from "../shared/RequestBoard";
import RequestDetailsModal from "../shared/RequestDetailsModal";

interface LeaveBoardProps {
  /** Opens the roster on the leave dates. */
  onShowOnRoster: (focus: RosterFocus) => void;
}

const leaveName = (leave: ILeaveRequest) => personName(leave.user) || `User #${leave.user_id}`;
const leavePeriod = (leave: ILeaveRequest) => periodText(parseApiDate(leave.start_date), parseApiDate(leave.end_date));
const leaveDays = (leave: ILeaveRequest) => `${leave.total_days} ${leave.total_days === 1 ? "day" : "days"}`;

const LeaveBoard: React.FC<LeaveBoardProps> = ({ onShowOnRoster }) => {
  const [filter, setFilter] = useState<RequestFilter>("all");
  const [page, setPage] = useState(1);
  const [detailsId, setDetailsId] = useState<number | null>(null);
  const [review, setReview] = useState<{ leave: ILeaveRequest; status: "approved" | "rejected" } | null>(null);

  const { currentData, isError } = useGetLeaveRequestsQuery(
    { page, per_page: REQUESTS_PER_PAGE, status: filter === "all" ? undefined : filter },
    { refetchOnMountOrArgChange: true }
  );
  const { currentData: details, isFetching: isDetailsLoading } = useGetLeaveRequestQuery(detailsId ?? 0, {
    skip: detailsId === null,
  });
  const { data: guardsData } = useGetGuardsQuery({ per_page: 100 }, { refetchOnMountOrArgChange: true });
  const [reviewLeave, { isLoading: isReviewing }] = useReviewLeaveRequestMutation();

  /** Undefined when the requester has no guard record, so their shifts are not known here. */
  const shiftsDuring = (leave: ILeaveRequest) =>
    guardsData?.data?.data
      .find((guard) => guard.user_id === leave.user_id)
      ?.shift_assignments.filter((shift) =>
        overlapsDays(shift, parseApiDate(leave.start_date), parseApiDate(leave.end_date))
      );

  const showOnRoster = (leave: ILeaveRequest) =>
    onShowOnRoster({
      kind: "leave",
      userId: leave.user_id,
      officer: leaveName(leave),
      start: parseApiDate(leave.start_date),
      end: parseApiDate(leave.end_date),
      communityId: shiftsDuring(leave)?.[0]?.community_id,
    });

  const handleReview = async ({ leave, status }: { leave: ILeaveRequest; status: "approved" | "rejected" }, note?: string) => {
    const res = await tryCatchWrapper(
      reviewLeave,
      { params: { id: leave.id }, body: { status, review_note: note?.trim() || undefined } },
      { toastLoadingMessage: "Saving review..." }
    );
    if (!res?.success) return;
    setReview(null);
    if (status === "approved") showOnRoster(leave);
  };

  const columns: Column<ILeaveRequest>[] = [
    {
      header: "Guard",
      accessorKey: "user",
      width: 170,
      render: (_, leave) => <span className={RS_TITLE}>{leaveName(leave)}</span>,
    },
    {
      header: "Leave Type",
      accessorKey: "leave_type",
      width: 120,
      render: (_, leave) => <span className={RS_TEXT}>{leave.leave_type}</span>,
    },
    {
      header: "Period",
      accessorKey: "start_date",
      width: 150,
      render: (_, leave) => <span className={RS_TEXT}>{leavePeriod(leave)}</span>,
    },
    {
      header: "Days",
      accessorKey: "total_days",
      width: 70,
      render: (_, leave) => <span className={RS_TEXT}>{leaveDays(leave)}</span>,
    },
    {
      header: "Roster Impact",
      accessorKey: "user_id",
      width: 140,
      render: (_, leave) => {
        const count = shiftsDuring(leave)?.length;
        if (count === undefined) return <span className={RS_TEXT}>-</span>;
        return (
          <span className="rounded-xs bg-[#1a263a] px-1.5 py-0.5 text-[13px] text-slate-300">
            {count ? `${count} ${count === 1 ? "shift" : "shifts"} to cover` : "No shifts"}
          </span>
        );
      },
    },
    {
      header: "Reviewer",
      accessorKey: "reviewer",
      width: 140,
      render: (_, leave) => <span className={RS_TEXT}>{personName(leave.reviewer) || "-"}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 90,
      render: (_, leave) => <ApprovalBadge status={leave.status} />,
    },
    {
      header: "Actions",
      accessorKey: "id",
      width: 210,
      render: (_, leave) => (
        <RequestActions
          status={leave.status}
          name={`${leaveName(leave)}, ${leavePeriod(leave)}`}
          onView={() => setDetailsId(leave.id)}
          onReview={(status) => setReview({ leave, status })}
        />
      ),
    },
  ];

  const leave = details?.data;
  const isApproval = review?.status === "approved";

  return (
    <>
      <RequestBoard
        title="Gemini Secure Officer Leave Board"
        description="Review leave requests. Approving one opens the roster on those dates."
        emptyText="No leave requests found."
        columns={columns}
        rows={currentData?.data?.data ?? []}
        total={currentData?.data?.total ?? 0}
        page={page}
        setPage={setPage}
        filter={filter}
        onFilterChange={(value) => {
          setFilter(value);
          setPage(1);
        }}
        isLoading={!currentData && !isError}
        isError={isError}
      />

      {detailsId !== null && (
        <RequestDetailsModal
          title="Leave Request"
          request={leave}
          isLoading={isDetailsLoading}
          items={
            leave
              ? [
                  { label: "Leave Type", value: leave.leave_type },
                  { label: "Period", value: `${leavePeriod(leave)} (${leaveDays(leave)})` },
                  { label: "Contact During Leave", value: leave.contact_during_leave },
                ]
              : []
          }
          onClose={() => setDetailsId(null)}
          onViewRoster={() => leave && showOnRoster(leave)}
        />
      )}

      <ConfirmModal
        open={!!review}
        onCancel={() => setReview(null)}
        currentRecord={review}
        onConfirm={handleReview}
        title={isApproval ? "Approve leave?" : "Reject leave?"}
        description={
          review
            ? `${leaveName(review.leave)}, ${review.leave.leave_type}, ${leavePeriod(review.leave)}.${isApproval ? " The roster opens next, so you can unassign any shifts on these dates." : ""}`
            : ""
        }
        confirmText={isApproval ? "Approve" : "Reject"}
        variant={isApproval ? "success" : "danger"}
        iconPreset={isApproval ? "approve" : "decline"}
        withReason
        reasonLabel="Review note (optional)"
        reasonRequired={false}
        loading={isReviewing}
      />
    </>
  );
};

export default LeaveBoard;
