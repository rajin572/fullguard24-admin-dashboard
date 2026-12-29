import React, { useState } from "react";
import { Award, Check, Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IGuard, IGuardQualification } from "@/types";
import {
  useDeleteGuardQualificationMutation,
  useGetGuardQualificationsQuery,
} from "@/redux/features/guard/guardApi";
import { formatDate, parseApiDate } from "@/utils/dateFormet";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { SF_BADGE_AMBER, SF_BADGE_CYAN, SF_BADGE_EMERALD, SF_BADGE_RED } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import CredentialForm from "../CredentialForm";
import { licenceStatus } from "../officerFormMapper";

interface OfficerQualificationsTabProps {
  guard: IGuard;
}

const expiryText = (expiresAt: string | null) =>
  expiresAt ? `Expires: ${formatDate(parseApiDate(expiresAt))}` : "No expiry date";

const OfficerQualificationsTab: React.FC<OfficerQualificationsTabProps> = ({ guard }) => {
  const status = licenceStatus(guard.psra_expires_at);
  const endorsements = guard.endorsements ?? [];
  /** "new" = add form, a number = that credential is being edited. */
  const [editing, setEditing] = useState<"new" | number | null>(null);
  const [toDelete, setToDelete] = useState<IGuardQualification | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { currentData, isError } = useGetGuardQualificationsQuery(
    { guard_id: guard.id },
    { refetchOnMountOrArgChange: true }
  );
  const [deleteQualification] = useDeleteGuardQualificationMutation();
  const qualifications = currentData?.data ?? [];

  const handleDelete = async (qualification: IGuardQualification) => {
    setIsDeleting(true);
    const res = await tryCatchWrapper(
      deleteQualification,
      { params: { id: qualification.id } },
      { toastLoadingMessage: "Deleting credential..." }
    );
    setIsDeleting(false);
    if (!res?.success) return;
    if (editing === qualification.id) setEditing(null);
    setToDelete(null);
  };

  const credentials = [
    {
      title: "PSRA Licence",
      value: guard.psra_number,
      detail: expiryText(guard.psra_expires_at),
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
          onClick={() => setEditing((prev) => (prev === "new" ? null : "new"))}
          className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg gap-1 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          Add Credential
        </Button>
      </div>

      {editing === "new" && <CredentialForm guardId={guard.id} onClose={() => setEditing(null)} />}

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
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Training Credentials</div>
          {currentData && <span className={SF_BADGE_CYAN}>{qualifications.length} recorded</span>}
        </div>
        {!currentData && !isError ? (
          <div className="py-6 flex justify-center">
            <SpinLoader />
          </div>
        ) : !qualifications.length ? (
          <p className="text-xs text-slate-400">
            {isError && !currentData
              ? "Could not load the training credentials. Please try again later."
              : "No training credentials recorded."}
          </p>
        ) : (
          <div className="space-y-2.5">
            {qualifications.map((qualification) =>
              editing === qualification.id ? (
                <CredentialForm
                  key={qualification.id}
                  guardId={guard.id}
                  qualificationId={qualification.id}
                  onClose={() => setEditing(null)}
                />
              ) : (
                <div
                  key={qualification.id}
                  className="bg-[#070e1e] border border-[#18233c] rounded-lg p-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-white">
                      <span className="break-words min-w-0">{qualification.qualification_name}</span>
                      {licenceStatus(qualification.expires_at) === "expired" && (
                        <span className={SF_BADGE_RED}>Expired</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 break-words">
                      {[
                        qualification.certifying_institution,
                        qualification.certificate_number && `No. ${qualification.certificate_number}`,
                        expiryText(qualification.expires_at),
                      ]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditing(qualification.id)}
                      aria-label={`Edit ${qualification.qualification_name}`}
                      className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/5"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setToDelete(qualification)}
                      aria-label={`Delete ${qualification.qualification_name}`}
                      className="p-1 rounded text-slate-400 hover:text-[#ff5871] hover:bg-white/5"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        )}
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
          title="Available once the transcript API is ready"
          className="bg-[#00b4d8] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg gap-1.5"
        >
          <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
          View Official Transcript
        </Button>
      </div>

      <ConfirmModal<IGuardQualification>
        open={!!toDelete}
        onCancel={() => setToDelete(null)}
        currentRecord={toDelete}
        onConfirm={handleDelete}
        title="Delete Credential"
        description={`Delete "${toDelete?.qualification_name ?? ""}"? This cannot be undone.`}
        confirmText="Delete"
        variant="danger"
        iconPreset="delete"
        loading={isDeleting}
      />
    </div>
  );
};

export default OfficerQualificationsTab;
