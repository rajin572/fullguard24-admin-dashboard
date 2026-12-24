import React from "react";
import { CircleDot } from "lucide-react";
import ReuseTabs, { ReuseTabOption } from "@/Components/ui/CustomUi/ReuseTabs";
import { cn } from "@/lib/utils";
import {
  SF_TABS_CONTAINER,
  SF_TAB_ITEM,
  SF_TAB_ACTIVE,
  SF_TAB_INACTIVE,
  SF_DIVIDER,
  SF_PANEL,
} from "../sitesFleetStyles";

// ---------------------------------------------------------------------
// KPI stat card (Overview / Incidents)
// ---------------------------------------------------------------------
interface SfStatCardProps {
  label: string;
  value: React.ReactNode;
  valueClassName?: string;
  description?: React.ReactNode;
  className?: string;
}

export const SfStatCard: React.FC<SfStatCardProps> = ({
  label,
  value,
  valueClassName,
  description,
  className,
}) => (
  <div className={cn(SF_PANEL, "border-[#1d2b43] px-3 pt-3 pb-3.5 flex flex-col", className)}>
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] text-slate-300">{label}</span>
      <CircleDot className="w-2.5 h-2.5 text-[#0ea5e9] shrink-0" strokeWidth={3} />
    </div>
    <span className={cn("mt-2 text-[28px] leading-none font-bold tracking-tight", valueClassName)}>
      {value}
    </span>
    {description && <p className="text-[11px] text-slate-300 mt-3">{description}</p>}
  </div>
);

// ---------------------------------------------------------------------
// Section banner (title + description + action buttons)
// ---------------------------------------------------------------------
interface SfSectionBannerProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const SfSectionBanner: React.FC<SfSectionBannerProps> = ({
  icon,
  title,
  description,
  actions,
  className,
}) => (
  <div
    className={cn(
      SF_PANEL,
      "px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
      className
    )}
  >
    <div className="min-w-0">
      <h4 className="flex items-center gap-1.5 text-[15px] font-semibold text-white">
        {icon}
        {title}
      </h4>
      <p className="text-[13px] text-slate-300 mt-1 leading-snug">{description}</p>
    </div>
    {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
  </div>
);

// ---------------------------------------------------------------------
// Pill tab navigation framed by top/bottom dividers
// ---------------------------------------------------------------------
interface SfTabNavProps {
  options: ReuseTabOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const SfTabNav: React.FC<SfTabNavProps> = ({ options, value, onChange, className }) => (
  <div className={cn("border-y py-3", SF_DIVIDER, className)}>
    <ReuseTabs
      options={options}
      value={value}
      onChange={onChange}
      className={SF_TABS_CONTAINER}
      itemClassName={SF_TAB_ITEM}
      activeItemClassName={SF_TAB_ACTIVE}
      inactiveItemClassName={SF_TAB_INACTIVE}
    />
  </div>
);

// ---------------------------------------------------------------------
// Inline form shell (add / edit standing order)
// ---------------------------------------------------------------------
interface SfInlineFormShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const SfInlineFormShell: React.FC<SfInlineFormShellProps> = ({ title, onClose, children }) => (
  <div className="bg-[#030719] border border-[#0089a3] rounded-2xl px-5 py-5 animate-in fade-in duration-200">
    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#253249]">
      <h4 className="text-[15px] font-semibold uppercase tracking-wide text-[#00bbd4]">{title}</h4>
      <button
        type="button"
        onClick={onClose}
        className="text-slate-300 hover:text-white transition-colors"
        aria-label="Close form"
      >
        <span className="text-base leading-none">×</span>
      </button>
    </div>
    {children}
  </div>
);
