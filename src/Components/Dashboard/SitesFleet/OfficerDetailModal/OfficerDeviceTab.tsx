import React from "react";
import { ISiteOfficerDetail } from "@/types";
import { SF_PANEL, SF_TEXT_CYAN, SF_TEXT_EMERALD } from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface OfficerDeviceTabProps {
  officer: ISiteOfficerDetail;
}

const OfficerDeviceTab: React.FC<OfficerDeviceTabProps> = ({ officer }) => {
  const device = officer.handheldDevice;

  const rows = [
    { label: "Hardware Model", value: device.model, valueClassName: "font-semibold text-white" },
    { label: "Device Asset ID", value: device.assetId, valueClassName: cn("font-semibold", SF_TEXT_CYAN) },
    { label: "IMEI Number", value: device.imei, valueClassName: "text-slate-200" },
    { label: "Battery State", value: device.battery, valueClassName: cn("font-semibold", SF_TEXT_EMERALD) },
    { label: "Telemetry Heartbeat", value: device.heartbeat, valueClassName: "font-semibold text-white" },
  ];

  return (
    <div className={cn(SF_PANEL, "border-[#29384f] px-4 py-4 mb-3")}>
      <h4 className="text-[15px] font-semibold text-white">{device.title}</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 mt-5">
        {rows.map((row) => (
          <p key={row.label} className="text-[13px] text-slate-300">
            {row.label}: <span className={row.valueClassName}>{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default OfficerDeviceTab;
