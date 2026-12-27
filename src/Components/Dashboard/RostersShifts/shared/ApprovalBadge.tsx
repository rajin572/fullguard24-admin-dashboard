import React from "react";
import { RequestStatus } from "@/types";
import { RS_BADGE_BLUE, RS_BADGE_GREEN, RS_BADGE_RED } from "../rosterStyles";

const STYLES: Record<RequestStatus, string> = {
  approved: RS_BADGE_GREEN,
  pending: RS_BADGE_BLUE,
  rejected: RS_BADGE_RED,
};

export const ApprovalBadge: React.FC<{ status: RequestStatus }> = ({ status }) => (
  <span className={STYLES[status]}>{status}</span>
);
