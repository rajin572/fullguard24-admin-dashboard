import React from "react";
import { IGuardOfficer } from "@/types";

interface OfficerDeviceTabProps {
  officer: IGuardOfficer;
}

const OfficerDeviceTab: React.FC<OfficerDeviceTabProps> = ({ officer }) => {
  return (
    <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-5 space-y-4">
      <h4 className="text-sm font-bold text-white tracking-tight">
        Gemini Secure Issued Handheld Terminal
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3.5 gap-x-6 text-xs">
        <div>
          <span className="text-slate-400">Hardware Model: </span>
          <span className="text-white font-semibold">{officer.device.model}</span>
        </div>

        <div>
          <span className="text-slate-400">Device Asset ID: </span>
          <span className="text-cyan-400 font-bold font-mono">{officer.device.assetId}</span>
        </div>

        <div>
          <span className="text-slate-400">IMEI Number: </span>
          <span className="text-slate-200 font-mono font-medium">{officer.device.imei}</span>
        </div>

        <div>
          <span className="text-slate-400">Battery State: </span>
          <span className="text-emerald-400 font-bold">{officer.device.batteryStatus}</span>
        </div>

        <div>
          <span className="text-slate-400">Telemetry Heartbeat: </span>
          <span className="text-slate-200 font-semibold">{officer.device.heartbeat}</span>
        </div>
      </div>
    </div>
  );
};

export default OfficerDeviceTab;

