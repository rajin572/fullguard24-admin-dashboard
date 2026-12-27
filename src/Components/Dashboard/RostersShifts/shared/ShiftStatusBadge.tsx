import React from "react";
import { IRosterShift } from "@/types";
import { RS_BADGE_BLUE, RS_BADGE_CYAN, RS_BADGE_GREEN, RS_BADGE_RED } from "../rosterStyles";

const ShiftStatusBadge: React.FC<{ shift: IRosterShift }> = ({ shift }) => {
  if (shift.is_checked_in) return <span className={RS_BADGE_GREEN}>Checked In</span>;
  const style = { unfilled: RS_BADGE_RED, cancelled: RS_BADGE_RED, completed: RS_BADGE_GREEN, draft: RS_BADGE_CYAN, published: RS_BADGE_BLUE };
  return <span className={style[shift.status]}>{shift.status}</span>;
};

export default ShiftStatusBadge;
