import React from "react";
import { Smartphone, BatteryCharging, Radio } from "lucide-react";
import { ISiteOfficerDetail } from "@/types";

interface OfficerDeviceTabProps {
  officer: ISiteOfficerDetail;
}

const OfficerDeviceTab: React.FC<OfficerDeviceTabProps> = ({ officer }) => {
  const device = officer.handheldDevice;

  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2.5 pb-3 border-b border-[#18233c]">
        <Smartphone className="w-4 h-4 text-cyan-400" />
        <h4 className="text-sm font-bold text-white">
          Gemini Secure Issued Handheld Terminal
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <span className="text-slate-400 block mb-1">Hardware Model:</span>
          <span className="text-sm font-bold text-white block">
            {device.model}
          </span>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">Device Asset ID:</span>
          <span className="text-sm font-mono font-bold text-cyan-400 block">
            {device.assetId}
          </span>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">IMEI Number:</span>
          <span className="text-sm font-mono text-slate-200 block">
            {device.imei}
          </span>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">Battery State:</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-bold text-emerald-400">
              {device.battery}
            </span>
          </div>
        </div>

        <div className="md:col-span-2 pt-2 border-t border-[#18233c] flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Telemetry Heartbeat:</span>
          </div>
          <span className="text-xs font-semibold text-white">
            {device.heartbeat}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OfficerDeviceTab;
