import React from "react";
import { ClipboardList } from "lucide-react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { SF_BTN_CYAN_OUTLINE } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { ILeaveRequest, IOvertimeRequest } from "@/types";
import { formetDateAndTime } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";
import { ApprovalBadge } from "./ApprovalBadge";
import { RosterDetails, RosterModal } from "./RosterUi";

interface RequestDetailsModalProps {
  title: string;
  request?: ILeaveRequest | IOvertimeRequest;
  isLoading: boolean;
  /** The fields only this kind of request has. */
  items: { label: string; value: React.ReactNode }[];
  onClose: () => void;
  onViewRoster: () => void;
}

const RequestDetailsModal: React.FC<RequestDetailsModalProps> = ({
  title,
  request,
  isLoading,
  items,
  onClose,
  onViewRoster,
}) => (
  <RosterModal
    icon={ClipboardList}
    title={title}
    description={request ? personName(request.user) || `User #${request.user_id}` : "Request"}
    onClose={onClose}
    cancelLabel="Close"
    onSubmit={() => request && onViewRoster()}
    submitClassName={SF_BTN_CYAN_OUTLINE}
    submitLabel="View on Roster"
  >
    {isLoading ? (
      <div className="flex justify-center py-12">
        <SpinLoader />
      </div>
    ) : !request ? (
      <p className="py-12 text-center text-sm text-slate-300">Could not load this request. Please try again.</p>
    ) : (
      <RosterDetails
        items={[
          ...items,
          { label: "Status", value: <ApprovalBadge status={request.status} /> },
          { label: "Requested At", value: formetDateAndTime(request.created_at) },
          { label: "Phone", value: request.user?.phone },
          { label: "Email", value: request.user?.email },
          { label: "Reason", value: request.reason, wide: true },
          {
            label: "Attachments",
            wide: true,
            value: request.attachments?.length ? (
              <span className="flex flex-wrap gap-x-3">
                {request.attachments.map((url, index) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer" className="text-[#37d4ef] hover:underline">
                    Attachment {index + 1}
                  </a>
                ))}
              </span>
            ) : (
              "None"
            ),
          },
          ...(request.reviewed_at
            ? [
                { label: "Reviewed By", value: personName(request.reviewer) },
                { label: "Reviewed At", value: formetDateAndTime(request.reviewed_at) },
                { label: "Review Note", value: request.review_note, wide: true },
              ]
            : []),
        ]}
      />
    )}
  </RosterModal>
);

export default RequestDetailsModal;
