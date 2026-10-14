import React from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { IActiveIncidentDossier } from "@/types";

interface ActiveIncidentDossierProps {
  dossier: IActiveIncidentDossier;
}

const ActiveIncidentDossier: React.FC<ActiveIncidentDossierProps> = ({
  dossier,
}) => {
  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-4 shadow-lg text-xs">
      {/* Event Header */}
      <div>
        <div className="flex items-center justify-between pb-1.5 border-b border-[#18233c]">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-red-950/80 text-red-400 border border-red-800">
            {dossier.eventType}
          </span>
          <span className="font-mono text-cyan-400 font-bold text-xs tracking-wide">
            {dossier.eventCode}
          </span>
        </div>

        <div className="mt-2.5">
          <h2 className="text-lg font-bold text-white tracking-tight">
            {dossier.residentName}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">{dossier.location}</p>
        </div>

        {/* 3 Status Columns */}
        <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-[#18233c] text-[11px]">
          <div>
            <span className="text-slate-400 block text-[10px]">Triggered</span>
            <span className="font-bold text-emerald-400">{dossier.triggered}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Heartbeat</span>
            <span className="font-mono font-bold text-cyan-400">{dossier.heartbeat}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Current State</span>
            <span className="font-bold text-red-400 tracking-wider uppercase">
              {dossier.currentState}
            </span>
          </div>
        </div>
      </div>

      {/* Telemetry Emergency Payload Card */}
      <div className="bg-[#070e1e] border border-[#18233c] rounded-lg p-3 space-y-1.5">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Telemetry Emergency Payload
        </h4>

        <div className="space-y-1 text-xs">
          <p className="text-slate-200">
            <span className="text-slate-400 font-semibold mr-1.5">Reason:</span>
            {dossier.payload.reason}
          </p>
          <p className="text-slate-200">
            <span className="text-slate-400 font-semibold mr-1.5">Medical:</span>
            {dossier.payload.medical}
          </p>
          <p className="text-amber-400 font-medium pt-0.5">
            <span className="text-slate-400 mr-1.5 font-normal">Emergency Contact:</span>
            {dossier.payload.emergencyContact}
          </p>
        </div>
      </div>

      {/* Mandatory Response Workflow */}
      <div className="space-y-2">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Mandatory Response Workflow
        </h4>

        <div className="space-y-1.5 bg-[#070e1e] border border-[#18233c] rounded-lg p-3">
          {dossier.workflow.map((step) => (
            <div
              key={step.id}
              className="flex items-center justify-between text-xs py-0.5"
            >
              <div className="flex items-center gap-2">
                {step.completed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                )}
                <span
                  className={
                    step.completed
                      ? "text-slate-200 font-medium"
                      : "text-slate-400"
                  }
                >
                  {step.title}
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {step.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActiveIncidentDossier;

