import React from "react";
import { RosterNotice } from "../shared/RosterUi";

const FatigueAlertBanner: React.FC<{ message: string }> = ({ message }) => (
  <RosterNotice tone="warning" title="Smart Roster Fatigue & Staffing Alert" textClassName="text-[13px]">
    {message}
  </RosterNotice>
);

export default FatigueAlertBanner;
