import React from "react";
import { Check, PhoneCall } from "lucide-react";
import { IQualifiedResponder } from "@/types";

interface AvailableRespondersListProps {
  responders: IQualifiedResponder[];
  onAssignUnit: (responder: IQualifiedResponder) => void;
  onDirectCall: (responder: IQualifiedResponder) => void;
}

const AvailableRespondersList: React.FC<AvailableRespondersListProps> = ({
  responders,
  onAssignUnit,
  onDirectCall,
}) => {
  return (
    <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-3 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between pb-1 border-b border-[#18233c]">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Available Qualified Responders
        </h4>
        <span className="text-[10px] font-bold text-cyan-400 tracking-wider uppercase">
          Ranked by Distance
        </span>
      </div>

      {/* Responders List */}
      <div className="space-y-3">
        {responders.map((responder) => {
          return (
            <div
              key={responder._id}
              className={`p-3 rounded-xl border text-xs space-y-2.5 transition-all ${responder.isAssigned
                ? "bg-[#0c1a2d] border-cyan-800/80 shadow-md shadow-cyan-950/20"
                : "bg-[#070e1e] border-[#18233c] hover:bg-[#0c162b]"
                }`}
            >
              {/* Header row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h5 className="text-sm font-bold text-white">
                    {responder.name}
                  </h5>
                  {responder.armed && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-400 border border-amber-800 uppercase tracking-wider">
                      ARMED
                    </span>
                  )}
                </div>

                <span
                  className={`font-mono text-xs font-bold ${responder.isAssigned ? "text-emerald-400" : "text-cyan-400"
                    }`}
                >
                  {responder.distance} ({responder.eta})
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-[11px] text-slate-400">
                {responder.designation} • {responder.assignedPost}
              </p>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {responder.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded bg-[#101b33] border border-[#1e2f52] text-slate-300"
                  >
                    <Check className="w-2.5 h-2.5 text-cyan-400" />
                    {skill}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 pt-1">
                {responder.isAssigned ? (
                  <button
                    type="button"
                    className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 text-white font-semibold text-xs shadow-md shadow-emerald-950/40 cursor-default"
                  >
                    Assigned & Responding
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onAssignUnit(responder)}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-md transition-colors"
                  >
                    Assign Unit
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onDirectCall(responder)}
                  className="py-1.5 px-3 rounded-lg border border-[#1f2e4d] bg-[#0b1426] hover:bg-[#13223f] text-slate-200 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-cyan-400" />
                  Direct Call
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvailableRespondersList;

