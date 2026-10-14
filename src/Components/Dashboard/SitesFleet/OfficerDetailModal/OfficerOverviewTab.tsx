import { Check } from "lucide-react";
import { ISiteOfficerDetail } from "@/types";

interface OfficerOverviewTabProps {
  officer: ISiteOfficerDetail;
}

const OfficerOverviewTab: React.FC<OfficerOverviewTabProps> = ({ officer }) => {
  return (
    <div className="space-y-4">
      {/* Overview Card */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block mb-1">PSRA Registration Number</span>
            <span className="text-sm font-bold text-white block">
              {officer.psraNumber}
            </span>
            <span className="text-[11px] text-emerald-400 font-medium">
              {officer.psraActiveUntil}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-1">Police Record Clearance</span>
            <span className="text-sm font-bold text-white block">
              {officer.policeRecordClearance}
            </span>
            <span className="text-[11px] text-emerald-400 font-medium">
              {officer.policeRecordValidUntil}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-1">Current Shift Assignment</span>
            <span className="text-sm font-bold text-white block">
              {officer.shiftAssignment}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-1">Assigned Tactical Post</span>
            <span className="text-sm font-bold text-cyan-400 block">
              {officer.tacticalPost}
            </span>
          </div>
        </div>
      </div>

      {/* Verified Competencies */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5">
        <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-3">
          Verified Competencies
        </h4>

        <div className="flex flex-wrap gap-2">
          {officer.verifiedCompetencies.map((comp, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#101b33] border border-[#1e2f52] text-slate-200"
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
