import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Plus, X, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  FormCheckbox,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  addStandingOrderAmendmentSchema,
  AddStandingOrderAmendmentFormValues,
} from "@/schemas/commandCentre.schema";
import { IGuardDigitalSignature, ISiteDetails } from "@/types";
// import { useAddStandingOrderAmendmentMutation } from "@/redux/features/commandCentre/commandCentreApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteStandingOrdersTabProps {
  site: ISiteDetails;
}

const SiteStandingOrdersTab: React.FC<SiteStandingOrdersTabProps> = ({ site }) => {
  const [showAddForm, setShowAddForm] = useState(false);

  // const [addAmendmentMutation] = useAddStandingOrderAmendmentMutation();

  const form = useForm<AddStandingOrderAmendmentFormValues>({
    resolver: zodResolver(addStandingOrderAmendmentSchema),
    defaultValues: {
      directiveToAmend: "1. Precision Presence & Geo-fence Protocols",
      newVersion: "v4.3",
      legalReviewer: "Capt. Horatio Vance",
      amendmentTitle: "",
      amendedInstructions: "",
      requireAcknowledgement: true,
    },
  });

  const onSubmit = async (_values: AddStandingOrderAmendmentFormValues) => {
    // Verified integration call prepared for real API
    // TODO: wire to useAddStandingOrderAmendmentMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      addAmendmentMutation,
      {
        siteId: site._id,
        body: _values,
      },
      { toastLoadingMessage: "Publishing standing order amendment..." }
    );
    if (res?.success) {
      toast.success("Amendment published to all guard terminals");
      setShowAddForm(false);
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Standing order amendment published to guard fleet");
    setShowAddForm(false);
    form.reset();
  };

  const columns: Column<IGuardDigitalSignature>[] = [
    {
      header: "GUARD NAME",
      accessorKey: "guardName",
      render: (val) => (
        <span className="text-xs font-semibold text-white">{val}</span>
      ),
    },
    {
      header: "POST LOCATION",
      accessorKey: "postLocation",
      render: (val) => <span className="text-xs text-slate-300">{val}</span>,
    },
    {
      header: "VERSION SIGNED",
      accessorKey: "versionSigned",
      render: (val) => (
        <span className="text-xs font-mono text-cyan-400">{val}</span>
      ),
    },
    {
      header: "TIMESTAMP",
      accessorKey: "timestamp",
      render: (val) => <span className="text-xs text-slate-400">{val}</span>,
    },
    {
      header: "VERIFICATION",
      accessorKey: "verificationMethod",
      render: (val) => (
        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-800 text-emerald-400">
          {val}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <FileText className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white">
                Post Standing Orders & SOP Directives
              </h4>
              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/70 border border-cyan-800 px-1.5 py-0.5 rounded">
                {site.standingOrders.version}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Legally binding post orders for {site.name}. All on-duty officers
              must digitally sign and comply.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold h-8 px-3 rounded-lg flex items-center gap-1.5"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showAddForm ? "Close Form" : "Add Amendment"}</span>
          </Button>

          <Button
            onClick={() => toast.info("Downloading SOP Directive PDF...")}
            variant="outline"
            className="bg-[#131d35] hover:bg-[#1a2849] border-[#223354] text-slate-300 hover:text-white text-xs h-8 px-3 rounded-lg flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download SOP PDF</span>
          </Button>
        </div>
      </div>

      {/* Inline Form: ADD STANDING ORDER AMENDMENT */}
      {showAddForm && (
        <div className="bg-[#0b1426] border border-cyan-800/80 rounded-xl p-4 transition-all">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#18233c]">
            <h5 className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
              Add Standing Order Amendment
            </h5>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <FormSelect
                control={form.control}
                name="directiveToAmend"
                label="Directive to Amend"
                triggerClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 text-xs h-10 py-2"
              >
                <SelectItem value="1. Precision Presence & Geo-fence Protocols">
                  1. Precision Presence & Geo-fence Protocols
                </SelectItem>
                <SelectItem value="2. Gatehouse Access Control & Visitor Verification">
                  2. Gatehouse Access Control
                </SelectItem>
                <SelectItem value="3. Night Watch Vigilance & Anti-Sleep Directives">
                  3. Night Watch Vigilance
                </SelectItem>
                <SelectItem value="4. Lethal Force & Firearm Regulations">
                  4. Lethal Force & Firearm Regulations
                </SelectItem>
              </FormSelect>

              <FormInput
                control={form.control}
                name="newVersion"
                label="New Version"
                placeholder="v4.3"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />

              <FormInput
                control={form.control}
                name="legalReviewer"
                label="Legal / Command Reviewer"
                placeholder="Capt. Horatio Vance"
                inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
              />
            </div>

            <FormInput
              control={form.control}
              name="amendmentTitle"
              label="Amendment Title"
              placeholder="e.g. Revised commercial vehicle verification procedure"
              inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs h-10"
            />

            <FormTextarea
              control={form.control}
              name="amendedInstructions"
              label="Amended Operational Instructions"
              placeholder="Enter the revised legally binding post instructions and rules of engagement..."
              rows={3}
              inputClassName="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500 text-xs min-h-[80px]"
            />

            <div className="flex items-center gap-2 pt-1">
              <FormCheckbox
                control={form.control}
                name="requireAcknowledgement"
                label="Require digital acknowledgement from all on-duty officers"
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
                Publish Amendment
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* 3 Compliance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-bold text-white">PSRA Act Compliant</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {site.standingOrders.psraCompliantNote}
          </p>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-bold text-white">
              Sign-Off Rate: {site.standingOrders.signOffRate}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            {site.standingOrders.signOffCount}
          </p>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-bold text-white">Command Approver</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {site.standingOrders.commandApprover}
          </p>
        </div>
      </div>

      {/* Directives Cards */}
      <div className="space-y-3">
        {site.standingOrders.directives.map((dir) => (
          <div
            key={dir._id}
            className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <h5 className="text-xs font-bold text-white">{dir.title}</h5>
              </div>
              {dir.isDigitallyEnforced && (
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Digitally Enforced
                </span>
              )}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pl-4">
              {dir.content}
            </p>
          </div>
        ))}
      </div>

      {/* Audit Log Table */}
      <div className="space-y-2 pt-2">
        <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase">
          Guard Terminal Digital Signature Audit Log ({site.name})
        </h4>

        <div className="border border-[#18233c] rounded-xl overflow-hidden bg-[#0b1426]">
          <ReusableTable
            data={site.standingOrders.signatures}
            columns={columns}
            containerClassName="border-none"
            tableClassName="text-xs"
            headerClassName="bg-[#0e172a] text-slate-400 font-semibold"
            rowClassName="border-b border-[#18233c] hover:bg-[#101b33] transition-colors"
          />
        </div>
      </div>
    </div>
  );
};

export default SiteStandingOrdersTab;
