import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { FlaskConical, Plus, Check, ArrowDownToLine, CircleDot } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormDatePicker } from "@/Components/ui/CustomUi/ReuseForm/Form";
import {
  recordOfficerCredentialSchema,
  RecordOfficerCredentialFormValues,
} from "@/schemas/sitesFleet.schema";
import { ISiteOfficerDetail } from "@/types";
import { SfInlineFormShell, SfSectionBanner } from "../shared/SitesFleetShared";
import {
  SF_BADGE_EMERALD_OUTLINE,
  SF_BTN_CYAN_OUTLINE,
  SF_BTN_SECONDARY,
  SF_COMPACT_INPUT,
  SF_COMPACT_LABEL,
  SF_PANEL,
  SF_TEXT_CYAN,
  SF_TEXT_EMERALD,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";
// import { useCreateOfficerCredentialMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface OfficerQualificationsTabProps {
  officer: ISiteOfficerDetail;
  onOpenTranscript: () => void;
}

const DEFAULT_VALUES: RecordOfficerCredentialFormValues = {
  qualificationName: "",
  certifyingInstitution: "PSRA Training Academy",
  certificateNumber: "",
  expiryDate: new Date(2027, 11, 31),
};

const OfficerQualificationsTab: React.FC<OfficerQualificationsTabProps> = ({
  officer,
  onOpenTranscript,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);

  // const [createCredentialMutation] = useCreateOfficerCredentialMutation();

  const form = useForm<RecordOfficerCredentialFormValues>({
    resolver: zodResolver(recordOfficerCredentialSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const closeForm = () => {
    setShowAddForm(false);
    form.reset(DEFAULT_VALUES);
  };

  const onSubmit = async (values: RecordOfficerCredentialFormValues) => {
    const body = { ...values, expiryDate: format(values.expiryDate, "yyyy-MM-dd") };

    // TODO: wire to useCreateOfficerCredentialMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      createCredentialMutation,
      { officerId: officer._id, body },
      {
        toastLoadingMessage: "Saving credential...",
        toastSuccessMessage: "Credential added to officer record",
      }
    );
    if (res?.success) closeForm();
    */

    // Design-only fallback:
    toast.success(`"${body.qualificationName}" added to ${officer.name}'s record`);
    closeForm();
  };

  const handleDownloadPdf = () => {
    // TODO: replace with the officer credential dossier PDF endpoint once available.
    toast.success(`${officer.name} credential dossier download started`);
  };

  return (
    <div className="space-y-4">
      <SfSectionBanner
        icon={<FlaskConical className="w-3.5 h-3.5 text-white" />}
        title="Regulatory Licensing & Professional Credentials"
        description={
          <>
            Private Security Regulation Authority (PSRA) certified
            <br className="hidden sm:block" /> credentials and operational combat qualifications
          </>
        }
        actions={
          <Button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Credential
          </Button>
        }
      />

      {showAddForm && (
        <SfInlineFormShell
          title="Record New Training Credential"
          onClose={closeForm}
          className="px-3 pt-3.5 pb-3 rounded-xl"
          headerClassName="border-b-0 pb-0 mb-3 [&_h4]:text-[13px]"
        >
          <ReuseableForm form={form} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5 items-start">
              <FormInput
                control={form.control}
                name="qualificationName"
                className="gap-1.5"
                label={<span className={SF_COMPACT_LABEL}>Qualification Name</span>}
                placeholder="e.g. Tactical Combat Casualty Care, Crowd Control"
                inputClassName={SF_COMPACT_INPUT}
              />
              <FormInput
                control={form.control}
                name="certifyingInstitution"
                className="gap-1.5"
                label={<span className={SF_COMPACT_LABEL}>Certifying Institution</span>}
                placeholder="PSRA Training Academy"
                inputClassName={SF_COMPACT_INPUT}
              />
              <FormInput
                control={form.control}
                name="certificateNumber"
                className="gap-1.5"
                label={<span className={SF_COMPACT_LABEL}>Certificate Number</span>}
                placeholder="e.g. CERT-2026-9021"
                inputClassName={SF_COMPACT_INPUT}
              />
              <FormDatePicker
                control={form.control}
                name="expiryDate"
                className="gap-1.5"
                label={<span className={SF_COMPACT_LABEL}>Expiry / Renewal Date</span>}
                placeholder="MM/DD/YYYY"
                formatString="MM/dd/yyyy"
                showIcon={false}
                triggerClassName="h-[34px] px-3 rounded-md bg-[#05091b] border-[#2b3b54] text-sm text-slate-200 shadow-none focus:border-[#08a4cb]"
              />
            </div>

            <div className="flex justify-end gap-2 mt-2.5">
              <Button type="button" onClick={closeForm} className={SF_BTN_SECONDARY}>
                Cancel
              </Button>
              <Button type="submit" className={SF_BTN_CYAN_OUTLINE}>
                Save Credential
              </Button>
            </div>
          </ReuseableForm>
        </SfInlineFormShell>
      )}

      {/* Credential status cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {officer.credentials.map((cred) => (
          <div key={cred._id} className={cn(SF_PANEL, "px-3 pt-3 pb-3.5")}>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[10px] text-slate-300 uppercase mt-1">{cred.title}</span>
              <span className={SF_BADGE_EMERALD_OUTLINE}>{cred.tag}</span>
            </div>
            <h5 className="text-[15px] font-semibold text-white mt-2">{cred.primaryValue}</h5>
            <div className="mt-3.5 space-y-0.5">
              {cred.details.map((d) => (
                <p key={d.label} className="text-[11px] text-slate-300">
                  {d.label}:{" "}
                  <span className={d.highlight ? SF_TEXT_EMERALD : "font-semibold text-white"}>{d.value}</span>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Verified skill badges */}
      <div className={cn(SF_PANEL, "px-3 py-3.5")}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <h4 className="text-sm font-medium text-white uppercase tracking-wide">
            Verified Skill Badges &amp; Tactical Accreditations
          </h4>
          <span className={cn("text-[9px] font-bold uppercase shrink-0", SF_TEXT_CYAN)}>
            {officer.badges.length} Badges Earned
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {officer.badges.map((badge) => (
            <div
              key={badge._id}
              className="bg-[#142036] border border-[#25354d] rounded-lg px-2.5 py-2.5 flex items-start gap-3"
            >
              <span className="w-5 h-5 mt-1 rounded bg-[#07394a] flex items-center justify-center shrink-0">
                <Check className={cn("w-3 h-3", SF_TEXT_CYAN)} strokeWidth={3} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-[15px] font-semibold text-white">{badge.title}</h5>
                  <span className={cn("text-[9px] font-medium uppercase", SF_TEXT_EMERALD)}>{badge.status}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  Level: {badge.level} • Assessor: {badge.assessor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transcript actions */}
      <div className={cn(SF_PANEL, "px-3 py-3.5")}>
        <p className="text-[9px] text-slate-300">
          {officer.endorsements.map((e, idx) => (
            <React.Fragment key={e.label}>
              {idx > 0 && " • "}
              {e.label}: <span className={cn("font-semibold", SF_TEXT_EMERALD)}>{e.value}</span>
            </React.Fragment>
          ))}
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-3">
          <Button type="button" onClick={onOpenTranscript} className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}>
            <CircleDot className="w-3 h-3" strokeWidth={3} />
            View Official Transcript
          </Button>
          <Button type="button" onClick={handleDownloadPdf} className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}>
            <ArrowDownToLine className="w-3 h-3" />
            Download PDF
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OfficerQualificationsTab;
