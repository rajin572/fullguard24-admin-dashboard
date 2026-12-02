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
// Officer avatar — renders the API photo when present, otherwise a
// tonal gradient disc with initials (matches the design portraits).
// ---------------------------------------------------------------------
const AVATAR_GRADIENTS = [
  "from-[#b08a63] to-[#6f6457]",
  "from-[#8a9bb0] to-[#3e5068]",
  "from-[#cc8247] to-[#6e3f22]",
  "from-[#b9bec4] to-[#646a72]",
  "from-[#5f8f9e] to-[#2b4652]",
];

const pickGradient = (seed: string) => {
  const sum = seed.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return AVATAR_GRADIENTS[sum % AVATAR_GRADIENTS.length];
};

interface OfficerAvatarProps {
  initials: string;
  avatarUrl?: string;
  size?: "sm" | "md" | "lg";
  ring?: boolean;
  seed?: string;
  /** Position in a roster — gives neighbouring avatars distinct tones. */
  toneIndex?: number;
  className?: string;
}

const AVATAR_SIZE = {
  sm: "w-8 h-8 text-[10px]",
  md: "w-9 h-9 text-[11px]",
  lg: "w-14 h-14 text-sm",
};

export const OfficerAvatar: React.FC<OfficerAvatarProps> = ({
  initials,
  avatarUrl,
  size = "md",
  ring = false,
  seed,
  toneIndex,
  className,
}) => (
  <div
    className={cn(
      "rounded-full shrink-0 overflow-hidden flex items-center justify-center font-bold text-white bg-linear-to-br",
      toneIndex !== undefined
        ? AVATAR_GRADIENTS[toneIndex % AVATAR_GRADIENTS.length]
        : pickGradient(seed ?? initials),
      AVATAR_SIZE[size],
      ring && "ring-2 ring-[#00cce8] ring-offset-0",
      className
    )}
  >
    {avatarUrl ? (
      <img src={avatarUrl} alt={initials} className="w-full h-full object-cover" />
    ) : (
      <span className="drop-shadow-sm">{initials}</span>
    )}
  </div>
);

// ---------------------------------------------------------------------
// KPI stat card (Overview / Qualifications / Incidents / Performance)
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
// Inline drawer form shell (Record Qualification / Log Incident / Amendment)
// ---------------------------------------------------------------------
interface SfInlineFormShellProps {
  title: string;
  tone?: "cyan" | "orange";
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
}

export const SfInlineFormShell: React.FC<SfInlineFormShellProps> = ({
  title,
  tone = "cyan",
  onClose,
  children,
  className,
  headerClassName,
}) => (
  <div
    className={cn(
      "bg-[#030719] border rounded-2xl px-5 pt-5 pb-4 animate-in fade-in duration-200",
      tone === "cyan" ? "border-[#0089a3]" : "border-[#b76c12]",
      className
    )}
  >
    <div
      className={cn(
        "flex items-center justify-between pb-3 mb-4 border-b border-[#253249]",
        headerClassName
      )}
    >
      <h4
        className={cn(
          "text-[15px] font-semibold uppercase tracking-wide",
          tone === "cyan" ? "text-[#00bbd4]" : "text-[#f59e0b]"
        )}
      >
        {title}
      </h4>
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
