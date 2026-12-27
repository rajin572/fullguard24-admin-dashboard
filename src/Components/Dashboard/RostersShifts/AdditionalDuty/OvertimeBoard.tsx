import React, { useState } from "react";
import { format } from "date-fns";
import { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import {
  useGetOvertimeRequestQuery,
  useGetOvertimeRequestsQuery,
  useReviewOvertimeRequestMutation,
} from "@/redux/features/rostersShifts/rostersShiftsApi";
import { IOvertimeRequest } from "@/types";
import { parseApiDate } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { formatHours, overtimeFocus, overtimeHours, RosterFocus } from "../rosterUtils";
import { RS_TEXT, RS_TITLE } from "../rosterStyles";
import { ApprovalBadge } from "../shared/ApprovalBadge";
import { RequestActions, RequestBoard, RequestFilter, REQUESTS_PER_PAGE } from "../shared/RequestBoard";
import RequestDetailsModal from "../shared/RequestDetailsModal";

interface OvertimeBoardProps {
  /** Opens the roster on the overtime day. */
  onShowOnRoster: (focus: RosterFocus) => void;
}

const overtimeName = (request: IOvertimeRequest) => personName(request.user) || `User #${request.user_id}`;
const overtimeDay = (request: IOvertimeRequest) => format(parseApiDate(request.preferred_date), "EEE, MMM d");

const OvertimeBoard: React.FC<OvertimeBoardProps> = ({ onShowOnRoster }) => {
  const [filter, setFilter] = useState<RequestFilter>("all");
  const [page, setPage] = useState(1);
  const [detailsId, setDetailsId] = useState<number | null>(null);
  const [review, setReview] = useState<{ request: IOvertimeRequest; status: "approved" | "rejected" } | null>(null);

  const { currentData, isError } = useGetOvertimeRequestsQuery(
    { page, per_page: REQUESTS_PER_PAGE, status: filter === "all" ? undefined : filter },
    { refetchOnMountOrArgChange: true }
  );
  const { currentData: details, isFetching: isDetailsLoading } = useGetOvertimeRequestQuery(detailsId ?? 0, {
    skip: detailsId === null,
  });
  const [reviewOvertime, { isLoading: isReviewing }] = useReviewOvertimeRequestMutation();

  const handleReview = async (
    { request, status }: { request: IOvertimeRequest; status: "approved" | "rejected" },
    note?: string
  ) => {
    const res = await tryCatchWrapper(
      reviewOvertime,
      { params: { id: request.id }, body: { status, review_note: note?.trim() || undefined } },
      { toastLoadingMessage: "Saving review..." }
    );
    if (!res?.success) return;
    setReview(null);
    if (status === "approved") onShowOnRoster(overtimeFocus(request));
  };

  const columns: Column<IOvertimeRequest>[] = [
    {
      header: "Guard",
      accessorKey: "user",
      width: 150,
      render: (_, request) => <span className={RS_TITLE}>{overtimeName(request)}</span>,
    },
    {
      header: "Site",
      accessorKey: "community",
      width: 170,
      render: (_, request) => <span className={RS_TEXT}>{request.community?.name ?? "-"}</span>,
    },
    {
      header: "Date",
      accessorKey: "preferred_date",
      width: 105,
      render: (_, request) => <span className={RS_TEXT}>{overtimeDay(request)}</span>,
    },
    {
      header: "Time",
      accessorKey: "preferred_time",
      width: 105,
      render: (_, request) => <span className={RS_TEXT}>{overtimeHours(request)}</span>,
    },
    {
      header: "Extra Hours",
      accessorKey: "estimated_hours",
      width: 90,
      render: (_, request) => <span className={RS_TEXT}>+{formatHours(request.estimated_hours)}</span>,
    },
    {
      header: "Justification",
      accessorKey: "reason",
      width: 200,
      cellClassName: "whitespace-normal!",
      render: (_, request) => <span className={RS_TEXT}>{request.reason || "-"}</span>,
    },
    {
      header: "Status",
      accessorKey: "status",
      width: 90,
      render: (_, request) => <ApprovalBadge status={request.status} />,
    },
    {
      header: "Actions",
      accessorKey: "id",
      width: 210,
      render: (_, request) => (
        <RequestActions
          status={request.status}
          name={`${overtimeName(request)}, ${overtimeDay(request)}`}
          onView={() => setDetailsId(request.id)}
          onReview={(status) => setReview({ request, status })}
        />
      ),
    },
  ];

  const request = details?.data;
  const isApproval = review?.status === "approved";

  return (
    <>
      <RequestBoard
        title="Additional Duty & Overtime Requests"
        description="Review overtime requests. Approving one opens the roster, so you can update the officer's shift."
        emptyText="No overtime requests found."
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
          title="Overtime Request"
          request={request}
          isLoading={isDetailsLoading}
          items={
            request
              ? [
                  { label: "Site", value: request.community?.name },
                  { label: "Duty Type", value: request.duty_type },
                  { label: "Date", value: overtimeDay(request) },
                  { label: "Time", value: `${overtimeHours(request)} (${formatHours(request.estimated_hours)})` },
                ]
              : []
          }
          onClose={() => setDetailsId(null)}
          onViewRoster={() => request && onShowOnRoster(overtimeFocus(request))}
        />
      )}

      <ConfirmModal
        open={!!review}
        onCancel={() => setReview(null)}
        currentRecord={review}
        onConfirm={handleReview}
        title={isApproval ? "Approve overtime?" : "Reject overtime?"}
        description={
          review
            ? `${overtimeName(review.request)}, ${overtimeDay(review.request)}, ${overtimeHours(review.request)}.${isApproval ? " The roster opens next, so you can update their shift." : ""}`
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

export default OvertimeBoard;
