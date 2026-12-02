import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SquareDot, Plus, ArrowDownToLine } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect, FormTextarea, FormCheckbox } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  addStandingOrderAmendmentSchema,
  AddStandingOrderAmendmentFormValues,
} from "@/schemas/sitesFleet.schema";
import { ISiteSignatureAudit, ISiteDetail } from "@/types";
import { SfInlineFormShell, SfSectionBanner } from "../shared/SitesFleetShared";
import {
  SF_BADGE_CYAN,
  SF_BADGE_EMERALD,
  SF_BTN_CYAN_OUTLINE,
  SF_BTN_SECONDARY,
  SF_INLINE_INPUT,
  SF_INLINE_LABEL,
  SF_INLINE_SELECT,
  SF_INLINE_TEXTAREA,
  SF_PANEL,
  SF_TEXT_EMERALD,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";
// import { useAddStandingOrderAmendmentMutation } from "@/redux/features/sitesFleet/sitesFleetApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SiteStandingOrdersTabProps {
  site: ISiteDetail;
}

/** Bumps "v4.2" → "v4.3" for the default new version. */
const nextVersion = (version: string) => {
  const match = version.match(/^v(\d+)\.(\d+)$/);
  return match ? `v${match[1]}.${Number(match[2]) + 1}` : version;
};

const SiteStandingOrdersTab: React.FC<SiteStandingOrdersTabProps> = ({ site }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const orders = site.standingOrders;

  // const [addAmendmentMutation] = useAddStandingOrderAmendmentMutation();

  const defaultValues: AddStandingOrderAmendmentFormValues = {
    directiveToAmend: orders.directives[0]?._id ?? "",
    newVersion: nextVersion(orders.version),
    legalReviewer: "Capt. Horatio Vance",
    amendmentTitle: "",
    amendedInstructions: "",
    requireAcknowledgement: true,
  };

  const form = useForm<AddStandingOrderAmendmentFormValues>({
    resolver: zodResolver(addStandingOrderAmendmentSchema),
    defaultValues,
  });

  const closeForm = () => {
    setShowAddForm(false);
    form.reset(defaultValues);
  };

  const onSubmit = async (values: AddStandingOrderAmendmentFormValues) => {
    // TODO: wire to useAddStandingOrderAmendmentMutation once the endpoint exists.
    /*
    const res = await tryCatchWrapper(
      addAmendmentMutation,
      { siteId: site._id, body: values },
      {
        toastLoadingMessage: "Publishing amendment...",
        toastSuccessMessage: "Standing order amendment published to guard terminals",
      }
    );
    if (res?.success) closeForm();
    */

    // Design-only fallback:
    toast.success(`Amendment ${values.newVersion} published to guard terminals`);
    closeForm();
  };

  const handleDownloadPdf = () => {
    // TODO: replace with the SOP PDF export endpoint once available.
    toast.success(`${site.name} SOP ${orders.version} PDF download started`);
  };

  const statusCards = [
    { title: "PSRA Act Compliant", desc: orders.psraActCompliant },
    { title: `Sign-Off Rate: ${orders.signOffRate}`, desc: orders.signOffRateDesc },
    { title: "Command Approver", desc: orders.commandApprover },
  ];

  const auditColumns: Column<ISiteSignatureAudit>[] = [
    {
      header: "Guard Name",
      accessorKey: "guardName",
      width: "26%",
      render: (val) => <span className="text-[13px] font-semibold text-slate-200">{String(val)}</span>,
    },
    {
      header: "Post Location",
      accessorKey: "postLocation",
      width: "26%",
      render: (val) => <span className="text-[13px] text-slate-200">{String(val)}</span>,
    },
    {
      header: "Version Signed",
      accessorKey: "versionSigned",
      width: "15%",
      render: (val) => <span className="text-[13px] text-slate-200">{String(val)}</span>,
    },
    {
      header: "Timestamp",
      accessorKey: "timestamp",
      width: "19%",
      render: (val) => <span className="text-[13px] text-slate-200">{String(val)}</span>,
    },
    {
      header: "Verification",
      accessorKey: "verification",
      width: "14%",
      render: (val) => <span className={cn(SF_BADGE_EMERALD, "font-medium")}>{String(val)}</span>,
    },
  ];

  return (
    <div className="space-y-4">
      <SfSectionBanner
        icon={<SquareDot className="w-3.5 h-3.5 text-white" />}
        title={
          <>
            Post Standing Orders &amp; SOP Directives
            <span className={cn(SF_BADGE_CYAN, "ml-2 normal-case font-medium")}>{orders.version}</span>
          </>
        }
        description={`Legally binding post orders for ${site.name}. All on-duty officers must digitally sign and comply.`}
        actions={
          <>
            <Button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className={cn(SF_BTN_CYAN_OUTLINE, "gap-1")}
            >
              <Plus className="w-3.5 h-3.5" />
              Add Amendment
            </Button>
            <Button type="button" onClick={handleDownloadPdf} className={cn(SF_BTN_SECONDARY, "gap-1")}>
              <ArrowDownToLine className="w-3 h-3" />
              Download SOP PDF
            </Button>
          </>
        }
      />

      {showAddForm && (
        <SfInlineFormShell title="Add Standing Order Amendment" onClose={closeForm} className="pt-6">
          <ReuseableForm form={form} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-start">
              <FormSelect
                control={form.control}
                name="directiveToAmend"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Directive to Amend</span>}
                triggerClassName={SF_INLINE_SELECT}
              >
                {orders.directives.map((d) => (
                  <SelectItem key={d._id} value={d._id}>
                    {d.directiveNumber}. {d.title.replace(/\s*\(.*\)$/, "")}
                  </SelectItem>
                ))}
              </FormSelect>

              <FormInput
                control={form.control}
                name="newVersion"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>New Version</span>}
                placeholder="v4.3"
                inputClassName={SF_INLINE_INPUT}
              />

              <FormInput
                control={form.control}
                name="legalReviewer"
                className="gap-2"
                label={<span className={SF_INLINE_LABEL}>Legal / Command Reviewer</span>}
                placeholder="Capt. Horatio Vance"
                inputClassName={SF_INLINE_INPUT}
              />
            </div>

            <FormInput
              control={form.control}
              name="amendmentTitle"
              className="gap-2 mt-4"
              label={<span className={SF_INLINE_LABEL}>Amendment Title</span>}
              placeholder="e.g. Revised commercial vehicle verification procedure"
              inputClassName={SF_INLINE_INPUT}
            />

            <FormTextarea
              control={form.control}
              name="amendedInstructions"
              className="gap-2 mt-4"
              label={<span className={SF_INLINE_LABEL}>Amended Operational Instructions</span>}
              placeholder="Enter the revised legally binding post instructions and rules of engagement..."
              rows={3}
              inputClassName={SF_INLINE_TEXTAREA}
            />

            <div className="mt-5 bg-[#111a2d] border border-[#26354d] rounded-xl px-5 py-3.5">
              <FormCheckbox
                control={form.control}
                name="requireAcknowledgement"
                className="items-center gap-3"
                checkboxClassName="size-4 rounded-[3px] border-[#00a9c7] bg-transparent data-[state=checked]:bg-[#00a9c7] data-[state=checked]:border-[#00a9c7] data-[state=checked]:text-white"
                label={
                  <span className="text-sm font-normal text-slate-200">
                    Require digital acknowledgement from all on-duty officers
                  </span>
                }
              />
            </div>

            <div className="flex justify-end gap-2.5 mt-5">
              <Button type="button" onClick={closeForm} className={SF_BTN_SECONDARY}>
                Cancel
              </Button>
              <Button type="submit" className={SF_BTN_CYAN_OUTLINE}>
                Publish Amendment
              </Button>
            </div>
          </ReuseableForm>
        </SfInlineFormShell>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {statusCards.map((card) => (
          <div key={card.title} className={cn(SF_PANEL, "px-3 py-3")}>
            <span className="block w-2 h-2 rounded-full bg-[#00d199]" />
            <h5 className="text-xs font-bold text-white mt-1.5">{card.title}</h5>
            <p className="text-[11px] text-slate-400 mt-1 pl-5">{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3.5">
        {orders.directives.map((directive) => (
          <div key={directive._id} className={cn(SF_PANEL, "px-4 py-4")}>
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5">
              <h5 className="flex items-center gap-1.5 text-xs font-bold text-white">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                {directive.directiveNumber}. {directive.title}
              </h5>
              <span className={cn("flex items-center gap-1.5 font-mono text-[10px] shrink-0", SF_TEXT_EMERALD)}>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {directive.enforcement}
              </span>
            </div>
            <p className="text-[13px] text-slate-200 mt-3 leading-relaxed">{directive.content}</p>
          </div>
        ))}
      </div>

      <div className={cn(SF_PANEL, "px-4 pt-4 pb-4")}>
        <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">
          Guard Terminal Digital Signature Audit Log ({site.name})
        </h4>
        <ReusableTable<ISiteSignatureAudit>
          data={orders.auditLogs}
          columns={auditColumns}
          headerRowClassName="bg-[#111a2c] hover:bg-[#111a2c] border-b-0"
          rowClassName="border-b border-[#253249] hover:bg-white/[0.02]"
          containerClassName="[&_table]:min-w-[720px] [&_th]:text-[10px] [&_th]:font-medium [&_th]:text-slate-300 [&_th]:px-2.5 [&_th]:py-2 [&_td]:px-2.5 [&_td]:py-2"
        />
      </div>
    </div>
  );
};

export default SiteStandingOrdersTab;
