import React, { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { standingOrderSchema, StandingOrderFormValues } from "@/schemas/sitesFleet.schema";
import {
  useCreateStandingOrderMutation,
  useGetStandingOrderQuery,
  useUpdateStandingOrderMutation,
} from "@/redux/features/sitesFleet/sitesFleetApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { SfInlineFormShell } from "../shared/SitesFleetShared";
import {
  SF_BTN_CYAN_OUTLINE,
  SF_BTN_SECONDARY,
  SF_INLINE_INPUT,
  SF_INLINE_LABEL,
  SF_INLINE_TEXTAREA,
  SF_TEXT_CYAN,
} from "../sitesFleetStyles";
import { cn } from "@/lib/utils";

interface StandingOrderFormProps {
  communityId: number;
  /** Set to edit an existing order; leave out to add new ones. */
  orderId?: number;
  suggestedVersion: string;
  onClose: () => void;
}

const EMPTY_ORDER = { title: "", instructions: "" };

const StandingOrderForm: React.FC<StandingOrderFormProps> = ({ communityId, orderId, suggestedVersion, onClose }) => {
  const isEdit = orderId !== undefined;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createOrder] = useCreateStandingOrderMutation();
  const [updateOrder] = useUpdateStandingOrderMutation();
  const { currentData, isError } = useGetStandingOrderQuery(orderId ?? 0, { skip: !isEdit });
  const order = currentData?.data;

  const form = useForm<StandingOrderFormValues>({
    resolver: zodResolver(standingOrderSchema),
    defaultValues: { version: suggestedVersion, reviewer: "", orders: [EMPTY_ORDER] },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "orders" });

  useEffect(() => {
    if (!order) return;
    form.reset({
      version: order.version_label.replace(/^v/i, ""),
      reviewer: order.reviewer_name ?? "",
      orders: [{ title: order.title, instructions: order.instructions }],
    });
  }, [order, form]);

  const handleSubmit = async (values: StandingOrderFormValues) => {
    const shared = { community_id: communityId, version_label: values.version, reviewer_name: values.reviewer };
    setIsSubmitting(true);

    if (isEdit) {
      const res = await tryCatchWrapper(
        updateOrder,
        { params: { id: orderId }, body: { ...shared, ...values.orders[0] } },
        { toastLoadingMessage: "Saving standing order..." }
      );
      setIsSubmitting(false);
      if (res?.success) onClose();
      return;
    }

    // The API takes one order per request. If one fails, only the unsaved ones stay in the form.
    for (let i = 0; i < values.orders.length; i++) {
      const res = await tryCatchWrapper(
        createOrder,
        { body: { ...shared, ...values.orders[i] } },
        { showToast: false }
      );
      if (!res?.success) {
        form.setValue("orders", values.orders.slice(i));
        toast.error(i ? `${i} saved, then one failed: ${res?.message}` : res?.message);
        setIsSubmitting(false);
        return;
      }
    }
    toast.success(values.orders.length > 1 ? `${values.orders.length} standing orders published` : "Standing order published");
    setIsSubmitting(false);
    onClose();
  };

  return (
    <SfInlineFormShell title={isEdit ? "Edit Standing Order" : "Add Standing Order Amendment"} onClose={onClose}>
      {isEdit && !order ? (
        <div className="py-10 flex justify-center">
          {isError ? <p className="text-sm text-slate-300">Could not load this standing order.</p> : <SpinLoader />}
        </div>
      ) : (
        <ReuseableForm form={form} onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-start">
            <FormInput
              control={form.control}
              name="version"
              className="gap-2"
              label={<span className={SF_INLINE_LABEL}>{isEdit ? "Version" : "New Version"}</span>}
              placeholder="e.g. 1.2"
              inputClassName={SF_INLINE_INPUT}
            />
            <FormInput
              control={form.control}
              name="reviewer"
              className="gap-2"
              label={<span className={SF_INLINE_LABEL}>Legal / Command Reviewer</span>}
              placeholder="e.g. Capt. Horatio Vance"
              inputClassName={SF_INLINE_INPUT}
            />
          </div>

          {!isEdit && (
            <div className="flex justify-end mt-3">
              <button
                type="button"
                onClick={() => append(EMPTY_ORDER)}
                className={cn("inline-flex items-center gap-1 text-xs font-semibold hover:underline", SF_TEXT_CYAN)}
              >
                <Plus className="size-3.5" />
                Add Standing Order
              </button>
            </div>
          )}

          {fields.map((field, index) => (
            <div key={field.id} className={cn(index > 0 && "mt-5 pt-4 border-t border-[#253249]")}>
              {fields.length > 1 && (
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="font-semibold">Standing Order {index + 1}</span>
                  <button type="button" onClick={() => remove(index)} className="hover:text-white hover:underline">
                    Remove
                  </button>
                </div>
              )}
              <FormInput
                control={form.control}
                name={`orders.${index}.title`}
                className="gap-2 mt-2"
                label={<span className={SF_INLINE_LABEL}>Amendment Title</span>}
                placeholder="e.g. Revised commercial vehicle verification procedure"
                inputClassName={SF_INLINE_INPUT}
              />
              <FormTextarea
                control={form.control}
                name={`orders.${index}.instructions`}
                className="gap-2 mt-4"
                label={<span className={SF_INLINE_LABEL}>Amended Operational Instructions</span>}
                placeholder="Enter the revised legally binding post instructions and rules of engagement..."
                rows={3}
                inputClassName={SF_INLINE_TEXTAREA}
              />
            </div>
          ))}

          <div className="flex justify-end gap-2.5 mt-5">
            <Button type="button" onClick={onClose} className={SF_BTN_SECONDARY}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className={SF_BTN_CYAN_OUTLINE}>
              {isEdit ? "Save Changes" : "Publish Amendment"}
            </Button>
          </div>
        </ReuseableForm>
      )}
    </SfInlineFormShell>
  );
};

export default StandingOrderForm;
