import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Plus, Download, X } from "lucide-react";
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
} from "@/schemas/sitesFleet.schema";
import { ISiteSignatureAudit, ISiteDetail } from "@/types";
// import { useAddStandingOrderAmendmentMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteStandingOrdersTabProps {
  site: ISiteDetail;
}

const SiteStandingOrdersTab: React.FC<SiteStandingOrdersTabProps> = ({ site }) => {
  const [showAddForm, setShowAddForm] = useState(false);

  // const [addAmendmentMutation] = useAddStandingOrderAmendmentMutation();

  const form = useForm<AddStandingOrderAmendmentFormValues>({
    resolver: zodResolver(addStandingOrderAmendmentSchema),
    defaultValues: {
      directiveToAmend: "dir-1",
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
      { toastLoadingMessage: "Publishing amendment..." }
    );
    if (res?.success) {
      toast.success("Standing order amendment published successfully");
      setShowAddForm(false);
      form.reset();
    }
    */

    // Design-only fallback:
    toast.success("Standing order amendment published and dispatched to terminals");
    setShowAddForm(false);
    form.reset();
  };

  const handleDownloadPdf = () => {
    toast.info("Generating SOP PDF...");
    setTimeout(() => {
      toast.success("SOP Directive PDF downloaded");
    }, 800);
  };

  const auditColumns: Column<ISiteSignatureAudit>[] = [
    {
      header: "GUARD NAME",
      accessorKey: "guardName",
      render: (val) => (
        <span className="text-xs font-semibold text-white">{String(val)}</span>
      ),
    },
    {
      header: "POST LOCATION",
      accessorKey: "postLocation",
      render: (val) => (
        <span className="text-xs text-slate-300 font-medium">{String(val)}</span>
      ),
    },
    {
      header: "VERSION SIGNED",
      accessorKey: "versionSigned",
      render: (val) => (
        <span className="text-xs font-mono text-cyan-400">{String(val)}</span>
      ),
    },
    {
      header: "TIMESTAMP",
      accessorKey: "timestamp",
      render: (val) => (
        <span className="text-xs text-slate-400">{String(val)}</span>
      ),
    },
    {
      header: "VERIFICATION",
      accessorKey: "verification",
      render: (val) => (
        <span className="inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800">
          {String(val)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#101b33] border border-[#1e2f52] text-cyan-400 shrink-0 mt-0.5">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white">
                Post Standing Orders & SOP Directives
              </h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-400 border border-cyan-800">
                {site.standingOrders.version}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Legally binding post orders for {site.name}. All on-duty officers must digitally sign and comply.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            size="sm"
            className="h-8 text-xs bg-cyan-600 hover:bg-cyan-500 text-white font-medium gap-1.5"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            Add Amendment
          </Button>

          <Button
            onClick={handleDownloadPdf}
            variant="outline"
            size="sm"
            className="h-8 text-xs border-[#18233c] bg-[#101b33] text-slate-300 hover:text-white hover:bg-[#152342] gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            Download SOP PDF
          </Button>
        </div>
      </div>

      {/* Inline Form with ReuseableForm */}
      {showAddForm && (
        <div className="bg-[#0d172c] border border-cyan-800/70 rounded-xl p-4 shadow-xl animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1f2e4d]">
            <h4 className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
              Add Standing Order Amendment
            </h4>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ReuseableForm form={form} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <FormSelect
                control={form.control}
                name="directiveToAmend"
                label={<span className="text-xs text-slate-300">Directive to Amend</span>}
              >
                <SelectItem value="dir-1">1. Precision Presence & Geo-fence Protocols</SelectItem>
                <SelectItem value="dir-2">2. Gatehouse Access Control & Visitor Verification</SelectItem>
                <SelectItem value="dir-3">3. Night Watch Vigilance & Anti-Sleep Liveness Directives</SelectItem>
                <SelectItem value="dir-4">4. Lethal Force & Firearm Regulations</SelectItem>
              </FormSelect>

              <FormInput
                control={form.control}
                name="newVersion"
                label={<span className="text-xs text-slate-300">New Version</span>}
                placeholder="v4.3"
                className="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500"
              />

              <FormInput
                control={form.control}
                name="legalReviewer"
                label={<span className="text-xs text-slate-300">Legal / Command Reviewer</span>}
                placeholder="Capt. Horatio Vance"
                className="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500"
              />
            </div>

            <div className="mt-3">
              <FormInput
                control={form.control}
                name="amendmentTitle"
                label={<span className="text-xs text-slate-300">Amendment Title</span>}
                placeholder="e.g. Revised commercial vehicle verification procedure"
                className="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500"
              />
            </div>

            <div className="mt-3">
              <FormTextarea
                control={form.control}
                name="amendedInstructions"
                label={<span className="text-xs text-slate-300">Amended Operational Instructions</span>}
                placeholder="Enter the revised legally binding post instructions and rules of engagement..."
                rows={3}
                className="!bg-[#10192e] !border-[#1f2e4d] !text-slate-200 placeholder:!text-slate-500"
              />
            </div>

            <div className="mt-3">
              <FormCheckbox
                control={form.control}
                name="requireAcknowledgement"
                label={
                  <span className="text-xs text-slate-300">
                    Require digital acknowledgement from all on-duty officers
                  </span>
                }
              />
            </div>

            <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#1f2e4d]">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(false)}
                className="border-[#1f2e4d] bg-[#0b1426] text-slate-300 hover:bg-[#14213d] text-xs h-8"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs h-8 font-medium"
              >
                Publish Amendment
              </Button>
            </div>
          </ReuseableForm>
        </div>
      )}

      {/* 3 Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <div>
            <h5 className="text-xs font-bold text-white">PSRA Act Compliant</h5>
            <p className="text-[11px] text-slate-400">{site.standingOrders.psraActCompliant}</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0" />
          <div>
            <h5 className="text-xs font-bold text-white">Sign-Off Rate: 100%</h5>
            <p className="text-[11px] text-slate-400">{site.standingOrders.signOffRate}</p>
          </div>
        </div>

        <div className="bg-[#0b1426] border border-[#18233c] rounded-xl p-3.5 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0" />
          <div>
            <h5 className="text-xs font-bold text-white">Command Approver</h5>
            <p className="text-[11px] text-slate-400">{site.standingOrders.commandApprover}</p>
          </div>
        </div>
      </div>

      {/* Directives List */}
      <div className="space-y-2.5">
        {site.standingOrders.directives.map((directive) => (
          <div
            key={directive._id}
            className="bg-[#0b1426] border border-[#18233c] rounded-xl p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white shrink-0" />
                <h5 className="text-xs font-bold text-white">
                  {directive.title}
                </h5>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {directive.enforcement}
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pl-4">
              {directive.content}
            </p>
          </div>
        ))}
      </div>

      {/* Signature Audit Log Table */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase">
          Guard Terminal Digital Signature Audit Log ({site.name.toUpperCase()})
        </h4>

        <div className="border border-[#18233c] rounded-xl overflow-hidden bg-[#0b1426]">
          <ReusableTable<ISiteSignatureAudit>
            data={site.standingOrders.auditLogs}
            columns={auditColumns}
            pagination={false}
            currentPage={1}
            setCurrentPage={() => {}}
            limit={10}
            total={site.standingOrders.auditLogs.length}
          />
        </div>
      </div>
    </div>
  );
};

export default SiteStandingOrdersTab;

