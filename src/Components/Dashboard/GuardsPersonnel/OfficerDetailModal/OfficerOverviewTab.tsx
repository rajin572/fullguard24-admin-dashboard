import React from "react";
import { Check } from "lucide-react";
import { IGuard } from "@/types";
import { formatDate, parseApiDate } from "@/utils/dateFormet";
import { licenceStatus } from "../officerFormMapper";
import { cn } from "@/lib/utils";

interface OfficerOverviewTabProps {
  guard: IGuard;
}

const OfficerOverviewTab: React.FC<OfficerOverviewTabProps> = ({ guard }) => {
  const isExpired = licenceStatus(guard.psra_expires_at) === "expired";
  const endorsements = guard.endorsements ?? [];

  // Shift and tactical post wait for the guard details API to return them.
  const details = [
    {
      label: "PSRA Registration Number",
      value: guard.psra_number,
      note: guard.psra_expires_at &&
        `${isExpired ? "Expired on" : "Active until"} ${formatDate(parseApiDate(guard.psra_expires_at))}`,
      noteClassName: isExpired && "text-[#ff5871]",
    },
    { label: "Police Record Clearance", value: guard.police_clearance },
    { label: "Current Shift Assignment", value: null },
    { label: "Assigned Tactical Post", value: null },
    { label: "Email Address", value: guard.user?.email },
    { label: "Emergency Contact", value: guard.emergency_contact },
    { label: "Base Salary", value: guard.base_salary && Number(guard.base_salary).toLocaleString("en-US") },
    { label: "Face Verification Photo", value: guard.face_verification_image ? "On file" : null },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {details.map(({ label, value, note, noteClassName }) => (
          <div key={label} className="min-w-0">
            <div className="text-[11px] text-slate-400 font-medium">{label}</div>
            <div className="text-sm font-bold text-white mt-0.5 break-words">{value || "—"}</div>
            {note && <div className={cn("text-[11px] text-emerald-400 font-medium mt-0.5", noteClassName)}>{note}</div>}
          </div>
        ))}
      </div>

      <div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">Verified Competencies</div>
        <div className="flex flex-wrap items-center gap-2">
          {endorsements.map((endorsement) => (
            <div
              key={endorsement}
              className="bg-[#0b1b36] border border-[#1b315b] text-cyan-300 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium"
            >
              <Check className="w-3.5 h-3.5 text-cyan-400" />
              <span>{endorsement}</span>
            </div>
          ))}
          {!endorsements.length && <p className="text-xs text-slate-400">No competencies recorded.</p>}
        </div>
      </div>
    </div>
  );
};

export default OfficerOverviewTab;
