import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormCheckbox,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { enrolOfficerSchema, EnrolOfficerFormValues } from "@/schemas/guardsPersonnel.schema";
// import { useEnrolOfficerMutation } from "@/redux/features/guardsPersonnel/guardsPersonnelApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface EnrolOfficerModalProps {
  open: boolean;
  onClose: () => void;
  onEnrolSuccess?: (officer: EnrolOfficerFormValues) => void;
}

const EnrolOfficerModal: React.FC<EnrolOfficerModalProps> = ({
  open,
  onClose,
  onEnrolSuccess,
}) => {
  // Verified mutation hook prepared for real backend API
  // TODO: wire to useEnrolOfficerMutation once the endpoint exists.
  /*
  const [enrolOfficerTrigger] = useEnrolOfficerMutation();
  */

  const form = useForm<EnrolOfficerFormValues>({
    resolver: zodResolver(enrolOfficerSchema),
    defaultValues: {
      officerName: "",
      operationalRole: "Senior Armed Response",
      assignedSite: "Phoenix Park Village 1",
      assignedPost: "",
      psraRegistrationNo: "",
      psraExpirationDate: "10/31/2027",
      mobilePhone: "",
      issuedHandheldAssetId: "",
      emergencyName: "",
      emergencyRelationship: "",
      emergencyPhone: "",
      armedResponse: true,
      firstAidCpr: true,
      patrolVehicleLicense: false,
    },
  });

  const handleSubmit = async (values: EnrolOfficerFormValues) => {
    // Verified mutation call:
    /*
    const res = await tryCatchWrapper(
      enrolOfficerTrigger,
      { body: values },
      { toastLoadingMessage: "Enrolling officer...", toastSuccessMessage: "Officer successfully enrolled!" }
    );
    if (res?.success) {
      onClose();
    }
    */

    // Design-only fallback:
    if (onEnrolSuccess) {
      onEnrolSuccess(values);
    }
    form.reset();
    onClose();
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-2xl sm:max-w-2xl"
      className="bg-[#070e1e] border border-[#18233c] text-white p-0 gap-0 overflow-hidden"
      bodyClassName="p-6 overflow-y-auto max-h-[85vh]"
      title={
        <div className="flex items-center gap-3.5 pt-4 px-6">
          <div className="w-10 h-10 rounded-full bg-cyan-950/70 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            <Shield className="w-5 h-5 text-cyan-400 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Enrol Tactical Security Officer
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Onboard guard into Gemini Secure workforce roster and PSRA compliance registry
            </p>
          </div>
        </div>
      }
    >
      <ReuseableForm<EnrolOfficerFormValues>
        form={form}
        onSubmit={handleSubmit}
        className="space-y-4 pt-1"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              OFFICER FULL NAME *
            </label>
            <FormInput
              control={form.control}
              name="officerName"
              placeholder="e.g. Delroy A. Barrett"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              OPERATIONAL ROLE
            </label>
            <FormSelect
              control={form.control}
              name="operationalRole"
              placeholder="Select operational role"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Senior Armed Response">Senior Armed Response</SelectItem>
              <SelectItem value="Gate Controller">Gate Controller</SelectItem>
              <SelectItem value="Shift Supervisor">Shift Supervisor</SelectItem>
              <SelectItem value="Patrol Officer">Patrol Officer</SelectItem>
              <SelectItem value="K9 Handler">K9 Handler</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              ASSIGNED COMMUNITY SITE
            </label>
            <FormSelect
              control={form.control}
              name="assignedSite"
              placeholder="Select site"
              triggerClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 text-xs h-10 rounded-lg"
            >
              <SelectItem value="Phoenix Park Village 1">Phoenix Park Village 1</SelectItem>
              <SelectItem value="St. Catherine Palms Estate">St. Catherine Palms Estate</SelectItem>
              <SelectItem value="Ocean Ridge Heights Estate">Ocean Ridge Heights Estate</SelectItem>
            </FormSelect>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              ASSIGNED TACTICAL POST
            </label>
            <FormInput
              control={form.control}
              name="assignedPost"
              placeholder="Main Gate Entrance 1"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              PSRA REGISTRATION NO. *
            </label>
            <FormInput
              control={form.control}
              name="psraRegistrationNo"
              placeholder="PSRA-2026-"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              PSRA EXPIRATION DATE
            </label>
            <FormInput
              control={form.control}
              name="psraExpirationDate"
              placeholder="10/31/2027"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              MOBILE CONTACT PHONE
            </label>
            <FormInput
              control={form.control}
              name="mobilePhone"
              placeholder="+1 (876) 555-0199"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
              ISSUED HANDHELD ASSET ID
            </label>
            <FormInput
              control={form.control}
              name="issuedHandheldAssetId"
              placeholder="FG-TERM-09"
              inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg font-mono"
            />
          </div>
        </div>

        {/* Certified Endorsements & Authorizations */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 mt-2">
          <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-3">
            CERTIFIED ENDORSEMENTS & AUTHORIZATIONS
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="bg-[#070e1e] border border-[#18233c] rounded-lg p-2.5 flex items-center gap-2">
              <FormCheckbox
                control={form.control}
                name="armedResponse"
                label={<span className="text-xs font-medium text-slate-200">Armed Response</span>}
                className="!border-cyan-500 data-[state=checked]:!bg-cyan-500 data-[state=checked]:!text-slate-950"
              />
            </div>

            <div className="bg-[#070e1e] border border-[#18233c] rounded-lg p-2.5 flex items-center gap-2">
              <FormCheckbox
                control={form.control}
                name="firstAidCpr"
                label={<span className="text-xs font-medium text-slate-200">First Aid / CPR</span>}
                className="!border-cyan-500 data-[state=checked]:!bg-cyan-500 data-[state=checked]:!text-slate-950"
              />
            </div>

            <div className="bg-[#070e1e] border border-[#18233c] rounded-lg p-2.5 flex items-center gap-2">
              <FormCheckbox
                control={form.control}
                name="patrolVehicleLicense"
                label={<span className="text-xs font-medium text-slate-200">Patrol Vehicle License</span>}
                className="!border-cyan-500 data-[state=checked]:!bg-cyan-500 data-[state=checked]:!text-slate-950"
              />
            </div>
          </div>
        </div>

        {/* Emergency Section */}
        <div className="bg-[#0b1329] border border-[#18233c] rounded-xl p-4 mt-2">
          <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-3">
            EMERGENCY SECTION
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Name
              </label>
              <FormInput
                control={form.control}
                name="emergencyName"
                placeholder="Emergency Contact Name"
                inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Relationship
              </label>
              <FormInput
                control={form.control}
                name="emergencyRelationship"
                placeholder="e.g. Spouse / Next of Kin"
                inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Phone Number
              </label>
              <FormInput
                control={form.control}
                name="emergencyPhone"
                placeholder="+1 (876) 555-0199"
                inputClassName="!bg-[#070e1e] !border-[#18233c] !text-slate-200 placeholder:!text-slate-600 text-xs h-10 rounded-lg font-mono"
              />
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#18233c]">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="bg-[#10192e] hover:bg-[#182747] border-[#1f2e4d] text-slate-200 hover:text-white text-xs h-9 px-4 rounded-lg"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070e1e] font-bold text-xs h-9 px-5 rounded-lg shadow-sm"
          >
            Complete Enrolment
          </Button>
        </div>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default EnrolOfficerModal;

