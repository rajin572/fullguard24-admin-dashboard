import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield, Plus, X, Check, Eye, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import {
  recordOfficerCredentialSchema,
  RecordOfficerCredentialFormValues,
} from "@/schemas/commandCentre.schema";
import { IOfficerDetail } from "@/types";
// import { useRecordOfficerCredentialMutation } from "@/redux/features/commandCentre/commandCentreApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface OfficerQualificationsTabProps {
  officer: IOfficerDetail;
  onOpenTranscript: () => void;
}

const OfficerQualificationsTab: React.FC<OfficerQualificationsTabProps> = ({
  officer,
  onOpenTranscript,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);

  // const [recordCredentialMutation] = useRecordOfficerCredentialMutation();

  const form = useForm<RecordOfficerCredentialFormValues>({
    resolver: zodResolver(recordOfficerCredentialSchema),
    defaultValues: {
      qualificationName: "",
      certifyingInstitution: "",
      certificateNumber: "",
      expiryDate: "",
    },
  });

  const onSubmit = async (_values: RecordOfficerCredentialFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useRecordOfficerCredentialMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      recordCredentialMutation,
      {
        officerId: officer._id,
        body: _values,
      },
      { toastLoadingMessage: "Saving credential..." }
    );
    if (res?.success) {
      toast.success("Credential saved successfully");
      setShowAddForm(false);
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Professional credential recorded successfully");
    setShowAddForm(false);
    form.reset();
  };

  return (
    <div className="space-y-4">
      {/* Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-white">
              Regulatory Licensing & Professional Credentials
            </h4>
            <p className="text-xs text-slate-400">
              Private Security Regulation Authority (PSRA) certified
              credentials and operational combat qualifications
            </p>
          </div>
        </div>

        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold h-8 px-3 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{showAddForm ? "Close Form" : "Add Credential"}</span>
        </Button>
      </div>

      {/* Inline Form: RECORD NEW TRAINING CREDENTIAL */}
      {showAddForm && (
        <div className="bg-[#0b1426] border border-cyan-800/80 rounded-xl p-4 transition-all">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#18233c]">
            <h5 className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
              Record New Training Credential
            </h5>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <FormInput
                control={form.control}
                name="qualificationName"
                label="Qualification Name"
                placeholder="e.g. Tactical Combat Casualty Care, Crowd Control"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />

              <FormInput
                control={form.control}
                name="certifyingInstitution"
                label="Certifying Institution"
                placeholder="PSRA Training Academy"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <FormInput
                control={form.control}
                name="certificateNumber"
                label="Certificate Number"
                placeholder="e.g. CERT-2026-9021"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />

              <FormInput
                control={form.control}
                name="expiryDate"
                label="Expiry / Renewal Date"
                placeholder="12/31/2027"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#18233c]">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(false)}
                className="bg-[#131d35] border-[#223354] text-slate-300 hover:text-white text-xs h-8"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-medium h-8 px-4"
              >
                Save Credential
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* 3 Credential Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {officer.credentials.map((cred) => (
          <div
            key={cred._id}
            className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400">
                  {cred.title}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-800 text-emerald-400">
                  {cred.tag}
                </span>
              </div>

              <h5 className="text-sm font-bold text-white mb-3">
                {cred.primaryValue}
              </h5>

              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>{cred.detail1Label}:</span>
                  <span className="text-slate-200 font-medium">
                    {cred.detail1Value}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>{cred.detail2Label}:</span>
                  <span className="text-slate-200 font-medium">
                    {cred.detail2Value}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Verified Skill Badges & Tactical Accreditations */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase">
            Verified Skill Badges & Tactical Accreditations
          </h4>
          <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800 px-2 py-0.5 rounded">
            {officer.badges.length} BADGES EARNED
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {officer.badges.map((badge) => (
            <div
              key={badge._id}
              className="bg-[#101b33] border border-[#1d2d4f] rounded-lg p-3 flex items-start justify-between"
            >
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-cyan-950/80 border border-cyan-700/80 flex items-center justify-center text-cyan-400 mt-0.5 shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <div>
                  <h6 className="text-xs font-bold text-white">{badge.title}</h6>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {badge.level} • {badge.assessor}
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-1.5 py-0.5 rounded">
                {badge.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
        <span className="text-slate-400">
          First Aid CPR: <span className="text-emerald-400 font-medium">Certified</span> • Armed Response: <span className="text-cyan-400 font-medium">Authorized Firearm</span> • Driving Endorsement: <span className="text-emerald-400 font-medium">Commercial Valid</span>
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            onClick={onOpenTranscript}
            variant="outline"
            size="sm"
            className="bg-cyan-950/40 hover:bg-cyan-900/60 border-cyan-700 text-cyan-400 hover:text-cyan-300 text-xs h-8 px-3 rounded-lg flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Official Transcript</span>
          </Button>

          <Button
            onClick={() => toast.info("Downloading official credential PDF...")}
            size="sm"
            className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs h-8 px-3 rounded-lg flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OfficerQualificationsTab;
