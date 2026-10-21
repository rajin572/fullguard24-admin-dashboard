import React from "react";
import { Smartphone, BatteryCharging, Radio } from "lucide-react";
import { IOfficerDetail } from "@/types";

interface OfficerDeviceTabProps {
  device: IOfficerDetail["device"];
}

const OfficerDeviceTab: React.FC<OfficerDeviceTabProps> = ({ device }) => {
  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Smartphone className="w-4 h-4 text-cyan-400" />
        <h4 className="text-sm font-bold text-white tracking-tight">
          Gemini Secure Issued Handheld Terminal
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Hardware Model:</span>
          <span className="text-white font-medium">{device.hardwareModel}</span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">Device Asset ID:</span>
          <span className="text-cyan-400 font-bold">{device.deviceAssetId}</span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400">IMEI Number:</span>
          <span className="text-slate-200 font-mono">{device.imeiNumber}</span>
        </div>

        <div className="flex items-center justify-between pb-2 border-b border-[#18233c]">
          <span className="text-slate-400 flex items-center gap-1.5">
            <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
            Battery State:
          </span>
          <span className="text-emerald-400 font-semibold">
            {device.batteryState}
          </span>
        </div>

        <div className="flex items-center justify-between sm:col-span-2 pt-1">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-cyan-400" />
            Telemetry Heartbeat:
          </span>
          <span className="text-cyan-400 font-medium">
            {device.telemetryHeartbeat}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OfficerDeviceTab;

