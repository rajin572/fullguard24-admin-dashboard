import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X, Award, Check, Eye, Download } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { addCredentialSchema, AddCredentialFormValues } from "@/schemas/guardsPersonnel.schema";
import { IGuardOfficer } from "@/types";
// import { useAddTrainingCredentialMutation } from "@/redux/features/guardsPersonnel/guardsPersonnelApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface OfficerQualificationsTabProps {
  officer: IGuardOfficer;
  onOpenTranscript: () => void;
}

const OfficerQualificationsTab: React.FC<OfficerQualificationsTabProps> = ({
  officer,
  onOpenTranscript,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);

  // Verified mutation hook prepared for real API
  // TODO: wire to useAddTrainingCredentialMutation once the endpoint exists.
  /*
  const [addCredentialTrigger] = useAddTrainingCredentialMutation();
  */

  const form = useForm<AddCredentialFormValues>({
    resolver: zodResolver(addCredentialSchema),
    defaultValues: {
      qualificationName: "",
      certifyingInstitution: "",
      certificateNumber: "",
      expiryRenewalDate: "",
    },
  });

  const handleAddCredential = async (_values: AddCredentialFormValues) => {
    /*
    await tryCatchWrapper(
      addCredentialTrigger,
      { body: { officerId: officer._id, ..._values } },
      { toastLoadingMessage: "Saving credential...", toastSuccessMessage: "Credential saved!" }
    );
    */
    form.reset();
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
            <Award className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white tracking-tight">
              Regulatory Licensing & Professional Credentials
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Private Security Regulation Authority (PSRA) certified credentials and operational combat qualifications
            </p>
          </div>
        </div>

        <Button
          onClick={() => setShowAddForm(true)}
          className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg flex items-center gap-1 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          Add Credential
        </Button>
      </div>

      {/* Record New Training Credential Inline Form */}
      {showAddForm && (
        <div className="bg-[#070e1e] border-2 border-cyan-500/40 rounded-xl p-4 shadow-lg animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#18233c]">
            <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              RECORD NEW TRAINING CREDENTIAL
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white p-1 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ReuseableForm<AddCredentialFormValues>
            form={form}
            onSubmit={handleAddCredential}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Qualification Name
                </label>
                <FormInput
                  control={form.control}
                  name="qualificationName"
                  placeholder="e.g. Tactical Combat Casualty Care, Crowd Control"
                  inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Certifying Institution
                </label>
                <FormInput
                  control={form.control}
                  name="certifyingInstitution"
                  placeholder="PSRA Training Academy"
                  inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Certificate Number
                </label>
                <FormInput
                  control={form.control}
                  name="certificateNumber"
                  placeholder="e.g. CERT-2026-9021"
                  inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Expiry / Renewal Date
                </label>
                <FormInput
                  control={form.control}
                  name="expiryRenewalDate"
                  placeholder="12/31/2027"
                  inputClassName="!bg-[#0b1329] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-9 rounded-lg"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(false)}
                className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-3 rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-4 rounded-lg shadow-sm"
              >
                Save Credential
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* 3 Credential Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {officer.credentials.map((cred) => (
          <div
            key={cred.id}
            className="bg-[#0b1329] border border-[#18233c] rounded-xl p-3.5 space-y-2 relative"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">
                {cred.title}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800">
                {cred.statusTag}
              </span>
            </div>

            <div className="text-sm font-bold text-white font-mono">
              {cred.codeOrInstitution}
            </div>

            <div className="text-[11px] text-slate-400">
              {cred.expiryDate}
            </div>

            <div className="text-[11px] font-medium text-cyan-400">
              {cred.subDetail}
            </div>
          </div>
        ))}
      </div>

      {/* Verified Skill Badges & Tactical Accreditations */}
      <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            VERIFIED SKILL BADGES & TACTICAL ACCREDITATIONS
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800 font-mono">
            {officer.skillBadges.length} BADGES EARNED
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {officer.skillBadges.map((badge) => (
            <div
              key={badge.id}
              className="bg-[#070e1e] border border-[#18233c] rounded-lg p-3 flex items-start justify-between gap-2.5"
            >
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white tracking-tight">
                    {badge.name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {badge.level} • {badge.assessor}
                  </div>
                </div>
              </div>

              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800 shrink-0">
                ACTIVE
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Summary Bar & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="text-[11px] text-slate-300 flex items-center flex-wrap gap-x-2 gap-y-1">
          <span>First Aid CPR: <strong className="text-emerald-400 font-semibold">Certified</strong></span>
          <span className="text-slate-600">•</span>
          <span>Armed Response: <strong className="text-cyan-400 font-semibold">Authorized Firearm</strong></span>
          <span className="text-slate-600">•</span>
          <span>Driving Endorsement: <strong className="text-emerald-400 font-semibold">Commercial Valid</strong></span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            size="sm"
            onClick={onOpenTranscript}
            className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-8 px-3 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
            View Official Transcript
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-8 px-3 rounded-lg flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OfficerQualificationsTab;

