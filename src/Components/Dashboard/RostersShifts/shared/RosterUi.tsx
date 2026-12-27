import React, { useState } from "react";
import { Control, FieldPath, FieldValues, useWatch } from "react-hook-form";
import { Check, TriangleAlert } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { FormDatePicker } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Button } from "@/Components/ui/button";
import { SF_BTN_SECONDARY, SF_DIVIDER, SF_MODAL } from "@/Components/Dashboard/SitesFleet/sitesFleetStyles";
import { cn } from "@/lib/utils";
import { RS_FIELD } from "../rosterStyles";

interface RosterModalProps {
  icon: React.ElementType;
  iconClassName?: string;
  title: string;
  description: string;
  onClose: () => void;
  submitLabel: React.ReactNode;
  submitClassName: string;
  onSubmit: () => unknown;
  cancelLabel?: string;
  /** Extra buttons on the left of the footer. */
  footerStart?: React.ReactNode;
  children: React.ReactNode;
}

export const RosterModal: React.FC<RosterModalProps> = ({
  icon: Icon,
  iconClassName,
  title,
  description,
  onClose,
  submitLabel,
  submitClassName,
  onSubmit,
  cancelLabel = "Cancel",
  footerStart,
  children,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await onSubmit();
    setIsSubmitting(false);
  };

  return (
    <ReusableModal
      open
      onOpenChange={(isOpen) => !isOpen && onClose()}
      maxWidth="max-w-[calc(100%-2rem)] sm:max-w-[576px]"
      className={cn(SF_MODAL, "max-h-[92vh]")}
      headerClassName="gap-0 text-left px-6 pt-6"
      titleClassName="text-base font-normal"
      closeButtonClassName="top-7 right-7 text-slate-300 hover:text-white opacity-100 [&_svg]:size-5"
      bodyClassName="px-6 py-4"
      footerClassName="px-6 pb-6 pt-0"
      title={
        <div className={cn("flex items-center gap-3 border-b pb-4 pr-8", SF_DIVIDER)}>
          <span
            className={cn(
              "flex size-[39px] shrink-0 items-center justify-center rounded-lg border border-[#007991] bg-[#073848] text-[#00cde8]",
              iconClassName
            )}
          >
            <Icon className="size-4" />
          </span>
          <div>
            <h3 className="text-base font-semibold leading-tight text-white">{title}</h3>
            <p className="mt-1 text-xs leading-tight text-slate-400">{description}</p>
          </div>
        </div>
      }
      footer={
        <div className={cn("flex w-full flex-wrap items-center justify-end gap-2 border-t pt-3", SF_DIVIDER)}>
          {footerStart && <div className="mr-auto flex items-center gap-2">{footerStart}</div>}
          <Button type="button" onClick={onClose} className={cn(SF_BTN_SECONDARY, "h-7")}>
            {cancelLabel}
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={cn(submitClassName, "h-7 gap-1 px-2.5")}
          >
            {submitLabel}
          </Button>
        </div>
      }
    >
      {children}
    </ReusableModal>
  );
};

export const RosterLabel: React.FC<{ text: string; required?: boolean }> = ({ text, required }) => (
  <span className="text-[10px] font-semibold uppercase text-slate-400">
    {text}
    {required && " *"}
  </span>
);

interface RosterDateFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  required?: boolean;
  defaultMonth?: Date;
}

export const RosterDateField = <T extends FieldValues>({
  control,
  name,
  label,
  required,
  defaultMonth,
}: RosterDateFieldProps<T>) => {
  const value = useWatch({ control, name });
  return (
    <FormDatePicker
      control={control}
      name={name}
      className={RS_FIELD}
      label={<RosterLabel text={label} required={required} />}
      placeholder="MM/DD/YYYY"
      formatString="MM/dd/yyyy"
      showIcon={false}
      defaultMonth={defaultMonth}
      triggerClassName={cn(
        "h-[34px] px-2.5 rounded-md bg-[#05091b] border-[#2b3b54] text-[13px] shadow-none focus:border-[#08a4cb]",
        value ? "text-slate-200" : "text-slate-500"
      )}
    />
  );
};

const NOTICE_TONES = {
  success: { box: "border-[#0c8a68] bg-[#062a22]", title: "text-[#00df9e]", icon: Check },
  warning: { box: "border-[#80551f] bg-[#251810]", title: "text-[#ffb52b]", icon: TriangleAlert },
  error: { box: "border-[#8f2333] bg-[#2a0b14]", title: "text-[#ff5267]", icon: TriangleAlert },
};

interface RosterNoticeProps {
  tone: keyof typeof NOTICE_TONES;
  title: string;
  textClassName?: string;
  children: React.ReactNode;
}

export const RosterNotice: React.FC<RosterNoticeProps> = ({ tone, title, textClassName, children }) => {
  const { box, title: titleColor, icon: Icon } = NOTICE_TONES[tone];
  return (
    <div className={cn("rounded-lg border px-3 py-2.5", box)}>
      <p className={cn("flex items-center gap-1 text-[11px] font-semibold", titleColor)}>
        <Icon className="size-3" strokeWidth={2.5} />
        {title}
      </p>
      <p className={cn("mt-1 text-xs leading-snug text-slate-300/90", textClassName)}>{children}</p>
    </div>
  );
};

interface RosterDetailsProps {
  items: { label: string; value: React.ReactNode; wide?: boolean }[];
}

/** Two-column list of read-only details. */
export const RosterDetails: React.FC<RosterDetailsProps> = ({ items }) => (
  <dl className="grid grid-cols-1 gap-x-4 gap-y-3 rounded-lg border border-[#25344c] bg-[#0b1424] px-3 py-3 sm:grid-cols-2">
    {items.map(({ label, value, wide }) => (
      <div key={label} className={cn("min-w-0", wide && "sm:col-span-2")}>
        <dt className="text-[10px] font-medium uppercase text-slate-400">{label}</dt>
        <dd className="mt-0.5 text-[13px] leading-snug text-white wrap-anywhere">{value || "-"}</dd>
      </div>
    ))}
  </dl>
);

interface RosterFactsProps {
  items: { label: string; value: React.ReactNode; className?: string }[];
}

export const RosterFacts: React.FC<RosterFactsProps> = ({ items }) => (
  <dl className="flex flex-wrap gap-x-[18px] gap-y-2 rounded-lg border border-[#25344c] bg-[#0b1424] px-3 py-2.5 sm:flex-nowrap sm:[&>div:not(:first-child)]:shrink-0">
    {items.map(({ label, value, className }) => (
      <div key={label}>
        <dt className="text-[10px] font-medium uppercase text-slate-400">{label}</dt>
        <dd className={cn("mt-0.5 text-[13px] font-semibold leading-tight text-white", className)}>{value}</dd>
      </div>
    ))}
  </dl>
);
