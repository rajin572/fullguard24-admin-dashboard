import React from "react";
import { Award, Check, Eye, Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { IGuard } from "@/types";
import { formatDate, parseApiDate } from "@/utils/dateFormet";
import { SF_BADGE_AMBER, SF_BADGE_CYAN, SF_BADGE_EMERALD, SF_BADGE_RED } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { licenceStatus } from "../officerFormMapper";

interface OfficerQualificationsTabProps {
  guard: IGuard;
}

const PENDING_API = "Available once the qualifications API is ready";

const OfficerQualificationsTab: React.FC<OfficerQualificationsTabProps> = ({ guard }) => {
  const status = licenceStatus(guard.psra_expires_at);
  const endorsements = guard.endorsements ?? [];

  const credentials = [
    {
      title: "PSRA Licence",
      value: guard.psra_number,
      detail: guard.psra_expires_at ? `Expires: ${formatDate(parseApiDate(guard.psra_expires_at))}` : "No expiry date",
      badge: !guard.psra_number
        ? { label: "Missing", className: SF_BADGE_AMBER }
        : status === "expired"
          ? { label: "Expired", className: SF_BADGE_RED }
          : { label: "On file", className: SF_BADGE_EMERALD },
    },
    {
      title: "Police Record",
      value: guard.police_clearance,
      detail: guard.police_clearance ? "Recorded at enrolment" : "No clearance recorded",
      badge: guard.police_clearance
        ? { label: "On file", className: SF_BADGE_EMERALD }
        : { label: "Missing", className: SF_BADGE_AMBER },
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-950/70 border border-cyan-800 flex items-center justify-center shrink-0 mt-0.5">
            <Award className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white tracking-tight">
              Regulatory Licensing &amp; Professional Credentials
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Private Security Regulation Authority (PSRA) certified credentials and operational combat qualifications
            </p>
          </div>
        </div>
        <Button
          type="button"
          disabled
          title={PENDING_API}
          className="bg-[#00b4d8] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg gap-1 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          Add Credential
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {credentials.map((credential) => (
          <div key={credential.title} className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">
                {credential.title}
              </span>
              <span className={credential.badge.className}>{credential.badge.label}</span>
            </div>
            <div className="text-sm font-bold text-white font-mono">{credential.value ?? "—"}</div>
            <div className="text-[11px] text-slate-400">{credential.detail}</div>
          </div>
        ))}
      </div>

      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Verified Skill Badges &amp; Tactical Accreditations
          </div>
          <span className={SF_BADGE_CYAN}>{endorsements.length} earned</span>
        </div>
        {endorsements.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {endorsements.map((endorsement) => (
              <div
                key={endorsement}
                className="bg-[#070e1e] border border-[#18233c] rounded-lg p-3 flex items-center gap-2.5 text-xs font-bold text-white"
              >
                <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                {endorsement}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400">No endorsements recorded.</p>
        )}
      </div>

      <div className="flex justify-end pt-2">
        <Button
          type="button"
          disabled
          title={PENDING_API}
          className="bg-[#00b4d8] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg gap-1.5"
        >
          <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
          View Official Transcript
        </Button>
      </div>
    </div>
  );
};

export default OfficerQualificationsTab;
