import React from "react";
import { Check } from "lucide-react";
import { IOfficerDetail } from "@/types";

interface OfficerOverviewTabProps {
  officer: IOfficerDetail;
}

const OfficerOverviewTab: React.FC<OfficerOverviewTabProps> = ({ officer }) => {
  return (
    <div className="space-y-4">
      {/* Top Grid Card */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5">
              PSRA Registration Number
            </span>
            <span className="text-sm font-bold text-white block">
              {officer.psraNumber}
            </span>
            <span className="text-[11px] font-medium text-emerald-400">
              Active until {officer.psraValidUntil}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">
              Police Record Clearance
            </span>
            <span className="text-sm font-bold text-white block">
              {officer.policeRecordClearance}
            </span>
            <span className="text-[11px] font-medium text-emerald-400">
              Valid until {officer.policeRecordValidUntil}
            </span>
          </div>

          <div className="pt-2 border-t border-[#18233c] sm:border-t-0">
            <span className="text-slate-400 block mb-0.5">
              Current Shift Assignment
            </span>
            <span className="text-sm font-bold text-white block">
              {officer.currentShift}
            </span>
          </div>

          <div className="pt-2 border-t border-[#18233c] sm:border-t-0">
            <span className="text-slate-400 block mb-0.5">
              Assigned Tactical Post
            </span>
            <span className="text-sm font-bold text-cyan-400 block">
              {officer.assignedPost}
            </span>
          </div>
        </div>
      </div>

      {/* Verified Competencies Card */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5">
        <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-3">
          Verified Competencies
        </h4>

        <div className="flex flex-wrap gap-2">
          {officer.verifiedCompetencies.map((comp, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101b33] border border-[#1d2d4f] text-xs font-medium text-slate-200"
            >
              <Check className="w-3.5 h-3.5 text-cyan-400" />
              {comp}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfficerOverviewTab;

