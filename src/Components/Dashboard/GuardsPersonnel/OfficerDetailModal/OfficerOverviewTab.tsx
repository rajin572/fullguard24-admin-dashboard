import React from "react";
import { Check } from "lucide-react";
import { IGuardOfficer } from "@/types";

interface OfficerOverviewTabProps {
  officer: IGuardOfficer;
}

const OfficerOverviewTab: React.FC<OfficerOverviewTabProps> = ({ officer }) => {
  return (
    <div className="space-y-5">
      {/* 4-Item Grid */}
      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <div className="text-[11px] text-slate-400 font-medium">PSRA Registration Number</div>
          <div className="text-sm font-bold text-white font-mono mt-0.5">
            {officer.psraLicence}
          </div>
          <div className="text-[11px] text-emerald-400 font-medium mt-0.5">
            Active until {officer.psraValidUntil}
          </div>
        </div>

        <div>
          <div className="text-[11px] text-slate-400 font-medium">Police Record Clearance</div>
          <div className="text-sm font-bold text-white mt-0.5">
            {officer.policeRecord}
          </div>
          <div className="text-[11px] text-emerald-400 font-medium mt-0.5">
            Valid until {officer.policeRecordValidUntil}
          </div>
        </div>

        <div>
          <div className="text-[11px] text-slate-400 font-medium">Current Shift Assignment</div>
          <div className="text-sm font-bold text-white mt-0.5">
            {officer.shift}
          </div>
        </div>

        <div>
          <div className="text-[11px] text-slate-400 font-medium">Assigned Tactical Post</div>
          <div className="text-sm font-bold text-cyan-400 mt-0.5">
            {officer.post}
          </div>
        </div>
      </div>

      {/* Verified Competencies */}
      <div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
          VERIFIED COMPETENCIES
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {officer.competencies.map((comp, idx) => (
            <div
              key={idx}
              className="bg-[#0b1b36] border border-[#1b315b] text-cyan-300 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium"
            >
              <Check className="w-3.5 h-3.5 text-cyan-400" />
              <span>{comp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfficerOverviewTab;

