import React from "react";
import { LeaveStatus } from "@/types";
import { RS_BADGE_BLUE, RS_BADGE_GREEN, RS_BADGE_RED } from "../rosterStyles";

const STYLES: Record<LeaveStatus, string> = {
  APPROVED: RS_BADGE_GREEN,
  PENDING: RS_BADGE_BLUE,
  REJECTED: RS_BADGE_RED,
};

export const ApprovalBadge: React.FC<{ status: LeaveStatus }> = ({ status }) => (
  <span className={STYLES[status]}>{status}</span>
);
